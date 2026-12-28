// 5-level MochiMochi-inspired SRS scheduler for Japanese speaking recall

export const SRS_RATINGS = {
  forgot: {
    id: 'forgot',
    label: 'Quên',
    sub: 'Cấp 1 • Sau 10 phút'
  },
  hesitant: {
    id: 'hesitant',
    label: 'Hơi khựng',
    sub: 'Cấp 2 • Sau 1 ngày'
  },
  mastered: {
    id: 'mastered',
    label: 'Thuộc lòng',
    sub: 'Tăng 1 cấp nhớ'
  }
};

const DAY_MS = 24 * 60 * 60 * 1000;

export const SRS_LEVELS = [
  {
    level: 1,
    label: 'Cấp 1',
    shortLabel: '10 phút',
    intervalMs: 10 * 60 * 1000,
    intervalDays: 0,
    color: '#EF4444',
    bgClass: 'bg-[#FEE2E2]',
    borderClass: 'border-[#FCA5A5]',
    textClass: 'text-[#B91C1C]'
  },
  {
    level: 2,
    label: 'Cấp 2',
    shortLabel: '1 ngày',
    intervalMs: 1 * DAY_MS,
    intervalDays: 1,
    color: '#F97316',
    bgClass: 'bg-[#FFEDD5]',
    borderClass: 'border-[#FDBA74]',
    textClass: 'text-[#C2410C]'
  },
  {
    level: 3,
    label: 'Cấp 3',
    shortLabel: '3 ngày',
    intervalMs: 3 * DAY_MS,
    intervalDays: 3,
    color: '#EAB308',
    bgClass: 'bg-[#FEF9C3]',
    borderClass: 'border-[#FDE047]',
    textClass: 'text-[#A16207]'
  },
  {
    level: 4,
    label: 'Cấp 4',
    shortLabel: '7 ngày',
    intervalMs: 7 * DAY_MS,
    intervalDays: 7,
    color: '#0EA5E9',
    bgClass: 'bg-[#E0F2FE]',
    borderClass: 'border-[#7DD3FC]',
    textClass: 'text-[#0369A1]'
  },
  {
    level: 5,
    label: 'Cấp 5',
    shortLabel: 'Đã thuộc',
    intervalMs: 14 * DAY_MS,
    intervalDays: 14,
    color: '#58CC02',
    bgClass: 'bg-[#DCFCE7]',
    borderClass: 'border-[#86EFAC]',
    textClass: 'text-[#15803D]'
  }
];

export function getSrsLevelMeta(level = 1) {
  const clamped = Math.max(1, Math.min(5, Math.round(level)));
  return SRS_LEVELS[clamped - 1];
}

export function getSrsLevel(record) {
  if (!record) return 1;
  if (Number.isFinite(record.level) && record.level >= 1 && record.level <= 5) {
    return Math.round(record.level);
  }
  // Backwards-compatible migration from older interval/repetitions schema
  if (record.lastRating === 'forgot' || record.lastRating === 'new') return 1;
  const days = Number(record.intervalDays) || 0;
  const reps = Number(record.repetitions) || 0;
  if (days >= 14 || reps >= 4) return 5;
  if (days >= 7 || reps >= 3) return 4;
  if (days >= 3 || reps >= 2) return 3;
  if (days >= 1 || reps >= 1) return 2;
  return 1;
}

export function applySrsRating(prevRecord = {}, rating, now = Date.now()) {
  const ease = Number.isFinite(prevRecord?.ease) ? prevRecord.ease : 2.3;
  const prevLevel = getSrsLevel(prevRecord);
  const wrongCount = Number.isFinite(prevRecord?.wrongCount) ? prevRecord.wrongCount : 0;

  if (rating === 'forgot') {
    const meta = getSrsLevelMeta(1);
    return {
      level: 1,
      intervalDays: meta.intervalDays,
      repetitions: 0,
      ease: Math.max(1.3, Number((ease - 0.2).toFixed(2))),
      nextReviewAt: now + meta.intervalMs,
      lastRating: 'forgot',
      lastReviewedAt: now,
      wrongCount: wrongCount + 1,
      reason: prevRecord?.reason || 'review'
    };
  }

  if (rating === 'hesitant') {
    const nextLevel = Math.max(1, Math.min(2, prevLevel));
    const meta = getSrsLevelMeta(2);
    return {
      level: nextLevel,
      intervalDays: meta.intervalDays,
      repetitions: Math.max(1, prevRecord?.repetitions || 0),
      ease: Math.max(1.5, Number((ease - 0.05).toFixed(2))),
      nextReviewAt: now + meta.intervalMs,
      lastRating: 'hesitant',
      lastReviewedAt: now,
      wrongCount,
      reason: prevRecord?.reason || 'review'
    };
  }

  // 'mastered' advances up 1 level (Cấp 1 -> 2 -> 3 -> 4 -> 5)
  const nextLevel = Math.min(5, prevLevel + 1);
  const meta = getSrsLevelMeta(nextLevel);
  return {
    level: nextLevel,
    intervalDays: meta.intervalDays,
    repetitions: (prevRecord?.repetitions || 0) + 1,
    ease: Math.min(2.8, Number((ease + 0.1).toFixed(2))),
    nextReviewAt: now + meta.intervalMs,
    lastRating: 'mastered',
    lastReviewedAt: now,
    wrongCount,
    reason: prevRecord?.reason || 'review'
  };
}

