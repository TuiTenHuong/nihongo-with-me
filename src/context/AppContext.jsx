import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import {
  exportProgressJson,
  getTodayKey,
  loadProgress,
  parseImportedProgress,
  recordChestClaim,
  recordLessonCompletion,
  recordMistakePhrases,
  recordSpeechMistakePhrase,
  updateMatchBestScore,
  updatePhraseSrs,
  saveProgress,
  computeUpdatedStreak
} from '../utils/storage.js';
import { initSpeechVoices, speakJapanese } from '../utils/speech.js';
import {
  playChestOpen,
  playClick,
  playComboCorrect,
  playComplete,
  playGo,
  playMissionCheck,
  playTick,
  playWrong
} from '../utils/soundFx.js';
import { getMascotById, preloadMascotImages } from '../data/mascots.ts';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [progress, setProgress] = useState(() => loadProgress());
  const [activeSpeakingId, setActiveSpeakingId] = useState(null);
  const [cheatSheetOpen, setCheatSheetOpen] = useState(false);
  const [mascotPickerOpen, setMascotPickerOpen] = useState(false);
  const [activeTourTab, setActiveTourTab] = useState(null);
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    initSpeechVoices();
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = useCallback((message, type = 'success') => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast({ id: Date.now(), message, type });
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
    }, 3000);
  }, []);

  const setDisplayMode = useCallback(
    (mode) => {
      if (!['romaji', 'dual', 'japanese'].includes(mode)) return;
      if (progress.soundEnabled) playClick();
      setProgress((prev) => ({ ...prev, displayMode: mode }));
    },
    [progress.soundEnabled]
  );

  const setActiveCourseId = useCallback((courseId) => {
    setProgress((prev) => ({ ...prev, activeCourseId: courseId }));
  }, []);

  const setActiveMascotId = useCallback((mascotId) => {
    const chosen = getMascotById(mascotId);
    setProgress((prev) => ({ ...prev, activeMascotId: chosen.id }));
  }, []);

  const activeMascot = getMascotById(progress.activeMascotId);

  useEffect(() => {
    preloadMascotImages(activeMascot);
  }, [activeMascot]);

  const completeLesson = useCallback((lessonId, xpGain = 20, phraseIds = []) => {
    setProgress((prev) => recordLessonCompletion(prev, lessonId, xpGain, phraseIds));
  }, []);

  const recordPhraseMistake = useCallback((phraseIds = [], reason = 'exercise') => {
    if (!phraseIds.length) return;
    setProgress((prev) => recordMistakePhrases(prev, phraseIds, reason));
  }, []);

  const recordSpeechMistake = useCallback((phraseObj) => {
    if (!phraseObj) return;
    setProgress((prev) => recordSpeechMistakePhrase(prev, phraseObj));
  }, []);

  const saveMatchBestScore = useCallback((score) => {
    setProgress((prev) => updateMatchBestScore(prev, score));
  }, []);

  const setNickname = useCallback((name) => {
    const clean = String(name || '').trim().slice(0, 20);
    setProgress((prev) => ({
      ...prev,
      nickname: clean,
      onboardingNicknameSeen: true
    }));
  }, []);

  const skipNickname = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      onboardingNicknameSeen: true
    }));
  }, []);

  const markTourSeen = useCallback((tabId) => {
    if (!tabId) return;
    setProgress((prev) => ({
      ...prev,
      seenTours: {
        ...(prev.seenTours || {}),
        [tabId]: true
      }
    }));
    setActiveTourTab((curr) => (curr === tabId ? null : curr));
  }, []);

  const replayTour = useCallback((tabId) => {
    if (tabId) setActiveTourTab(tabId);
  }, []);

  const closeTour = useCallback(() => {
    setActiveTourTab(null);
  }, []);

  const markMicWarmupSeen = useCallback(() => {
    setProgress((prev) => ({ ...prev, micWarmupSeen: true }));
  }, []);

  const ratePhraseSrs = useCallback((phraseId, rating) => {
    if (!phraseId) return;
    setProgress((prev) => updatePhraseSrs(prev, phraseId, rating));
  }, []);

  const unlockPart = useCallback(
    (partNumber) => {
      setProgress((prev) => {
        if (prev.unlockedParts.includes(partNumber)) return prev;
        return {
          ...prev,
          unlockedParts: [...prev.unlockedParts, partNumber].sort((a, b) => a - b)
        };
      });
      showToast(`Đã mở khóa Part ${partNumber}! Cùng chinh phục nhé 🎉`, 'success');
    },
    [showToast]
  );

  const addBonusXp = useCallback((amount = 10) => {
    setProgress((prev) => {
      const today = getTodayKey();
      return {
        ...prev,
        xp: prev.xp + amount,
        dailyXp: (prev.lastStudyDate === today ? prev.dailyXp : 0) + amount,
        streak: computeUpdatedStreak(prev),
        lastStudyDate: today
      };
    });
  }, []);

  const claimTreasureChest = useCallback((chestId, xpReward = 50) => {
    setProgress((prev) => recordChestClaim(prev, chestId, xpReward));
  }, []);

  const toggleSound = useCallback(() => {
    setProgress((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }));
  }, []);

  const sfx = {
    click: () => progress.soundEnabled && playClick(),
    correct: (combo = 1) => progress.soundEnabled && playComboCorrect(combo),
    wrong: () => progress.soundEnabled && playWrong(),
    complete: () => progress.soundEnabled && playComplete(),
    chestOpen: () => progress.soundEnabled && playChestOpen(),
    missionCheck: () => progress.soundEnabled && playMissionCheck(),
    tick: () => progress.soundEnabled && playTick(),
    go: () => progress.soundEnabled && playGo()
  };

  const speak = useCallback(
    (text, rate = 1.0, speakId = null) => {
      const id = speakId || `${text}-${rate}`;
      return speakJapanese(text, {
        rate,
        onStart: () => setActiveSpeakingId(id),
        onEnd: () => setActiveSpeakingId((curr) => (curr === id ? null : curr)),
        onError: (msg) => {
          setActiveSpeakingId((curr) => (curr === id ? null : curr));
          showToast(msg, 'warning');
        }
      });
    },
    [showToast]
  );

  const exportData = useCallback(() => {
    exportProgressJson(progress);
    showToast('Đã xuất file sao lưu JSON thành công!', 'success');
  }, [progress, showToast]);

  const importData = useCallback(
    async (file) => {
      if (!file) return;
      try {
        const text = await file.text();
        const next = parseImportedProgress(text);
        setProgress(next);
        showToast('Đã khôi phục tiến độ học từ file JSON!', 'success');
      } catch (err) {
        showToast(err?.message || 'Không thể đọc file JSON này.', 'error');
      }
    },
    [showToast]
  );

  return (
    <AppContext.Provider
      value={{
        progress,
        displayMode: progress.displayMode,
        setDisplayMode,
        setActiveCourseId,
        activeMascot,
        setActiveMascotId,
        mascotPickerOpen,
        openMascotPicker: () => setMascotPickerOpen(true),
        closeMascotPicker: () => setMascotPickerOpen(false),
        completeLesson,
        recordPhraseMistake,
        recordSpeechMistake,
        saveMatchBestScore,
        setNickname,
        skipNickname,
        markTourSeen,
        activeTourTab,
        replayTour,
        closeTour,
        markMicWarmupSeen,
        ratePhraseSrs,
        unlockPart,
        addBonusXp,
        claimTreasureChest,
        cheatSheetOpen,
        setCheatSheetOpen,
        openCheatSheet: () => setCheatSheetOpen(true),
        closeCheatSheet: () => setCheatSheetOpen(false),
        toggleSound,
        sfx,
        speak,
        activeSpeakingId,
        exportData,
        importData,
        toast,
        showToast
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
