import { applySrsRating } from './srs.js';

const STORAGE_KEY = 'mochigo_progress_v1';

export function getTodayKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getYesterdayKey() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return getTodayKey(d);
}

export const DEFAULT_PROGRESS = {
  displayMode: 'romaji', // 'romaji' | 'dual' | 'japanese'
  activeCourseId: 'comm-zero',
  activeMascotId: 'raiden',
  xp: 0,
  dailyXp: 0,
  dailyGoal: 50,
  streak: 1,
  lastStudyDate: null,
  completedLessons: [],
  unlockedParts: [1, 2],
  masteredPhraseIds: [],
  wrongPhraseIds: [],
  srsRecords: {},
  customMistakePhrases: {},
  claimedChests: [],
  matchBestScore: 0,
  nickname: '',
  onboardingNicknameSeen: false,
  seenTours: {
    learn: false,
    conversation: false,
    review: false,
    kana: false
  },
  micWarmupSeen: false,
  soundEnabled: true
};

export function loadProgress() {
  if (typeof window === 'undefined') return { ...DEFAULT_PROGRESS };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PROGRESS };
    const parsed = JSON.parse(raw);
    const today = getTodayKey();
    const yesterday = getYesterdayKey();

    let streak = Number.isFinite(parsed.streak) ? Math.max(1, parsed.streak) : 1;
    let dailyXp = Number.isFinite(parsed.dailyXp) ? Math.max(0, parsed.dailyXp) : 0;

    if (parsed.lastStudyDate && parsed.lastStudyDate !== today) {
      dailyXp = 0;
      if (parsed.lastStudyDate !== yesterday) {
        streak = 1;
      }
    }

    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      displayMode: ['romaji', 'dual', 'japanese'].includes(parsed.displayMode)
        ? parsed.displayMode
        : 'romaji',
      activeCourseId:
        parsed.activeCourseId === 'kana-side'
          ? 'hiragana'
          : ['comm-zero', 'hiragana', 'katakana'].includes(parsed.activeCourseId)
          ? parsed.activeCourseId
          : 'comm-zero',
      activeMascotId:
        typeof parsed.activeMascotId === 'string' && parsed.activeMascotId.trim()
          ? parsed.activeMascotId.trim()
          : 'raiden',
      completedLessons: Array.isArray(parsed.completedLessons)
        ? [...new Set(parsed.completedLessons)]
        : [],
      unlockedParts: Array.isArray(parsed.unlockedParts)
        ? [...new Set([1, 2, ...parsed.unlockedParts.map(Number).filter((n) => n >= 1 && n <= 5)])].sort((a, b) => a - b)
        : [1, 2],
      masteredPhraseIds: Array.isArray(parsed.masteredPhraseIds)
        ? [...new Set(parsed.masteredPhraseIds)]
        : [],
      wrongPhraseIds: Array.isArray(parsed.wrongPhraseIds)
        ? [...new Set(parsed.wrongPhraseIds)]
        : [],
      srsRecords:
        parsed.srsRecords && typeof parsed.srsRecords === 'object' && !Array.isArray(parsed.srsRecords)
          ? parsed.srsRecords
          : {},
      customMistakePhrases:
        parsed.customMistakePhrases &&
        typeof parsed.customMistakePhrases === 'object' &&
        !Array.isArray(parsed.customMistakePhrases)
          ? parsed.customMistakePhrases
          : {},
      claimedChests: Array.isArray(parsed.claimedChests)
        ? [...new Set(parsed.claimedChests.filter((id) => typeof id === 'string'))]
        : [],
      matchBestScore: Number.isFinite(Number(parsed.matchBestScore))
        ? Math.max(0, Math.round(Number(parsed.matchBestScore)))
        : 0,
      nickname: typeof parsed.nickname === 'string' ? parsed.nickname.trim().slice(0, 20) : '',
      onboardingNicknameSeen: Boolean(parsed.onboardingNicknameSeen),
      seenTours: {
        learn: Boolean(parsed.seenTours?.learn),
        conversation: Boolean(parsed.seenTours?.conversation),
        review: Boolean(parsed.seenTours?.review),
        kana: Boolean(parsed.seenTours?.kana)
      },
      micWarmupSeen: Boolean(parsed.micWarmupSeen),
      xp: Number.isFinite(parsed.xp) ? Math.max(0, parsed.xp) : 0,
      dailyGoal: Number.isFinite(parsed.dailyGoal) ? Math.max(10, parsed.dailyGoal) : 50,
      dailyXp,
      streak,
      soundEnabled: typeof parsed.soundEnabled === 'boolean' ? parsed.soundEnabled : true
    };
  } catch {
    return { ...DEFAULT_PROGRESS };
  }
}

