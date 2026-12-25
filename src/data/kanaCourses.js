import KANA_DATA from './kanaData.js';

// Clean phonetic grouping of all 46 characters into 13 lessons of 3–5 chars/lesson (no 1-char leftover!)
// Sizes: [3, 3, 4] (Part 1 = 10) + [3, 3, 4] (Part 2 = 10) + [3, 3, 4] (Part 3 = 10) + [5, 3, 5, 3] (Part 4 = 16) = 46!
const LESSON_SIZES = [
  { size: 3, part: 1 },
  { size: 3, part: 1 },
  { size: 4, part: 1 },
  { size: 3, part: 2 },
  { size: 3, part: 2 },
  { size: 4, part: 2 },
  { size: 3, part: 3 },
  { size: 3, part: 3 },
  { size: 4, part: 3 },
  { size: 5, part: 4 },
  { size: 3, part: 4 },
  { size: 5, part: 4 },
  { size: 3, part: 4 }
];

function groupKana46(flatChars) {
  const groups = [];
  let offset = 0;
  for (const spec of LESSON_SIZES) {
    const slice = flatChars.slice(offset, offset + spec.size);
    if (slice.length > 0) {
      groups.push({ chars: slice, part: spec.part });
    }
    offset += spec.size;
  }
  return groups;
}

function pickDistractors(pool, excludeSet, count = 3) {
  const candidates = pool.filter((item) => !excludeSet.has(item.char));
  return candidates.slice(0, count);
}

function buildExercisesForGroup(groupChars, fullPool, script, lessonId) {
  const exercises = [];

  // 1) Char -> Romaji for every char in the group (3-5 questions)
  groupChars.forEach((item, idx) => {
    const distractors = pickDistractors(
      fullPool.slice((idx * 5 + 3) % fullPool.length).concat(fullPool),
      new Set([item.char]),
      3
    );
    const options = [item, ...distractors]
      .sort((a, b) => a.romaji.localeCompare(b.romaji))
      .map((o) => ({
        id: o.char,
        label: o.romaji
      }));

    exercises.push({
      id: `${lessonId}-c2r-${idx}`,
      type: 'char-to-romaji',
      prompt: 'Chữ này đọc là gì?',
      targetChar: item,
      options,
      correctId: item.char,
      explanation: `${item.char} đọc là "${item.romaji}". Mẹo nhớ: ${item.tip}`
    });
  });

  // 2) Audio -> Char for 2-3 chars
  groupChars.slice(0, Math.min(3, groupChars.length)).forEach((item, idx) => {
    const distractors = pickDistractors(
      fullPool.slice(((idx + 2) * 4) % fullPool.length).concat(fullPool),
      new Set([item.char]),
      3
    );
    const options = [item, ...distractors]
      .sort((a, b) => a.char.localeCompare(b.char))
      .map((o) => ({
        id: o.char,
        label: o.char
      }));

    exercises.push({
      id: `${lessonId}-a2c-${idx}`,
      type: 'audio-to-char',
      prompt: 'Nghe phát âm và chọn đúng mặt chữ:',
      audioText: item.char,
      targetChar: item,
      options,
      correctId: item.char,
      explanation: `Âm vừa phát là "${item.romaji}" → chữ ${item.char}. (${item.tip})`
    });
  });

  // 3) Everyday word application for 2 chars in the group
  groupChars.slice(0, 2).forEach((wordTarget, wIdx) => {
    const wordJa = script === 'katakana' ? wordTarget.loanwordJa : wordTarget.exampleJa;
    const wordRomaji = script === 'katakana' ? wordTarget.loanwordRomaji : wordTarget.exampleRomaji;
    const wordVi = script === 'katakana' ? wordTarget.loanwordVi : wordTarget.exampleVi;
    const wordSub =
      script === 'katakana' && wordTarget.englishOrigin
        ? `${wordVi} (${wordTarget.englishOrigin})`
        : wordVi;

    if (wordJa && wordVi) {
      const altWords = fullPool
        .slice(((wIdx + 1) * 7) % fullPool.length)
        .concat(fullPool)
        .filter((p) => {
          const w = script === 'katakana' ? p.loanwordJa : p.exampleJa;
          return w && w !== wordJa;
        })
        .slice(0, 3)
        .map((p) => ({
          id: script === 'katakana' ? p.loanwordJa : p.exampleJa,
          label:
            script === 'katakana' && p.englishOrigin
              ? `${p.loanwordVi} (${p.englishOrigin})`
              : p.exampleVi
        }));

      const options = [{ id: wordJa, label: wordSub }, ...altWords].sort((a, b) =>
        a.label.localeCompare(b.label)
      );

      exercises.push({
        id: `${lessonId}-word-${wIdx}`,
        type: 'word-apply',
        prompt:
          script === 'katakana'
            ? 'Đọc từ giao tiếp / từ mượn quen thuộc này:'
            : 'Nhận diện từ giao tiếp chứa chữ vừa học:',
        wordJa,
        wordRomaji,
        targetChar: wordTarget,
        options,
        correctId: wordJa,
        explanation: `${wordJa} (${wordRomaji}) có nghĩa là "${wordSub}".`
      });
    }
  });

  return exercises;
}

