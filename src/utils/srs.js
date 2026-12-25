// Lightweight client-side SRS scheduler tailored for fast Japanese speaking recall

export const SRS_RATINGS = {
  forgot: {
    id: 'forgot',
    label: 'Quên',
    sub: 'Nhắc lại sau 10 phút'
  },
  hesitant: {
    id: 'hesitant',
    label: 'Hơi khựng',
    sub: 'Nhắc lại sau 1 ngày'
  },
  mastered: {
    id: 'mastered',
    label: 'Thuộc lòng',
    sub: 'Nhắc lại sau 3+ ngày'
  }
};

const DAY_MS = 24 * 60 * 60 * 1000;
const MASTERED_INTERVALS = [1, 3, 7, 14, 30];

export function applySrsRating(prevRecord = {}, rating, now = Date.now()) {
  const ease = Number.isFinite(prevRecord?.ease) ? prevRecord.ease : 2.3;
  const reps = Number.isFinite(prevRecord?.repetitions) ? prevRecord.repetitions : 0;
  const prevInterval = Number.isFinite(prevRecord?.intervalDays) ? prevRecord.intervalDays : 0;
  const wrongCount = Number.isFinite(prevRecord?.wrongCount) ? prevRecord.wrongCount : 0;

  if (rating === 'forgot') {
    return {
      intervalDays: 0,
      repetitions: 0,
      ease: Math.max(1.3, Number((ease - 0.2).toFixed(2))),
      nextReviewAt: now + 10 * 60 * 1000,
      lastRating: 'forgot',
      lastReviewedAt: now,
      wrongCount: wrongCount + 1
    };
  }

  if (rating === 'hesitant') {
    const intervalDays = prevInterval >= 1 ? Math.max(1, Math.round(prevInterval * 1.2)) : 1;
    return {
      intervalDays,
      repetitions: Math.max(1, reps),
      ease: Math.max(1.5, Number((ease - 0.05).toFixed(2))),
      nextReviewAt: now + intervalDays * DAY_MS,
      lastRating: 'hesitant',
      lastReviewedAt: now,
      wrongCount
    };
  }

  // 'mastered'
  const nextReps = reps + 1;
  const intervalDays =
    nextReps <= MASTERED_INTERVALS.length
      ? MASTERED_INTERVALS[nextReps - 1]
      : Math.max(30, Math.round(prevInterval * ease));

  return {
    intervalDays,
    repetitions: nextReps,
    ease: Math.min(2.8, Number((ease + 0.1).toFixed(2))),
    nextReviewAt: now + intervalDays * DAY_MS,
    lastRating: 'mastered',
    lastReviewedAt: now,
    wrongCount
  };
}

export function isPhraseDue(record, now = Date.now()) {
  if (!record || !Number.isFinite(record.nextReviewAt)) return true;
  return record.nextReviewAt <= now;
}

export function formatNextReviewVi(record, now = Date.now()) {
  if (!record || !Number.isFinite(record.nextReviewAt)) return 'Ôn ngay';
  const diff = record.nextReviewAt - now;
  if (diff <= 0) return 'Ôn ngay';

  const mins = Math.ceil(diff / 60000);
  if (mins < 60) return `Sau ${mins} phút`;

  const hours = Math.ceil(diff / (60 * 60 * 1000));
  if (hours < 24) return `Sau ${hours} giờ`;

  const days = Math.ceil(diff / DAY_MS);
  return `Sau ${days} ngày`;
}

export function buildReviewPool(allPhrases, progress) {
  const trackedIds = new Set([
    ...(progress.masteredPhraseIds || []),
    ...(progress.wrongPhraseIds || []),
    ...Object.keys(progress.srsRecords || {})
  ]);

  const tracked = allPhrases.filter((p) => trackedIds.has(p.id));
  if (tracked.length > 0) {
    return { phrases: tracked, isStarter: false };
  }

  // First-time user fallback: seed from unlocked Part 1 so Review works right away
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
    let priority = 3;
    if (isWrong && due) priority = 0;
    else if (due && rec?.lastRating === 'forgot') priority = 0;
    else if (isWrong) priority = 1;
    else if (due) priority = 2;
    else if (rec?.lastRating === 'hesitant') priority = 2;
    else priority = 4;

    return {
      phrase: p,
      priority,
      nextReviewAt: rec?.nextReviewAt || 0,
      wrongCount: rec?.wrongCount || 0
    };
  });

  scored.sort((a, b) => {
    if (a.priority !== b.priority) return a.priority - b.priority;
    if (a.wrongCount !== b.wrongCount) return b.wrongCount - a.wrongCount;
    return a.nextReviewAt - b.nextReviewAt;
  });

  return {
    items: scored.slice(0, limit).map((s) => s.phrase),
    isStarter
  };
}
