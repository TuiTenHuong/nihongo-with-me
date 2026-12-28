// Particle-based phrase chunking ("tách cụm theo trợ từ") for natural Japanese rhythm reading

const ROMAJI_PARTICLES = new Set([
  'wa',
  'ga',
  'o',
  'wo',
  'ni',
  'de',
  'e',
  'kara',
  'made',
  'mo',
  'to',
  'kedo',
  'keredo',
  'node',
  'noni',
  'yori'
]);

const ROMAJI_ADVERBS = new Set([
  'mainichi',
  'kyou',
  'ashita',
  'kinou',
  'ima',
  'itsumo',
  'yoku',
  'tokidoki',
  'chotto',
  'sumimasen',
  'ano',
  'eeto',
  'maa',
  'tabun',
  'zehi',
  'mazu'
]);

const TRAILING_STICKY = new Set(['ka', 'ne', 'yo', 'na', 'desu', 'masu', 'deshita', 'mashita', 'shimasu']);

function stripPunct(word = '') {
  return word.toLowerCase().replace(/^[^a-z]+|[^a-z]+$/gi, '');
}

/**
 * Split Romaji sentences into natural breath/particle chunks.
 * Example:
 * "Watashi wa mainichi nihongo o benkyou shimasu"
 * -> ["Watashi wa", "mainichi", "nihongo o", "benkyou shimasu"]
 */
export function chunkRomajiByParticles(input = '') {
  const raw = String(input || '').trim();
  if (!raw) return [];

  // Normalize existing separators if caller passes pre-chunked text
  const cleaned = raw.replace(/\s*[·/]\s*/g, ' ').replace(/\s+/g, ' ');
  const words = cleaned.split(' ').filter(Boolean);
  if (words.length <= 2) return [cleaned];

  const chunks = [];
  let buffer = [];

  for (let i = 0; i < words.length; i++) {
    const word = words[i];
    const bare = stripPunct(word);
    const hasEndPunct = /[.!?,;:。！？、]$/.test(word);
    const remaining = words.length - i - 1;

    buffer.push(word);

    const nextBare = i + 1 < words.length ? stripPunct(words[i + 1]) : '';
    const nextIsStickyOnly = remaining === 1 && TRAILING_STICKY.has(nextBare);

    // Split on sentence punctuation
    if (hasEndPunct && remaining > 0) {
      chunks.push(buffer.join(' '));
      buffer = [];
      continue;
    }

    // Split after standalone grammatical particles when meaningful words follow
    if (
      ROMAJI_PARTICLES.has(bare) &&
      remaining >= 1 &&
      !nextIsStickyOnly &&
      !(bare === 'to' && remaining === 1)
    ) {
      chunks.push(buffer.join(' '));
      buffer = [];
      continue;
    }

    // Split after discourse/time adverbs when at least 2 words follow
    if (ROMAJI_ADVERBS.has(bare) && remaining >= 2) {
      chunks.push(buffer.join(' '));
      buffer = [];
      continue;
    }
  }

  if (buffer.length > 0) {
    chunks.push(buffer.join(' '));
  }

  // Safety merge: if a single word is stranded at the end and it's just ka/ne/yo/desu, merge back
  if (chunks.length >= 2) {
    const last = chunks[chunks.length - 1];
    const lastBare = stripPunct(last);
    if (!last.includes(' ') && TRAILING_STICKY.has(lastBare)) {
      const merged = `${chunks[chunks.length - 2]} ${last}`;
      chunks.splice(chunks.length - 2, 2, merged);
    }
  }

  return chunks;
}

// Protect fixed greetings & compound expressions so we never split inside them
const PROTECTED_JA_WORDS = [
  'こんにちは',
  'こんばんは',
  'おはようございます',
  'おはよう',
  'ありがとうございます',
  'ありがとう',
  'すみません',
  'ごめんなさい',
  'はじめまして',
  'よろしくおねがいします',
  'よろしくお願いします',
  'おねがいします',
  'お願いします',
  'ください',
  'それでは',
  'では',
  'じゃない',
  'でも',
  'から揚げ',
  'おにぎり',
  'おでん',
  'ごはん',
  'にほんご',
  '日本語',
  '毎日',
  'まいにち'
];

const JA_PARTICLE_BREAKS = [
  'から',
  'まで',
  'けど',
  'けれど',
  'ので',
  'のに',
  'は',
  'が',
  'を',
  'に',
  'で',
  'も'
];

/**
 * Split Japanese sentences into short particle-delimited reading chunks.
 */
export function chunkJapaneseByParticles(input = '') {
  const raw = String(input || '').trim();
  if (!raw) return [];

  // Build protected index ranges so greetings / fixed words stay intact
  const protectedRanges = [];
  for (const w of PROTECTED_JA_WORDS) {
    let startIdx = 0;
    while (startIdx < raw.length) {
      const found = raw.indexOf(w, startIdx);
      if (found === -1) break;
      protectedRanges.push([found, found + w.length]);
      startIdx = found + w.length;
    }
  }

  const isInsideProtected = (idx) =>
    protectedRanges.some(([s, e]) => idx >= s && idx < e);

  const chunks = [];
  let buf = '';

  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    buf += ch;

    // Split on spaces / Japanese punctuation
    if (/[。！？、!?.,\s\u3000]/.test(ch)) {
      const trimmed = buf.trim();
      if (trimmed) chunks.push(trimmed);
      buf = '';
      continue;
    }

    // Check remaining length so we don't strand 1-char endings
    const remaining = raw.length - i - 1;
    if (remaining < 2 || isInsideProtected(i)) continue;

    // Check 2-char particles ending at i, then 1-char particles
    let matchedParticle = false;
    for (const p of JA_PARTICLE_BREAKS) {
      if (p.length === 2 && buf.endsWith(p) && buf.length >= 3) {
        if (!isInsideProtected(i - 1)) {
          matchedParticle = true;
          break;
        }
      }
    }

    if (!matchedParticle && buf.length >= 2) {
      if (JA_PARTICLE_BREAKS.includes(ch)) {
        // Avoid splitting right before another particle, punctuation, or polite copula
        const nextCh = raw[i + 1] || '';
        const nextTwo = raw.slice(i + 1, i + 3);
        const avoidBefore =
          /[。！？、はがをにで、]/.test(nextCh) ||
          nextTwo === 'です' ||
          nextTwo === 'ます' ||
          nextTwo === 'した' ||
          nextTwo === 'ない';
        if (!avoidBefore) {
          matchedParticle = true;
        }
      }
    }

    if (matchedParticle) {
      const trimmed = buf.trim();
      if (trimmed) chunks.push(trimmed);
      buf = '';
    }
  }

  const tail = buf.trim();
  if (tail) {
    if (tail.length === 1 && chunks.length > 0 && !/[。！？]/.test(tail)) {
      chunks[chunks.length - 1] += tail;
    } else {
      chunks.push(tail);
    }
  }

  return chunks;
}

export function formatParticleChunked(str = '', isJapanese = false) {
  const parts = isJapanese ? chunkJapaneseByParticles(str) : chunkRomajiByParticles(str);
  return parts.join(' / ');
}
