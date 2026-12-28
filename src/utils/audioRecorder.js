// Parallel MediaRecorder + Web Audio AnalyserNode helper for live waveform & self-playback

export function isMediaRecorderSupported() {
  return (
    typeof window !== 'undefined' &&
    typeof navigator !== 'undefined' &&
    Boolean(navigator.mediaDevices?.getUserMedia) &&
    typeof window.MediaRecorder !== 'undefined'
  );
}

function pickMimeType() {
  if (typeof window === 'undefined' || typeof window.MediaRecorder === 'undefined') return '';
  const candidates = [
    'audio/webm;codecs=opus',
    'audio/webm',
    'audio/mp4',
    'audio/ogg;codecs=opus'
  ];
  for (const type of candidates) {
    try {
      if (window.MediaRecorder.isTypeSupported(type)) return type;
    } catch {
      // ignore
    }
  }
  return '';
}

export function createLiveAudioSession() {
  let stream = null;
  let audioCtx = null;
  let analyser = null;
  let mediaRecorder = null;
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

        // Live audio visualizer analyser
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (AudioContextClass) {
          audioCtx = new AudioContextClass();
          const source = audioCtx.createMediaStreamSource(stream);
          analyser = audioCtx.createAnalyser();
          analyser.fftSize = 128;
          analyser.smoothingTimeConstant = 0.75;
          source.connect(analyser);
        }

        // Local audio recording for playback comparison
        const mimeType = pickMimeType();
        mediaRecorder = mimeType
          ? new MediaRecorder(stream, { mimeType })
          : new MediaRecorder(stream);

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
        const mimeType = recorder.mimeType || 'audio/webm';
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
            const blob = new Blob(chunks, { type: mimeType });
            const url = URL.createObjectURL(blob);
            resolve({ blob, url });
          } catch {
            resolve({ blob: null, url: null });
          }
        };

        recorder.onstop = finish;
        recorder.onerror = finish;

        try {
          recorder.stop();
        } catch {
          finish();
        }

        // Safety fallback in case browser skips onstop
        setTimeout(finish, 400);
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
