import React, { useState } from 'react';
import GardenBackground from './components/artwork/GardenBackground.jsx';
import LeftSidebar from './components/layout/LeftSidebar.jsx';
import RightSidebar from './components/layout/RightSidebar.jsx';
import { MobileTopBar, MobileBottomNav } from './components/layout/MobileNav.jsx';
import LearnPathView from './components/views/LearnPathView.jsx';
import ConversationView from './components/views/ConversationView.jsx';
import ReviewView from './components/views/ReviewView.jsx';
import KanaView from './components/views/KanaView.jsx';
import LessonModal from './components/lesson/LessonModal.jsx';
import KanaLessonModal from './components/lesson/KanaLessonModal.jsx';
import CourseModal from './components/modals/CourseModal.jsx';
import CheatSheetModal from './components/modals/CheatSheetModal.jsx';
import MascotPickerModal from './components/modals/MascotPickerModal.jsx';
import NicknameModal from './components/onboarding/NicknameModal.jsx';
import ContextualTour from './components/onboarding/ContextualTour.jsx';
import Toast from './components/common/Toast.jsx';
import { useApp } from './context/AppContext.jsx';
import { ALL_LESSONS } from './data/index.js';

export default function App() {
  const {
    progress,
    cheatSheetOpen,
    closeCheatSheet,
    mascotPickerOpen,
    closeMascotPicker
  } = useApp();
  const [activeTab, setActiveTab] = useState('learn');
  const [activeLesson, setActiveLesson] = useState(null);
  const [courseModalOpen, setCourseModalOpen] = useState(false);
  const [editNicknameOpen, setEditNicknameOpen] = useState(false);
  const [writePreselect, setWritePreselect] = useState(null);
  const [reviewLaunchMode, setReviewLaunchMode] = useState(null);

  const handleGoToWrite = (script = 'hiragana', char = null) => {
    setWritePreselect({ script, char, ts: Date.now() });
    setActiveTab('kana');
  };

  const handleOpenReviewMode = (mode) => {
    setReviewLaunchMode(mode);
    setActiveTab('review');
  };

  const handleContinueLearning = () => {
    const nextLesson =
      ALL_LESSONS.find(
        (l) =>
          progress.unlockedParts.includes(l.part) &&
          !progress.completedLessons.includes(l.id)
      ) || ALL_LESSONS[0];
    setActiveTab('learn');
    if (nextLesson) {
      setActiveLesson(nextLesson);
    }
  };

  return (
    <div className="min-h-[100dvh] w-full max-w-full relative overflow-x-hidden">
      {/* Lush pastel MochiKana garden backdrop */}
      <GardenBackground />

      {/* Global Toast notifications */}
      <Toast />

      {/* Mobile Top Header (< 768px) */}
      <MobileTopBar onOpenCourseModal={() => setCourseModalOpen(true)} />

      {/* Responsive 3-column desktop/tablet grid (>= 768px) */}
      <div className="max-w-[1260px] mx-auto grid grid-cols-1 md:grid-cols-[188px_minmax(0,1fr)_212px] lg:grid-cols-[236px_minmax(0,620px)_276px] justify-center md:gap-4 lg:gap-7 md:px-4 lg:px-6 md:py-4">
        {/* Left Navigation Column (>= 768px) */}
        <LeftSidebar activeTab={activeTab} onChangeTab={setActiveTab} />

        {/* Center Main Content Sheet */}
        <main className="bg-white min-h-[calc(100dvh-100px)] md:min-h-[calc(100dvh-2rem)] md:rounded-3xl md:shadow-[0_14px_40px_rgba(45,76,42,0.18)] md:border border-white overflow-x-hidden min-w-0">
          {activeTab === 'learn' && (
            <LearnPathView
              onOpenLesson={(lesson) => setActiveLesson(lesson)}
              onOpenCourseModal={() => setCourseModalOpen(true)}
              onGoToWrite={handleGoToWrite}
              onOpenReviewMode={handleOpenReviewMode}
            />
          )}
          {activeTab === 'conversation' && <ConversationView />}
          {activeTab === 'review' && (
            <ReviewView
              initialMode={reviewLaunchMode}
              onClearInitialMode={() => setReviewLaunchMode(null)}
              onContinueLearning={handleContinueLearning}
            />
          )}
          {activeTab === 'kana' && <KanaView preselect={writePreselect} />}
        </main>

        {/* Right Course + Stats Column (>= 768px) */}
        <RightSidebar
          onOpenCourseModal={() => setCourseModalOpen(true)}
          onEditNickname={() => setEditNicknameOpen(true)}
        />
      </div>

      {/* Mobile Fixed Bottom Navigation Bar (< 768px, hidden while inside a lesson modal) */}
      {!activeLesson && (
        <MobileBottomNav activeTab={activeTab} onChangeTab={setActiveTab} />
      )}

      {/* Fullscreen Interactive Lesson Modal */}
      {activeLesson && activeLesson.kind === 'kana' && (
        <KanaLessonModal
          key={activeLesson.id}
          lesson={activeLesson}
          onClose={() => setActiveLesson(null)}
          onGoToWrite={handleGoToWrite}
        />
      )}

      {activeLesson && activeLesson.kind !== 'kana' && (
        <LessonModal
          key={activeLesson.id}
          lesson={activeLesson}
          onClose={() => setActiveLesson(null)}
        />
      )}

      {/* Course Switcher & JSON Backup Modal */}
      <CourseModal
        isOpen={courseModalOpen}
        onClose={() => setCourseModalOpen(false)}
        onSelectTab={setActiveTab}
      />

      {/* 30-second Quick Communication Cheat Sheet */}
      <CheatSheetModal isOpen={cheatSheetOpen} onClose={closeCheatSheet} />

      {/* Companion Mascot Switcher Modal (Raiden / Hu Tao / Furina) */}
      <MascotPickerModal isOpen={mascotPickerOpen} onClose={closeMascotPicker} />

      {/* First-visit Nickname Onboarding Modal */}
      <NicknameModal />

      {/* Manual Edit Nickname Modal */}
      <NicknameModal
        isOpen={editNicknameOpen}
        allowEdit
        onClose={() => setEditNicknameOpen(false)}
      />

      {/* Contextual Spotlight Tour (shows once per tab, replayable with "?") */}
      <ContextualTour
        activeTab={activeTab}
        disabled={
          Boolean(activeLesson) ||
          courseModalOpen ||
          cheatSheetOpen ||
          mascotPickerOpen ||
          editNicknameOpen
        }
      />
    </div>
  );
}