function buildKanaCourse(script) {
  const rows = KANA_DATA[script] || [];
  const flatChars = rows.flatMap((r) => r.chars);
  const groups = groupKana46(flatChars);

  const lessons = groups.map((grp, index) => {
    const groupChars = grp.chars;
    const label = groupChars.map((c) => c.char).join('・');
    const romajiLabel = groupChars.map((c) => c.romaji).join(', ');
    const id = `${script}-l${index + 1}`;

    return {
      id,
      courseId: script,
      kind: 'kana',
      script,
      part: grp.part,
      order: index + 1,
      title: `Nhóm chữ ${label}`,
      shortLabel: label,
      romajiSummary: romajiLabel,
      leadChar: groupChars[0].char,
      chars: groupChars,
      xp: 15,
      exercises: buildExercisesForGroup(groupChars, flatChars, script, id)
    };
  });

  const partMeta =
    script === 'hiragana'
      ? [
          { number: 1, title: 'Hàng あ (A) & か (Ka) — 10 chữ', subtitle: 'Những nguyên âm & nét chữ mềm nền tảng nhất' },
          { number: 2, title: 'Hàng さ (Sa) & た (Ta) — 10 chữ', subtitle: 'Gặp liên tục trong câu xin lỗi, ăn uống, bạn bè' },
          { number: 3, title: 'Hàng な (Na) & は (Ha) — 10 chữ', subtitle: 'Nhận diện từ vựng tên tuổi, Nhật Bản, chào hỏi' },
          { number: 4, title: 'Hàng ま (Ma), や (Ya), ら (Ra), わ/ん — 16 chữ', subtitle: 'Hoàn tất trọn bộ 46 chữ Hiragana cơ bản!' }
        ]
      : [
          { number: 1, title: 'Hàng ア (A) & カ (Ka) — 10 chữ', subtitle: 'Đọc ngay Kem, Cà phê, Bánh ngọt, Thẻ thanh toán' },
          { number: 2, title: 'Hàng サ (Sa) & タ (Ta) — 10 chữ', subtitle: 'Từ mượn Taxi, Toilet, Vé tàu, Điện thoại' },
          { number: 3, title: 'Hàng ナ (Na) & ハ (Ha) — 10 chữ', subtitle: 'Đọc mượt Internet, Hotel, Sổ tay, Hamburger' },
          { number: 4, title: 'Hàng マ (Ma), ヤ (Ya), ラ (Ra), ワ/ン — 16 chữ', subtitle: 'Menu, Ramen, Wi-Fi, Konbini & trọn bộ 46 chữ!' }
        ];

  const parts = partMeta.map((meta) => ({
    ...meta,
    unlockedByDefault: true,
    lessonIds: lessons.filter((l) => l.part === meta.number).map((l) => l.id)
  }));

  return { parts, lessons, flatChars };
}

export const HIRAGANA_COURSE = buildKanaCourse('hiragana');
export const KATAKANA_COURSE = buildKanaCourse('katakana');

export const KANA_COURSES = {
  hiragana: HIRAGANA_COURSE,
  katakana: KATAKANA_COURSE
};

export const ALL_KANA_LESSONS = [
  ...HIRAGANA_COURSE.lessons,
  ...KATAKANA_COURSE.lessons
];

export const KANA_LESSONS_BY_ID = ALL_KANA_LESSONS.reduce((acc, lesson) => {
  acc[lesson.id] = lesson;
  return acc;
}, {});
