// Free Web Speech API helper prioritizing natural ja-JP voices

let cachedJaVoice = null;
let voicesInitialized = false;

const PREFERRED_VOICE_KEYWORDS = [
  'Google 日本語',
  'Microsoft Nanami',
  'Microsoft Keita',
  'Kyoko',
  'Otoya',
  'Haruka',
  'O-Ren',
  'Siri'
];

export function getJapaneseVoice() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices() || [];
  if (!voices.length) return cachedJaVoice;

  const jaVoices = voices.filter(
    (v) => v.lang && (v.lang.toLowerCase() === 'ja-jp' || v.lang.toLowerCase().startsWith('ja'))
  );
  if (!jaVoices.length) return null;

  for (const keyword of PREFERRED_VOICE_KEYWORDS) {
    const match = jaVoices.find((v) => v.name && v.name.includes(keyword));
    if (match) {
      cachedJaVoice = match;
      return match;
    }
  }

  cachedJaVoice = jaVoices[0];
  return cachedJaVoice;
}

export function initSpeechVoices() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window) || voicesInitialized) return;
  voicesInitialized = true;
  getJapaneseVoice();
  if (typeof window.speechSynthesis.onvoiceschanged !== 'undefined') {
    window.speechSynthesis.onvoiceschanged = () => {
      cachedJaVoice = null;
      getJapaneseVoice();
    };
  }
}

export function isSpeechSupported() {
  return typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
}

export function stopSpeaking() {
  if (!isSpeechSupported()) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // ignore
  }
}

export function speakJapanese(text, { rate = 1.0, onStart, onEnd, onError } = {}) {
  if (!text) return false;
  if (!isSpeechSupported()) {
    onError?.('Trình duyệt này chưa hỗ trợ đọc giọng nói (Web Speech API).');
    return false;
  }

  initSpeechVoices();

  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ja-JP';
    utterance.rate = rate;
    utterance.pitch = 1.0;

    const voice = getJapaneseVoice();
    if (voice) {
      utterance.voice = voice;
    }

    utterance.onstart = () => onStart?.();
    utterance.onend = () => onEnd?.();
    utterance.onerror = (e) => {
      // 'interrupted' / 'canceled' happens naturally on rapid replays
      if (e?.error === 'interrupted' || e?.error === 'canceled') {
        onEnd?.();
        return;
      }
      onEnd?.();
      onError?.('Không thể phát âm tiếng Nhật. Hãy thử lại!');
    };

    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    onEnd?.();
    onError?.('Không thể phát âm trên thiết bị này.');
    return false;
  }
}
