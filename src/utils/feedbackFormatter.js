// Format standardized 3-part lesson answer feedback:
// (1) Vì sao chọn / ngữ cảnh dùng
// (2) Mẹo nhớ nhanh 5 giây
// (3) Audio câu chuẩn để nghe & nhại theo

import { formatParticleChunked } from './particleChunker.js';

function shorten(text = '', maxLen = 135) {
  const clean = String(text || '').replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  return `${clean.slice(0, maxLen - 1).trim()}…`;
}

export function buildStructuredFeedback(exercise = {}, lesson = null) {
  const intro = Array.isArray(lesson?.intro) ? lesson.intro : [];
  let audioText = exercise.audioText || '';
  let romajiText = exercise.displayRef?.romaji || '';
  let matchedPhrase = null;

  if (exercise.type === 'builder') {
    const tokenMap = Object.fromEntries((exercise.tokens || []).map((t) => [t.id, t]));
    const builtJa = (exercise.correctOrder || [])
      .map((id) => tokenMap[id]?.ja || '')
      .join('');
    const builtRomaji = (exercise.correctOrder || [])
      .map((id) => tokenMap[id]?.romaji || '')
      .join(' ');
    if (!audioText) audioText = builtJa;
    if (!romajiText) romajiText = builtRomaji;
  } else if (exercise.type === 'situation' || exercise.type === 'listening') {
    const rightOpt = (exercise.options || []).find((o) => o.id === exercise.correctId);
    if (rightOpt?.ja && !audioText) audioText = rightOpt.ja;
    if (rightOpt?.romaji && !romajiText) romajiText = rightOpt.romaji;
  } else if (exercise.type === 'speaking' && exercise.phrase) {
    matchedPhrase = exercise.phrase;
    audioText = exercise.phrase.ja;
    romajiText = exercise.phrase.romaji;
  } else if (exercise.targetChar) {
    // Kana lesson exercise
    audioText = exercise.wordJa || exercise.audioText || exercise.targetChar.char;
    romajiText = exercise.targetChar.romaji || '';
  }

  if (!matchedPhrase && intro.length > 0 && audioText) {
    matchedPhrase =
      intro.find((p) => p.ja && (audioText.includes(p.ja) || p.ja.includes(audioText))) ||
      null;
  }

  const why =
    exercise.explanation ||
    (matchedPhrase
      ? `Dùng "${matchedPhrase.romaji}" khi muốn nói "${matchedPhrase.vi}".`
      : 'Ghi nhớ ngữ cảnh sử dụng thực tế của mẫu câu này.');

  let quickTip = '';
  if (exercise.targetChar?.tip) {
    quickTip = shorten(exercise.targetChar.tip);
  } else if (exercise.hintVi) {
    quickTip = shorten(exercise.hintVi);
  } else if (matchedPhrase?.nuance) {
    const firstSentence = matchedPhrase.nuance.split(/[;.\n]/)[0];
    quickTip = shorten(firstSentence || matchedPhrase.nuance);
  } else if (romajiText) {
    quickTip = `Đọc tách nhịp: ${formatParticleChunked(romajiText, false)}`;
  } else {
    quickTip = 'Nghe chậm 0.75x rồi nhại to 2 lần để nhớ ngay mặt âm!';
  }

  return {
    why,
    quickTip,
    audioText,
    romajiText
  };
}
