// Parallel MediaRecorder + Web Audio AnalyserNode helper for live waveform & self-playback
// Hardened for both iOS Safari (audio/mp4) and Chrome/Edge (audio/webm;codecs=opus).

export function isMediaRecorderSupported() {
  return (
    typeof window !== 'undefined' &&
    typeof navigator !== 'undefined' &&
    Boolean(navigator.mediaDevices?.getUserMedia) &&
    typeof window.MediaRecorder !== 'undefined'
  );
}

function pickMimeType() {
  if (
    typeof window === 'undefined' ||
    typeof window.MediaRecorder === 'undefined' ||
    typeof window.MediaRecorder.isTypeSupported !== 'function'
  ) {
    return '';
  }

  const candidates = [
    'audio/webm;codecs=opus',
    'audio/webm',
    'audio/mp4;codecs=mp4a.40.2',
    'audio/mp4',
    'audio/aac',
    'audio/ogg;codecs=opus'
  ];

  for (const type of candidates) {
    try {
      if (window.MediaRecorder.isTypeSupported(type)) return type;
    } catch {
      // ignore unsupported query errors on older Safari versions
    }
  }
  return '';
}

export function createLiveAudioSession() {
  let stream = null;
  let audioCtx = null;
  let analyser = null;
  let mediaRecorder = null;
  let chosenMimeType = '';
  let chunks = [];
  let closed = false;

  const cleanupStreams = () => {
    if (stream) {
      try {
        stream.getTracks().forEach((t) => t.stop());
      } catch {
        // ignore
      }
      stream = null;
    }
    if (audioCtx) {
      try {
        if (audioCtx.state !== 'closed') {
          audioCtx.close().catch(() => {});
        }
      } catch {
        // ignore
      }
      audioCtx = null;
    }
    analyser = null;
  };

  return {
    async start() {
      if (!isMediaRecorderSupported()) {
        return { analyser: null, supported: false };
      }

      try {
        stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        if (closed) {
          cleanupStreams();
          return { analyser: null, supported: false };
        }

        // Live audio visualizer analyser (wrapped safely so Safari quirks never break recording)
        try {
          const AudioContextClass = window.AudioContext || window.webkitAudioContext;
          if (AudioContextClass) {
            audioCtx = new AudioContextClass();
            if (audioCtx.state === 'suspended') {
              audioCtx.resume().catch(() => {});
            }
            const source = audioCtx.createMediaStreamSource(stream);
            analyser = audioCtx.createAnalyser();
            analyser.fftSize = 128;
            analyser.smoothingTimeConstant = 0.75;
            source.connect(analyser);
          }
        } catch {
          analyser = null;
        }

        // Local audio recording for playback comparison (auto-detect Safari MP4 vs Chrome WebM)
        chosenMimeType = pickMimeType();
        try {
          mediaRecorder = chosenMimeType
            ? new MediaRecorder(stream, { mimeType: chosenMimeType })
            : new MediaRecorder(stream);
        } catch {
          // Fallback to browser default if explicit mimeType constructor throws
          chosenMimeType = '';
          mediaRecorder = new MediaRecorder(stream);
        }

        chunks = [];
        mediaRecorder.ondataavailable = (event) => {
          if (event.data && event.data.size > 0) {
            chunks.push(event.data);
          }
        };
        mediaRecorder.start();

        return { analyser, supported: true };
      } catch {
        cleanupStreams();
        return { analyser: null, supported: false };
      }
    },

    stop() {
      return new Promise((resolve) => {
        if (!mediaRecorder || mediaRecorder.state === 'inactive') {
          cleanupStreams();
          resolve({ blob: null, url: null });
          return;
        }

        const recorder = mediaRecorder;
        // Never force 'audio/webm' on Safari iOS when recorder emits audio/mp4
        const detectedMime = recorder.mimeType || chosenMimeType || '';
        mediaRecorder = null;

        let done = false;
        const finish = () => {
          if (done) return;
          done = true;
          cleanupStreams();
          if (chunks.length === 0) {
            resolve({ blob: null, url: null });
            return;
          }
          try {
            const blobType = detectedMime || chunks[0]?.type || '';
            const blob = blobType
              ? new Blob(chunks, { type: blobType })
              : new Blob(chunks);
            const url = URL.createObjectURL(blob);
            resolve({ blob, url });
          } catch {
            resolve({ blob: null, url: null });
          }
        };

        recorder.onstop = finish;
        recorder.onerror = finish;

        try {
          if (recorder.state === 'recording' && typeof recorder.requestData === 'function') {
            recorder.requestData();
          }
        } catch {
          // ignore
        }

        try {
          recorder.stop();
        } catch {
          finish();
        }

        // Safety fallback in case mobile browser skips onstop
        setTimeout(finish, 450);
      });
    },

    abort() {
      closed = true;
      if (mediaRecorder && mediaRecorder.state !== 'inactive') {
        try {
          mediaRecorder.ondataavailable = null;
          mediaRecorder.onstop = null;
          mediaRecorder.stop();
        } catch {
          // ignore
        }
      }
      mediaRecorder = null;
      chunks = [];
      cleanupStreams();
    }
  };
}
