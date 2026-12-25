// Normalize Japanese text and score spoken recognition output against ja / kana targets

function katakanaToHiragana(str) {
  return str.replace(/[\u30A1-\u30F6]/g, (ch) =>
    String.fromCharCode(ch.charCodeAt(0) - 0x60)
  );
}

export function normalizeJapanese(str = '') {
  return katakanaToHiragana(String(str).toLowerCase())
    .replace(/[\s\u3000。、！？「」『』（）()・…,.!?~〜:：;；"'`\-／/]/g, '')
    .replace(/ー+/g, 'ー')
    .trim();
}

function levenshtein(a, b) {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;

  let prev = new Array(n + 1);
  let curr = new Array(n + 1);
  for (let j = 0; j <= n; j++) prev[j] = j;

  for (let i = 1; i <= m; i++) {
    curr[0] = i;
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(
        prev[j] + 1,
        curr[j - 1] + 1,
        prev[j - 1] + cost
      );
    }
    [prev, curr] = [curr, prev];
  }
  return prev[n];
}

function bigramOverlap(a, b) {
  if (a.length < 2 || b.length < 2) {
    return a === b ? 1 : 0;
  }
  const setA = new Map();
  for (let i = 0; i < a.length - 1; i++) {
    const bg = a.slice(i, i + 2);
    setA.set(bg, (setA.get(bg) || 0) + 1);
  }
  let matches = 0;
  for (let i = 0; i < b.length - 1; i++) {
    const bg = b.slice(i, i + 2);
    const count = setA.get(bg) || 0;
    if (count > 0) {
      matches++;
      setA.set(bg, count - 1);
    }
  }
  return (2 * matches) / (a.length - 1 + b.length - 1);
}

function pairSimilarity(normSpoken, normTarget) {
  if (!normSpoken || !normTarget) return 0;
  if (normSpoken === normTarget) return 1;
  const maxLen = Math.max(normSpoken.length, normTarget.length);
  const levSim = 1 - levenshtein(normSpoken, normTarget) / maxLen;
  const bgSim = bigramOverlap(normSpoken, normTarget);
  // Blend Levenshtein with bigram overlap for fair, encouraging grading on longer phrases
  return normTarget.length >= 6 ? Math.max(levSim, levSim * 0.6 + bgSim * 0.4) : levSim;
}

export function scoreJapaneseSpeech(spokenText, targetJa, targetKana = '') {
  const normSpoken = normalizeJapanese(spokenText);
  const normJa = normalizeJapanese(targetJa);
  const normKana = normalizeJapanese(targetKana);

  if (!normSpoken) {
    return {
      score: 0,
      verdict: 'retry',
      feedback: 'Chưa nghe rõ giọng bạn. Hãy thử bấm Mic và nói gần hơn nhé!'
    };
  }

  const simJa = pairSimilarity(normSpoken, normJa);
  const simKana = normKana ? pairSimilarity(normSpoken, normKana) : 0;
  const score = Math.round(Math.min(1, Math.max(simJa, simKana)) * 100);

  if (score >= 75) {
    return {
      score,
      verdict: 'great',
      feedback: 'Phát âm rất tự nhiên! Quá chuẩn luôn!'
    };
  }
  if (score >= 45) {
    return {
      score,
      verdict: 'good',
      feedback: 'Khá rõ rồi! Cố thêm chút ngữ điệu là chuẩn bản xứ nhé.'
    };
  }
  return {
    score,
    verdict: 'retry',
    feedback: 'Chưa khớp lắm, bấm nghe mẫu 0.75x rồi thử lại nhé!'
  };
}

export function pickBestJapaneseTranscript(alternatives = [], targetJa, targetKana = '') {
  if (!alternatives.length) return { transcript: '', result: scoreJapaneseSpeech('', targetJa, targetKana) };
  let best = {
    transcript: alternatives[0],
    result: scoreJapaneseSpeech(alternatives[0], targetJa, targetKana)
  };
  for (let i = 1; i < alternatives.length; i++) {
    const candidate = scoreJapaneseSpeech(alternatives[i], targetJa, targetKana);
    if (candidate.score > best.result.score) {
      best = { transcript: alternatives[i], result: candidate };
    }
  }
  return best;
}