export function saveProgress(state) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota errors
  }
}

export function computeUpdatedStreak(state) {
  const today = getTodayKey();
  const yesterday = getYesterdayKey();
  if (state.lastStudyDate === today) return state.streak;
  if (state.lastStudyDate === yesterday) return state.streak + 1;
  return state.streak >= 1 ? state.streak : 1;
}

export function recordLessonCompletion(state, lessonId, xpGain = 20, phraseIds = []) {
  const today = getTodayKey();
  const now = Date.now();
  const nextStreak = computeUpdatedStreak(state);
  const completedLessons = state.completedLessons.includes(lessonId)
    ? state.completedLessons
    : [...state.completedLessons, lessonId];
  const masteredPhraseIds = [...new Set([...state.masteredPhraseIds, ...phraseIds])];

  const nextSrs = { ...(state.srsRecords || {}) };
  for (const pid of phraseIds) {
    if (!nextSrs[pid]) {
      nextSrs[pid] = {
        level: 1,
        intervalDays: 0,
        repetitions: 0,
        ease: 2.3,
        nextReviewAt: now, // ready for first reinforcement review
        lastRating: 'new',
        wrongCount: 0
      };
    }
  }

  return {
    ...state,
    xp: state.xp + xpGain,
    dailyXp: (state.lastStudyDate === today ? state.dailyXp : 0) + xpGain,
    streak: nextStreak,
    lastStudyDate: today,
    completedLessons,
    masteredPhraseIds,
    srsRecords: nextSrs
  };
}

export function recordMistakePhrases(state, phraseIds = [], reason = 'exercise') {
  if (!Array.isArray(phraseIds) || phraseIds.length === 0) return state;
  const now = Date.now();
  const wrongPhraseIds = [...new Set([...(state.wrongPhraseIds || []), ...phraseIds])];
  const nextSrs = { ...(state.srsRecords || {}) };

  for (const pid of phraseIds) {
    const prev = nextSrs[pid] || {};
    nextSrs[pid] = {
      level: 1,
      intervalDays: 0,
      repetitions: 0,
      ease: Math.max(1.3, Number(((prev.ease || 2.3) - 0.15).toFixed(2))),
      nextReviewAt: now,
      lastRating: 'forgot',
      lastReviewedAt: now,
      wrongCount: (prev.wrongCount || 0) + 1,
      reason
    };
  }

  return {
    ...state,
    wrongPhraseIds,
    srsRecords: nextSrs
  };
}

export function recordSpeechMistakePhrase(state, phraseObj) {
  if (!phraseObj?.ja && !phraseObj?.romaji) return state;
  const phraseId = phraseObj.id || `sp-${phraseObj.ja || phraseObj.romaji}`.slice(0, 64);
  const customMistakePhrases = {
    ...(state.customMistakePhrases || {})
  };
  if (!customMistakePhrases[phraseId] || phraseObj.source === 'roleplay' || phraseObj.source === 'shadowing') {
    customMistakePhrases[phraseId] = {
      id: phraseId,
      romaji: phraseObj.romaji || phraseObj.ja,
      romajiChunked: phraseObj.romajiChunked || '',
      ja: phraseObj.ja || phraseObj.romaji,
      kana: phraseObj.kana || phraseObj.ja || '',
      vi: phraseObj.vi || 'Luyện phát âm',
      nuance: phraseObj.nuance || phraseObj.pitchHint || 'Luyện nghe mẫu 0.75x và đọc chậm từng cụm trợ từ.',
      partNumber: phraseObj.partNumber || 1,
      source: phraseObj.source || 'speech'
    };
  }
  const updated = recordMistakePhrases(
    { ...state, customMistakePhrases },
    [phraseId],
    'speech'
  );
  return updated;
}

export function updateMatchBestScore(state, score = 0) {
  const safe = Math.max(0, Math.round(Number(score) || 0));
  if (safe <= (state.matchBestScore || 0)) return state;
  return { ...state, matchBestScore: safe };
}

export function updatePhraseSrs(state, phraseId, rating) {
  if (!phraseId) return state;
  const prevRecords = state.srsRecords || {};
  const nextRecord = applySrsRating(prevRecords[phraseId], rating);
  const masteredPhraseIds = state.masteredPhraseIds.includes(phraseId)
    ? state.masteredPhraseIds
    : [...state.masteredPhraseIds, phraseId];

  let wrongPhraseIds = state.wrongPhraseIds || [];
  if (rating === 'mastered') {
    wrongPhraseIds = wrongPhraseIds.filter((id) => id !== phraseId);
  } else if (rating === 'forgot' && !wrongPhraseIds.includes(phraseId)) {
    wrongPhraseIds = [...wrongPhraseIds, phraseId];
  }

  return {
    ...state,
    masteredPhraseIds,
    wrongPhraseIds,
    srsRecords: {
      ...prevRecords,
      [phraseId]: nextRecord
    }
  };
}

