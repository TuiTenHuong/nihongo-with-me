// Free Web Speech Recognition wrapper (lang='ja-JP') with friendly Vietnamese error mapping

export function getSpeechRecognitionCtor() {
  if (typeof window === 'undefined') return null;
  return window.SpeechRecognition || window.webkitSpeechRecognition || null;
}

export function isSpeechRecognitionSupported() {
  return Boolean(getSpeechRecognitionCtor());
}

const ERROR_MESSAGES = {
  'not-allowed': 'Trình duyệt chưa được cấp quyền micro. Hãy cho phép quyền micro hoặc bấm "Tôi đã đọc to / Tiếp tục".',
  'service-not-allowed': 'Dịch vụ nhận diện giọng nói đang bị chặn. Bạn có thể bấm "Tôi đã đọc to / Tiếp tục".',
  'no-speech': 'Chưa nghe thấy giọng nói. Hãy bấm Mic và nói rõ hơn một chút nhé!',
  'audio-capture': 'Không tìm thấy micro trên thiết bị. Bạn vẫn có thể luyện nghe và bấm "Tôi đã đọc to / Tiếp tục".',
  network: 'Cần kết nối mạng để nhận diện giọng nói tiếng Nhật. Bạn có thể thử lại hoặc bỏ qua bước mic.'
};

export function createJapaneseRecognizer({
  onStart,
  onInterim,
  onResult,
  onError,
  onEnd
} = {}) {
  const Ctor = getSpeechRecognitionCtor();
  if (!Ctor) return null;

  const recognition = new Ctor();
  recognition.lang = 'ja-JP';
  recognition.interimResults = true;
  recognition.maxAlternatives = 3;
  recognition.continuous = false;

  let settled = false;

  recognition.onstart = () => {
    settled = false;
    onStart?.();
  };

  recognition.onresult = (event) => {
    let interim = '';
    const finalAlts = [];
    for (let i = event.resultIndex; i < event.results.length; i++) {
      const res = event.results[i];
      if (res.isFinal) {
        for (let a = 0; a < res.length; a++) {
          const text = res[a]?.transcript?.trim();
          if (text && !finalAlts.includes(text)) finalAlts.push(text);
        }
      } else {
        interim += res[0]?.transcript || '';
      }
    }

    if (interim) {
      onInterim?.(interim.trim());
    }

    if (finalAlts.length > 0) {
      settled = true;
      onResult?.(finalAlts[0], finalAlts);
    }
  };

  recognition.onerror = (event) => {
    const code = event?.error || 'unknown';
    if (code === 'aborted') {
      onEnd?.();
      return;
    }
    settled = true;
    onError?.(ERROR_MESSAGES[code] || 'Không thể nhận diện giọng nói lúc này. Hãy thử lại nhé!', code);
  };

  recognition.onend = () => {
    onEnd?.(settled);
  };

  return recognition;
}
