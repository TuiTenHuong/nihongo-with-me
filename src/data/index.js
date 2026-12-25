import COURSES_DATA from './coursesData.js';
import part1Data from './parts/part1.js';
import part2Data from './parts/part2.js';
import part3Data from './parts/part3.js';
import part4Data from './parts/part4.js';
import part5Data from './parts/part5.js';
import ALL_CONVERSATIONS from './conversations/index.js';
import KANA_DATA from './kanaData.js';
import {
  KANA_COURSES,
  HIRAGANA_COURSE,
  KATAKANA_COURSE,
  ALL_KANA_LESSONS,
  KANA_LESSONS_BY_ID
} from './kanaCourses.js';

export const COURSES = COURSES_DATA;
export const CONVERSATIONS = ALL_CONVERSATIONS;
export { KANA_DATA, KANA_COURSES, HIRAGANA_COURSE, KATAKANA_COURSE, ALL_KANA_LESSONS, KANA_LESSONS_BY_ID };

export const PARTS_CONTENT = [part1Data, part2Data, part3Data, part4Data, part5Data];

export const PARTS_BY_NUMBER = PARTS_CONTENT.reduce((acc, p) => {
  acc[p.partNumber] = p;
  return acc;
}, {});

export const ALL_LESSONS = PARTS_CONTENT.flatMap((p) => p.lessons);

export const LESSONS_BY_ID = {
  ...ALL_LESSONS.reduce((acc, lesson) => {
    acc[lesson.id] = lesson;
    return acc;
  }, {}),
  ...KANA_LESSONS_BY_ID
};

export const ALL_PHRASES = ALL_LESSONS.flatMap((lesson) =>
  lesson.intro.map((phrase) => ({
    ...phrase,
    lessonId: lesson.id,
    lessonTitle: lesson.title,
    partNumber: lesson.part
  }))
);

export const TOTAL_MAIN_LESSONS = ALL_LESSONS.length;

export function getCourseLessonIds(courseId) {
  if (courseId === 'hiragana') return HIRAGANA_COURSE.lessons.map((l) => l.id);
  if (courseId === 'katakana') return KATAKANA_COURSE.lessons.map((l) => l.id);
  return ALL_LESSONS.map((l) => l.id);
}

export function getCourseStats(courseId, completedLessons = []) {
  const ids = getCourseLessonIds(courseId);
  const completedSet = new Set(completedLessons);
  const completed = ids.filter((id) => completedSet.has(id)).length;
  const total = ids.length;
  const pct = total > 0 ? Math.min(100, Math.round((completed / total) * 100)) : 0;
  return { completed, total, pct };
}
