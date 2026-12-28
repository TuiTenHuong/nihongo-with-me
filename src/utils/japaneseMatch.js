// Normalize Japanese text, convert Romaji->Hiragana for Kanji-agnostic fuzzy matching,
// and return 3-color chunk-level pronunciation diagnostics.

import { chunkJapaneseByParticles, chunkRomajiByParticles } from './particleChunker.js';

function katakanaToHiragana(str) {
  return str.replace(/[\u30A1-\u30F6]/g, (ch) =>
    String.fromCharCode(ch.charCodeAt(0) - 0x60)
  );
}

function fullWidthToHalfWidth(str) {
  return str.replace(/[\uFF01-\uFF5E]/g, (ch) =>
    String.fromCharCode(ch.charCodeAt(0) - 0xfee0)
  );
}

export function normalizeJapanese(str = '') {
  return katakanaToHiragana(fullWidthToHalfWidth(String(str)).toLowerCase())
    .replace(/[\s\u3000。、！？「」『』（）()・…,.!?~〜:：;；"'`\-／/·]/g, '')
    .replace(/ー+/g, 'ー')
    .trim();
}

// Lightweight Hepburn Romaji -> Hiragana table (longest keys checked first)
const ROMAJI_TABLE = [
  ['kya', 'きゃ'], ['kyu', 'きゅ'], ['kyo', 'きょ'],
  ['sha', 'しゃ'], ['shu', 'しゅ'], ['sho', 'しょ'], ['sya', 'しゃ'], ['syu', 'しゅ'], ['syo', 'しょ'],
  ['cha', 'ちゃ'], ['chu', 'ちゅ'], ['cho', 'ちょ'], ['tya', 'ちゃ'], ['tyu', 'ちゅ'], ['tyo', 'ちょ'],
  ['nya', 'にゃ'], ['nyu', 'にゅ'], ['nyo', 'にょ'],
  ['hya', 'ひゃ'], ['hyu', 'ひゅ'], ['hyo', 'ひょ'],
  ['mya', 'みゃ'], ['myu', 'みゅ'], ['myo', 'みょ'],
  ['rya', 'りゃ'], ['ryu', 'りゅ'], ['ryo', 'りょ'],
  ['gya', 'ぎゃ'], ['gyu', 'ぎゅ'], ['gyo', 'ぎょ'],
  ['ja', 'じゃ'], ['ju', 'じゅ'], ['jo', 'じょ'], ['jya', 'じゃ'], ['jyu', 'じゅ'], ['jyo', 'じょ'],
  ['bya', 'びゃ'], ['byu', 'びゅ'], ['byo', 'びょ'],
  ['pya', 'ぴゃ'], ['pyu', 'ぴゅ'], ['pyo', 'ぴょ'],
  ['shi', 'し'], ['chi', 'ち'], ['tsu', 'つ'], ['dzu', 'づ'], ['dzi', 'ぢ'],
  ['ka', 'か'], ['ki', 'き'], ['ku', 'く'], ['ke', 'け'], ['ko', 'こ'],
  ['sa', 'さ'], ['si', 'し'], ['su', 'す'], ['se', 'せ'], ['so', 'そ'],
  ['ta', 'た'], ['ti', 'ち'], ['tu', 'つ'], ['te', 'て'], ['to', 'と'],
  ['na', 'な'], ['ni', 'に'], ['nu', 'ぬ'], ['ne', 'ね'], ['no', 'の'],
  ['ha', 'は'], ['hi', 'ひ'], ['fu', 'ふ'], ['hu', 'ふ'], ['he', 'へ'], ['ho', 'ほ'],
  ['ma', 'ま'], ['mi', 'み'], ['mu', 'む'], ['me', 'め'], ['mo', 'も'],
  ['ya', 'や'], ['yu', 'ゆ'], ['yo', 'よ'],
  ['ra', 'ら'], ['ri', 'り'], ['ru', 'る'], ['re', 'れ'], ['ro', 'ろ'],
  ['wa', 'わ'], ['wi', 'ゐ'], ['we', 'ゑ'], ['wo', 'を'],
  ['ga', 'が'], ['gi', 'ぎ'], ['gu', 'ぐ'], ['ge', 'げ'], ['go', 'ご'],
  ['za', 'ざ'], ['ji', 'じ'], ['zi', 'じ'], ['zu', 'ず'], ['ze', 'ぜ'], ['zo', 'ぞ'],
  ['da', 'だ'], ['di', 'ぢ'], ['du', 'づ'], ['de', 'で'], ['do', 'ど'],
  ['ba', 'ば'], ['bi', 'び'], ['bu', 'ぶ'], ['be', 'べ'], ['bo', 'ぼ'],
  ['pa', 'ぱ'], ['pi', 'ぴ'], ['pu', 'ぷ'], ['pe', 'ぺ'], ['po', 'ぽ'],
  ['fa', 'ふぁ'], ['fi', 'ふぃ'], ['fe', 'ふぇ'], ['fo', 'ふぉ'],
  ['a', 'あ'], ['i', 'い'], ['u', 'う'], ['e', 'え'], ['o', 'お']
];

export function romajiToHiragana(romaji = '') {
  const s = String(romaji || '')
    .toLowerCase()
    .replace(/[\s\-·/.,!?'"。、！？()（）]/g, '')
    .replace(/ou/g, 'おう')
    .replace(/oo/g, 'おお');

  let out = '';
  let i = 0;
  while (i < s.length) {
    // Handle doubled consonant -> small tsu (except nn)
    if (
      i + 1 < s.length &&
      s[i] === s[i + 1] &&
      'kstcpbzgdfjmrwyh'.includes(s[i])
    ) {
      out += 'っ';
      i += 1;
      continue;
    }

    // Handle standalone 'n' before consonant or end of word
    if (s[i] === 'n') {
      const next = s[i + 1];
      if (!next || (!'aiueoy'.includes(next) && next !== 'n')) {
        out += 'ん';
        i += 1;
        continue;
      }
      if (next === 'n') {
        out += 'ん';
        i += 1;
        continue;
      }
    }

    let matched = false;
    for (const [latin, kana] of ROMAJI_TABLE) {
      if (s.startsWith(latin, i)) {
        out += kana;
        i += latin.length;
        matched = true;
        break;
      }
    }

    if (!matched) {
      // Keep Japanese chars if already present; skip unknown ASCII marks
      if (/[\u3040-\u30FF\u4E00-\u9FAF]/.test(s[i])) {
        out += s[i];
      }
      i += 1;
    }
  }

  return normalizeJapanese(out);
}

// Collapse minor long-vowel & particle-spelling variances for forgiving Japanese comparison
function softPhoneticFold(kanaStr = '') {
  return normalizeJapanese(kanaStr)
    .replace(/を/g, 'お')
    .replace(/は/g, 'わ')
    .replace(/へ/g, 'え')
    .replace(/ぢ/g, 'じ')
    .replace(/づ/g, 'ず')
    .replace(/おう/g, 'おお')
    .replace(/ー/g, '');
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
      curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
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
  return normTarget.length >= 5 ? Math.max(levSim, levSim * 0.6 + bgSim * 0.4) : levSim;
}

function bestSubstringSimilarity(haystack, needle) {
  if (!haystack || !needle) return 0;
  if (haystack.includes(needle)) return 1;
  const nLen = needle.length;
  if (haystack.length <= nLen + 2) {
    return pairSimilarity(haystack, needle);
  }

  let best = pairSimilarity(haystack, needle);
  const minWin = Math.max(1, nLen - 2);
  const maxWin = Math.min(haystack.length, nLen + 2);

  for (let start = 0; start < haystack.length; start++) {
    for (let win = minWin; win <= maxWin; win++) {
      if (start + win > haystack.length) break;
      const sub = haystack.slice(start, start + win);
      const sim = pairSimilarity(sub, needle);
      if (sim > best) best = sim;
      if (best >= 0.99) return 1;
    }
  }
  return best;
}

export function scoreJapaneseSpeech(spokenText, targetJa, targetKana = '', targetRomaji = '') {
  const normSpoken = normalizeJapanese(spokenText);
  const foldSpoken = softPhoneticFold(spokenText);
  const normJa = normalizeJapanese(targetJa);
  const normKana = normalizeJapanese(targetKana);
  const normRomajiKana = targetRomaji ? romajiToHiragana(targetRomaji) : '';

  if (!normSpoken) {
    return {
      score: 0,
      verdict: 'retry',
      feedback: 'Chưa nghe rõ giọng bạn. Hãy thử bấm Mic và nói gần hơn nhé!'
    };
  }

  const candidates = [
    pairSimilarity(normSpoken, normJa),
    normKana ? pairSimilarity(normSpoken, normKana) : 0,
    normKana ? pairSimilarity(foldSpoken, softPhoneticFold(normKana)) : 0,
    normRomajiKana ? pairSimilarity(foldSpoken, softPhoneticFold(normRomajiKana)) : 0
  ];

  const score = Math.round(Math.min(1, Math.max(...candidates)) * 100);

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
      feedback: 'Khá rõ rồi! Nghe lại giọng mình so với mẫu 0.75x để trau chuốt thêm nhé.'
    };
  }
  return {
    score,
    verdict: 'retry',
    feedback: 'Chưa khớp lắm, bấm nghe mẫu 0.75x rồi thử lại nhé!'
  };
}

export function pickBestJapaneseTranscript(alternatives = [], targetJa, targetKana = '', targetRomaji = '') {
  if (!alternatives.length) {
    return { transcript: '', result: scoreJapaneseSpeech('', targetJa, targetKana, targetRomaji) };
  }
  let best = {
    transcript: alternatives[0],
    result: scoreJapaneseSpeech(alternatives[0], targetJa, targetKana, targetRomaji)
  };
  for (let i = 1; i < alternatives.length; i++) {
    const candidate = scoreJapaneseSpeech(alternatives[i], targetJa, targetKana, targetRomaji);
    if (candidate.score > best.result.score) {
      best = { transcript: alternatives[i], result: candidate };
    }
  }
  return best;
}

/**
 * Evaluate speech transcript with 3-color chunk-level fuzzy pronunciation matching:
 * - 'correct' (Xanh lá): sim >= 0.72
 * - 'close'   (Vàng cam): 0.42 <= sim < 0.72
 * - 'retry'   (Đỏ san hô): sim < 0.42
 */
export function evaluatePronunciationChunks({
  spokenText = '',
  alternatives = [],
  romaji = '',
  ja = '',
  kana = ''
}) {
  const alts = alternatives.length > 0 ? alternatives : spokenText ? [spokenText] : [];
  const best = pickBestJapaneseTranscript(alts, ja, kana, romaji);
  const transcript = best.transcript || spokenText;

  const normSpoken = normalizeJapanese(transcript);
  const foldSpoken = softPhoneticFold(transcript);
  const normJa = normalizeJapanese(ja);
  const simJaFull = normSpoken && normJa ? pairSimilarity(normSpoken, normJa) : 0;

  const romajiChunks = chunkRomajiByParticles(romaji || ja);
  const jaChunks = chunkJapaneseByParticles(ja || '');
  const alignedJa = jaChunks.length === romajiChunks.length;

  const chunks = romajiChunks.map((text, idx) => {
    const jaChunk = alignedJa ? jaChunks[idx] : '';
    const normChunkJa = jaChunk ? normalizeJapanese(jaChunk) : '';
    const expectedKana = romaji ? romajiToHiragana(text) : normalizeJapanese(text);
    const foldExpected = softPhoneticFold(expectedKana);

    let sim = 0;
    if (normSpoken) {
      const simKanaSub = expectedKana ? bestSubstringSimilarity(normSpoken, expectedKana) : 0;
      const simFoldSub = foldExpected ? bestSubstringSimilarity(foldSpoken, foldExpected) : 0;
      const simJaSub = normChunkJa ? bestSubstringSimilarity(normSpoken, normChunkJa) : 0;
      sim = Math.max(simKanaSub, simFoldSub, simJaSub);

      // Avoid unfair red flags when full Kanji transcript matches closely
      if (simJaFull >= 0.85) {
        sim = Math.max(sim, simJaFull);
      } else if (best.result.score >= 82) {
        sim = Math.max(sim, 0.78);
      }
    }

    const chunkScore = Math.round(Math.min(1, sim) * 100);
    const status =
      sim >= 0.72 ? 'correct' : sim >= 0.42 ? 'close' : 'retry';

    return {
      text,
      jaChunk,
      status,
      score: chunkScore
    };
  });

  // Encourage Learner: if chunks match better than raw Levenshtein, blend cleanly
  const avgChunkScore =
    chunks.length > 0
      ? Math.round(chunks.reduce((sum, c) => sum + c.score, 0) / chunks.length)
      : best.result.score;
  const finalScore = Math.max(best.result.score, Math.round(best.result.score * 0.55 + avgChunkScore * 0.45));

  const verdict = finalScore >= 75 ? 'great' : finalScore >= 45 ? 'good' : 'retry';
  const feedback =
    verdict === 'great'
      ? 'Phát âm rất tự nhiên! Quá chuẩn luôn!'
      : verdict === 'good'
      ? 'Khá rõ rồi! Chú ý các cụm vàng cam/đỏ san hô để đọc mượt hơn nhé.'
      : 'Chưa khớp lắm — bấm nghe giọng mẫu 0.75x rồi so sánh với giọng mình nhé!';

  return {
    transcript,
    score: finalScore,
    verdict,
    feedback,
    chunks
  };
}