export function isPhraseDue(record, now = Date.now()) {
  if (!record || !Number.isFinite(record.nextReviewAt)) return true;
  return record.nextReviewAt <= now;
}

export function formatNextReviewVi(record, now = Date.now()) {
  if (!record || !Number.isFinite(record.nextReviewAt)) return 'Ôn ngay';
  const level = getSrsLevel(record);
  if (level >= 5 && record.nextReviewAt > now) return 'Đã thuộc';
  const diff = record.nextReviewAt - now;
  if (diff <= 0) return 'Ôn ngay';

  const mins = Math.ceil(diff / 60000);
  if (mins < 60) return `Sau ${mins} phút`;

  const hours = Math.ceil(diff / (60 * 60 * 1000));
  if (hours < 24) return `Sau ${hours} giờ`;

  const days = Math.ceil(diff / DAY_MS);
  return `Sau ${days} ngày`;
}

export function getAllTrackablePhrases(allPhrases = [], progress = {}) {
  const map = new Map();
  for (const p of allPhrases) {
    if (p?.id) map.set(p.id, p);
  }
  const custom = progress?.customMistakePhrases || {};
  for (const [id, p] of Object.entries(custom)) {
    if (p && !map.has(id)) {
      map.set(id, { ...p, id });
    }
  }
  return Array.from(map.values());
}

export function getGoldenTimePhrases(allPhrases = [], progress = {}, now = Date.now()) {
  const pool = getAllTrackablePhrases(allPhrases, progress);
  const srs = progress?.srsRecords || {};
  const wrongSet = new Set(progress?.wrongPhraseIds || []);
  const trackedIds = new Set([
    ...(progress?.masteredPhraseIds || []),
    ...(progress?.wrongPhraseIds || []),
    ...Object.keys(srs)
  ]);

  if (trackedIds.size === 0) return [];

  return pool.filter((p) => {
    if (!trackedIds.has(p.id)) return false;
    const rec = srs[p.id];
    const level = getSrsLevel(rec);
    if (level >= 5 && !wrongSet.has(p.id)) return false;
    return isPhraseDue(rec, now);
  });
}

export function getSrsLevelDistribution(allPhrases = [], progress = {}) {
  const srs = progress?.srsRecords || {};
  const trackedIds = new Set([
    ...(progress?.masteredPhraseIds || []),
    ...(progress?.wrongPhraseIds || []),
    ...Object.keys(srs)
  ]);
  const pool = getAllTrackablePhrases(allPhrases, progress).filter((p) =>
    trackedIds.has(p.id)
  );

  const counts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  for (const p of pool) {
    const level = getSrsLevel(srs[p.id]);
    counts[level] = (counts[level] || 0) + 1;
  }
  return counts;
}

export function buildReviewPool(allPhrases, progress) {
  const merged = getAllTrackablePhrases(allPhrases, progress);
  const trackedIds = new Set([
    ...(progress.masteredPhraseIds || []),
    ...(progress.wrongPhraseIds || []),
    ...Object.keys(progress.srsRecords || {})
  ]);

  const tracked = merged.filter((p) => trackedIds.has(p.id));
  if (tracked.length > 0) {
    return { phrases: tracked, isStarter: false };
  }

  const starter = allPhrases.filter((p) => p.partNumber === 1);
  return { phrases: starter.length > 0 ? starter : allPhrases.slice(0, 8), isStarter: true };
}

export function buildReviewQueue(allPhrases, progress, limit = 8, now = Date.now()) {
  const { phrases, isStarter } = buildReviewPool(allPhrases, progress);
  const wrongSet = new Set(progress.wrongPhraseIds || []);
  const srs = progress.srsRecords || {};

  const scored = phrases.map((p) => {
    const rec = srs[p.id];
    const isWrong = wrongSet.has(p.id);
    const due = isPhraseDue(rec, now);
    const level = getSrsLevel(rec);
    let priority = 4;
    if (isWrong && due) priority = 0;
    else if (due && level === 1) priority = 0;
    else if (isWrong) priority = 1;
    else if (due) priority = 2;
    else if (level <= 2) priority = 3;

    return {
      phrase: p,
      priority,
      level,
      nextReviewAt: rec?.nextReviewAt || 0,
      wrongCount: rec?.wrongCount || 0
    };
  });

  scored.sort((a, b) => {
    if (a.priority !== b.priority) return a.priority - b.priority;
    if (a.level !== b.level) return a.level - b.level;
    if (a.wrongCount !== b.wrongCount) return b.wrongCount - a.wrongCount;
    return a.nextReviewAt - b.nextReviewAt;
  });

  return {
    items: scored.slice(0, limit).map((s) => s.phrase),
    isStarter
  };
}