export function recordChestClaim(state, chestId, xpReward = 50) {
  if (!chestId) return state;
  const claimedChests = Array.isArray(state.claimedChests) ? state.claimedChests : [];
  if (claimedChests.includes(chestId)) return state;
  const today = getTodayKey();
  return {
    ...state,
    claimedChests: [...claimedChests, chestId],
    xp: state.xp + xpReward,
    dailyXp: (state.lastStudyDate === today ? state.dailyXp : 0) + xpReward,
    streak: computeUpdatedStreak(state),
    lastStudyDate: today
  };
}

export function exportProgressJson(state) {
  const payload = {
    app: 'MochiGo',
    version: 1,
    exportedAt: new Date().toISOString(),
    progress: state
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `mochigo-backup-${getTodayKey()}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function parseImportedProgress(rawText) {
  const parsed = JSON.parse(rawText);
  const data = parsed?.progress && typeof parsed.progress === 'object' ? parsed.progress : parsed;
  if (!data || typeof data !== 'object') {
    throw new Error('File JSON không đúng định dạng MochiGo.');
  }
  if (!('xp' in data) && !('completedLessons' in data) && !('unlockedParts' in data)) {
    throw new Error('Không tìm thấy dữ liệu tiến độ hợp lệ trong file.');
  }

  return {
    ...DEFAULT_PROGRESS,
    ...data,
    displayMode: ['romaji', 'dual', 'japanese'].includes(data.displayMode)
      ? data.displayMode
      : 'romaji',
    activeCourseId:
      data.activeCourseId === 'kana-side'
        ? 'hiragana'
        : ['comm-zero', 'hiragana', 'katakana'].includes(data.activeCourseId)
        ? data.activeCourseId
        : 'comm-zero',
    activeMascotId:
      typeof data.activeMascotId === 'string' && data.activeMascotId.trim()
        ? data.activeMascotId.trim()
        : 'raiden',
    xp: Number.isFinite(Number(data.xp)) ? Math.max(0, Number(data.xp)) : 0,
    dailyXp: Number.isFinite(Number(data.dailyXp)) ? Math.max(0, Number(data.dailyXp)) : 0,
    dailyGoal: Number.isFinite(Number(data.dailyGoal)) ? Math.max(10, Number(data.dailyGoal)) : 50,
    streak: Number.isFinite(Number(data.streak)) ? Math.max(1, Number(data.streak)) : 1,
    completedLessons: Array.isArray(data.completedLessons)
      ? [...new Set(data.completedLessons.filter((id) => typeof id === 'string'))]
      : [],
    unlockedParts: Array.isArray(data.unlockedParts)
      ? [...new Set([1, 2, ...data.unlockedParts.map(Number).filter((n) => n >= 1 && n <= 5)])].sort((a, b) => a - b)
      : [1, 2],
    masteredPhraseIds: Array.isArray(data.masteredPhraseIds)
      ? [...new Set(data.masteredPhraseIds.filter((id) => typeof id === 'string'))]
      : [],
    wrongPhraseIds: Array.isArray(data.wrongPhraseIds)
      ? [...new Set(data.wrongPhraseIds.filter((id) => typeof id === 'string'))]
      : [],
    srsRecords:
      data.srsRecords && typeof data.srsRecords === 'object' && !Array.isArray(data.srsRecords)
        ? data.srsRecords
        : {},
    customMistakePhrases:
      data.customMistakePhrases &&
      typeof data.customMistakePhrases === 'object' &&
      !Array.isArray(data.customMistakePhrases)
        ? data.customMistakePhrases
        : {},
    claimedChests: Array.isArray(data.claimedChests)
      ? [...new Set(data.claimedChests.filter((id) => typeof id === 'string'))]
      : [],
    matchBestScore: Number.isFinite(Number(data.matchBestScore))
      ? Math.max(0, Math.round(Number(data.matchBestScore)))
      : 0,
    nickname: typeof data.nickname === 'string' ? data.nickname.trim().slice(0, 20) : '',
    onboardingNicknameSeen: Boolean(data.onboardingNicknameSeen),
    seenTours: {
      learn: Boolean(data.seenTours?.learn),
      conversation: Boolean(data.seenTours?.conversation),
      review: Boolean(data.seenTours?.review),
      kana: Boolean(data.seenTours?.kana)
    },
    micWarmupSeen: Boolean(data.micWarmupSeen),
    soundEnabled: typeof data.soundEnabled === 'boolean' ? data.soundEnabled : true
  };
}
