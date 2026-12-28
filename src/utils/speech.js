// Free Web Speech API helper prioritizing natural ja-JP voices
// Hardened for iOS Safari WebKit GC & autoplay restrictions.

let cachedJaVoice = null;
let voicesInitialized = false;
let activeUtterance = null; // keep strong reference so Safari doesn't GC before onend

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
  try {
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
  } catch {
    return null;
  }
}

export function initSpeechVoices() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window) || voicesInitialized) return;
  voicesInitialized = true;
  getJapaneseVoice();
  try {
    if (typeof window.speechSynthesis.onvoiceschanged !== 'undefined') {
      window.speechSynthesis.onvoiceschanged = () => {
        cachedJaVoice = null;
        getJapaneseVoice();
      };
    }
  } catch {
    // ignore
  }
}

export function isSpeechSupported() {
  return (
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    'SpeechSynthesisUtterance' in window
  );
}

export function stopSpeaking() {
  if (!isSpeechSupported()) return;
  try {
    activeUtterance = null;
    if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
      window.speechSynthesis.cancel();
    }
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
    // Avoid calling cancel() unnecessarily on iOS Safari when idle (prevents speech queue stall)
    if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
      window.speechSynthesis.cancel();
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ja-JP';
    utterance.rate = rate;
    utterance.pitch = 1.0;

    const voice = getJapaneseVoice();
    if (voice) {
      utterance.voice = voice;
    }

    activeUtterance = utterance;

    utterance.onstart = () => onStart?.();
    utterance.onend = () => {
      if (activeUtterance === utterance) activeUtterance = null;
      onEnd?.();
    };
    utterance.onerror = (e) => {
      if (activeUtterance === utterance) activeUtterance = null;
      // Swallow benign interruptions & browser autoplay blocks silently (no scary toast on iOS)
      if (
        e?.error === 'interrupted' ||
        e?.error === 'canceled' ||
        e?.error === 'not-allowed'
      ) {
        onEnd?.();
        return;
      }
      onEnd?.();
      onError?.('Không thể phát âm tiếng Nhật. Hãy thử lại!');
    };

    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    activeUtterance = null;
    onEnd?.();
    onError?.('Không thể phát âm trên thiết bị này.');
    return false;
  }
}
