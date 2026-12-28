// Automated content integrity validator run before every production build
import fs from 'node:fs';
import path from 'node:path';
import {
  ALL_LESSONS,
  CONVERSATIONS,
  COURSES,
  HIRAGANA_COURSE,
  KANA_DATA,
  KATAKANA_COURSE,
  LESSONS_BY_ID,
  PARTS_CONTENT
} from '../src/data/index.js';
import { CONVERSATION_MISSIONS } from '../src/data/conversations/missions.js';
import { CHEAT_SHEET_DATA } from '../src/data/cheatSheetData.js';
import { TOUR_STEPS } from '../src/data/tourSteps.js';
import { SRS_LEVELS } from '../src/utils/srs.js';
import { chunkRomajiByParticles } from '../src/utils/particleChunker.js';

const errors = [];
const addError = (msg) => errors.push(msg);

const seenLessonIds = new Set();
const seenPhraseIds = new Set();
const seenExerciseIds = new Set();
const seenConvIds = new Set();
const seenCheatIds = new Set();

let totalIntroPhrases = 0;
let totalExercises = 0;
let totalJumpQuestions = 0;

// 1. Validate Communication Course Parts, Jump Quizzes & Lessons
for (const part of PARTS_CONTENT) {
  if (Array.isArray(part.jumpQuiz)) {
    for (const q of part.jumpQuiz) {
      totalJumpQuestions++;
      if (!q.prompt?.trim()) addError(`Part ${part.partNumber} jumpQuiz ${q.id} missing prompt.`);
      const optIds = new Set((q.options || []).map((o) => o.id));
      if (!optIds.has(q.correctId)) {
        addError(`Part ${part.partNumber} jumpQuiz ${q.id} has invalid correctId: ${q.correctId}`);
      }
    }
  }
  if (!part.lessons || part.lessons.length === 0) {
    addError(`Part ${part.partNumber} has no lessons.`);
    continue;
  }

  for (const lesson of part.lessons) {
    if (!lesson.id) addError(`Part ${part.partNumber} has a lesson missing id.`);
    if (seenLessonIds.has(lesson.id)) addError(`Duplicate lesson id: ${lesson.id}`);
    seenLessonIds.add(lesson.id);

    if (!lesson.title?.trim()) addError(`Lesson ${lesson.id} missing title.`);
    if (!Array.isArray(lesson.intro) || lesson.intro.length === 0) {
      addError(`Lesson ${lesson.id} has no intro phrases.`);
    } else {
      for (const p of lesson.intro) {
        totalIntroPhrases++;
        if (!p.id) addError(`Lesson ${lesson.id} intro phrase missing id.`);
        if (seenPhraseIds.has(p.id)) addError(`Duplicate phrase id: ${p.id}`);
        seenPhraseIds.add(p.id);
        if (!p.romaji?.trim()) addError(`Phrase ${p.id} missing romaji.`);
        if (!p.ja?.trim()) addError(`Phrase ${p.id} missing ja.`);
        if (!p.vi?.trim()) addError(`Phrase ${p.id} missing vi.`);
      }
    }

    if (!Array.isArray(lesson.exercises) || lesson.exercises.length === 0) {
      addError(`Lesson ${lesson.id} has no exercises.`);
    } else {
      for (const ex of lesson.exercises) {
        totalExercises++;
        if (!ex.id) addError(`Lesson ${lesson.id} exercise missing id.`);
        if (seenExerciseIds.has(ex.id)) addError(`Duplicate exercise id: ${ex.id}`);
        seenExerciseIds.add(ex.id);
        if (!ex.prompt?.trim()) addError(`Exercise ${ex.id} missing prompt.`);

        if (ex.type === 'builder') {
          if (!Array.isArray(ex.tokens) || ex.tokens.length === 0) {
            addError(`Builder ${ex.id} missing tokens.`);
          } else {
            const tokIds = new Set(ex.tokens.map((t) => t.id));
            if (tokIds.size !== ex.tokens.length) addError(`Builder ${ex.id} has duplicate token ids.`);
            for (const t of ex.tokens) {
              if (!t.romaji?.trim() || !t.ja?.trim()) {
                addError(`Builder ${ex.id} token ${t.id} missing romaji or ja.`);
              }
            }
            if (!Array.isArray(ex.correctOrder) || ex.correctOrder.length === 0) {
              addError(`Builder ${ex.id} missing correctOrder.`);
            } else {
              for (const oid of ex.correctOrder) {
                if (!tokIds.has(oid)) {
                  addError(`Builder ${ex.id} correctOrder references unknown token id: ${oid}`);
                }
              }
            }
          }
        } else if (ex.type === 'listening' || ex.type === 'situation') {
          if (!Array.isArray(ex.options) || ex.options.length < 2) {
            addError(`Exercise ${ex.id} has fewer than 2 options.`);
          } else {
            const optIds = new Set(ex.options.map((o) => o.id));
            if (optIds.size !== ex.options.length) addError(`Exercise ${ex.id} has duplicate option ids.`);
            if (!optIds.has(ex.correctId)) {
              addError(`Exercise ${ex.id} correctId "${ex.correctId}" not found in options.`);
            }
            for (const o of ex.options) {
              if (ex.type === 'listening' && !o.label?.trim()) {
                addError(`Listening ${ex.id} option ${o.id} missing label.`);
              }
              if (ex.type === 'situation' && (!o.romaji?.trim() || !o.ja?.trim())) {
                addError(`Situation ${ex.id} option ${o.id} missing romaji or ja.`);
              }
            }
          }
        } else {
          addError(`Exercise ${ex.id} has unknown type: ${ex.type}`);
        }
      }
    }
  }
}

// 2. Validate Courses lessonId references
for (const course of COURSES) {
  for (const part of course.parts || []) {
    for (const lid of part.lessonIds || []) {
      if (!LESSONS_BY_ID[lid]) {
        addError(`Course ${course.id} part ${part.number} references missing lesson: ${lid}`);
      }
    }
  }
}

// 3. Validate 18 Roleplay Conversations & their 3 Missions
for (const conv of CONVERSATIONS) {
  if (!conv.id) addError('Conversation missing id.');
  if (seenConvIds.has(conv.id)) addError(`Duplicate conversation id: ${conv.id}`);
  seenConvIds.add(conv.id);

  if (!conv.title?.trim() || !conv.partnerName?.trim()) {
    addError(`Conversation ${conv.id} missing title or partnerName.`);
  }
  const seenLineIds = new Set();
  let userTurnCount = 0;

  for (const line of conv.lines || []) {
    if (seenLineIds.has(line.id)) addError(`Conversation ${conv.id} duplicate line id: ${line.id}`);
    seenLineIds.add(line.id);

    if (line.speaker === 'partner') {
      if (!line.romaji?.trim() || !line.ja?.trim() || !line.vi?.trim()) {
        addError(`Conversation ${conv.id} partner line ${line.id} missing romaji/ja/vi.`);
      }
    } else if (line.speaker === 'user') {
      userTurnCount++;
      if (!Array.isArray(line.options) || line.options.length < 2) {
        addError(`Conversation ${conv.id} user turn ${line.id} has fewer than 2 options.`);
      }
      for (const opt of line.options || []) {
        if (!opt.romaji?.trim() || !opt.ja?.trim() || !opt.vi?.trim()) {
          addError(`Conversation ${conv.id} option ${line.id}/${opt.id} missing romaji/ja/vi.`);
        }
      }
    } else {
      addError(`Conversation ${conv.id} line ${line.id} has invalid speaker: ${line.speaker}`);
    }
  }

  const missions = CONVERSATION_MISSIONS[conv.id];
  if (!Array.isArray(missions) || missions.length !== 3) {
    addError(`Conversation ${conv.id} must have exactly 3 missions in missions.js.`);
  } else {
    for (const m of missions) {
      if (!m.label?.trim()) addError(`Mission ${conv.id}/${m.id} missing label.`);
      if (typeof m.targetTurnIndex !== 'number' || m.targetTurnIndex < 0 || m.targetTurnIndex >= userTurnCount) {
        addError(`Mission ${conv.id}/${m.id} targetTurnIndex=${m.targetTurnIndex} out of range (0..${userTurnCount - 1}).`);
      }
    }
  }
}

// 4. Validate Kana Data & Courses
const hCount = (KANA_DATA.hiragana || []).flatMap((r) => r.chars).length;
const kCount = (KANA_DATA.katakana || []).flatMap((r) => r.chars).length;
if (hCount !== 46) addError(`Expected 46 Hiragana chars, found ${hCount}.`);
if (kCount !== 46) addError(`Expected 46 Katakana chars, found ${kCount}.`);

for (const script of ['hiragana', 'katakana']) {
  const seenChar = new Set();
  for (const row of KANA_DATA[script] || []) {
    for (const c of row.chars || []) {
      if (seenChar.has(c.char)) addError(`Duplicate ${script} char: ${c.char}`);
      seenChar.add(c.char);
      if (!c.romaji?.trim() || !c.tip?.trim()) {
        addError(`Kana ${script} char ${c.char} missing romaji or tip.`);
      }
    }
  }
}

let totalKanaExercises = 0;
for (const kc of [HIRAGANA_COURSE, KATAKANA_COURSE]) {
  for (const lesson of kc.lessons || []) {
    if (seenLessonIds.has(lesson.id)) addError(`Duplicate kana lesson id: ${lesson.id}`);
    seenLessonIds.add(lesson.id);
    for (const ex of lesson.exercises || []) {
      totalKanaExercises++;
      const optIds = new Set((ex.options || []).map((o) => o.id));
      if (!optIds.has(ex.correctId)) {
        addError(`Kana exercise ${ex.id} has invalid correctId: ${ex.correctId}`);
      }
    }
  }
}

// 5. Validate Quick Cheat Sheet Data
let cheatCount = 0;
for (const [tab, items] of Object.entries(CHEAT_SHEET_DATA)) {
  if (!Array.isArray(items) || items.length === 0) {
    addError(`CheatSheet tab "${tab}" is empty.`);
    continue;
  }
  for (const item of items) {
    cheatCount++;
    if (!item.id) addError(`CheatSheet "${tab}" item missing id.`);
    if (seenCheatIds.has(item.id)) addError(`Duplicate CheatSheet id: ${item.id}`);
    seenCheatIds.add(item.id);
    if (tab === 'politeness') {
      if (!item.polite?.romaji || !item.polite?.ja || !item.polite?.vi) {
        addError(`CheatSheet pair ${item.id} missing polite fields.`);
      }
      if (!item.casual?.romaji || !item.casual?.ja || !item.casual?.vi) {
        addError(`CheatSheet pair ${item.id} missing casual fields.`);
      }
    } else if (!item.romaji?.trim() || !item.ja?.trim() || !item.vi?.trim()) {
      addError(`CheatSheet ${tab}/${item.id} missing romaji/ja/vi.`);
    }
  }
}

// 6. Validate 5-level SRS & Contextual Tour copy (< 120 chars per step)
if (!Array.isArray(SRS_LEVELS) || SRS_LEVELS.length !== 5) {
  addError(`Expected exactly 5 SRS levels, found ${SRS_LEVELS?.length || 0}.`);
}
let totalTourSteps = 0;
for (const [tab, steps] of Object.entries(TOUR_STEPS)) {
  if (!Array.isArray(steps) || steps.length < 2 || steps.length > 3) {
    addError(`Tour tab "${tab}" should have 2-3 steps, found ${steps?.length || 0}.`);
  }
  for (const s of steps || []) {
    totalTourSteps++;
    if (!s.title?.trim() || !s.body?.trim()) {
      addError(`Tour step ${tab}/${s.id} missing title or body.`);
    }
    if (s.body.length > 120) {
      addError(`Tour step ${tab}/${s.id} body exceeds 120 chars (${s.body.length}): "${s.body}"`);
    }
  }
}

// 7. Verify Mascot config, all 12 transparent expression PNGs, and no leftover raw emotion sheets
const mascotConfigPath = path.resolve(process.cwd(), 'src/data/mascots.ts');
if (!fs.existsSync(mascotConfigPath)) {
  addError('Missing src/data/mascots.ts configuration file.');
}
const expectedMascotFiles = [
  'raiden.png',
  'raiden-happy.png',
  'raiden-encourage.png',
  'raiden-celebrate.png',
  'hutao.png',
  'hutao-happy.png',
  'hutao-encourage.png',
  'hutao-celebrate.png',
  'furina.png',
  'furina-happy.png',
  'furina-encourage.png',
  'furina-celebrate.png'
];
for (const fname of expectedMascotFiles) {
  const fpath = path.resolve(process.cwd(), 'public/mascot', fname);
  if (!fs.existsSync(fpath)) {
    addError(`Missing generated mascot image: public/mascot/${fname}`);
  } else {
    const stat = fs.statSync(fpath);
    if (stat.size < 10240) {
      addError(`Mascot image public/mascot/${fname} is unexpectedly small (${stat.size} bytes).`);
    }
  }
}
const mascotDirFiles = fs.readdirSync(path.resolve(process.cwd(), 'public/mascot'));
for (const f of mascotDirFiles) {
  if (/_emotion\.(png|jpg|jpeg|webp)$/i.test(f)) {
    addError(`Raw emotion sheet should be removed from public/mascot/: ${f}`);
  }
}

// 8. Sanity check Particle Chunker requirement
const sampleChunks = chunkRomajiByParticles('Watashi wa mainichi nihongo o benkyou shimasu');
const expectedChunks = 'Watashi wa / mainichi / nihongo o / benkyou shimasu';
if (sampleChunks.join(' / ') !== expectedChunks) {
  addError(`Particle chunker mismatch: got "${sampleChunks.join(' / ')}", expected "${expectedChunks}"`);
}

if (errors.length > 0) {
  console.error(`\n❌ Content validation failed with ${errors.length} error(s):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log('✅ MochiGo content validation passed!');
console.log(`   - Main lessons: ${ALL_LESSONS.length} (${totalIntroPhrases} phrases, ${totalExercises} exercises, ${totalJumpQuestions} jump quizzes)`);
console.log(`   - Conversations: ${CONVERSATIONS.length} (all with 3 mapped missions)`);
console.log(`   - Kana: ${hCount} Hiragana + ${kCount} Katakana (${totalKanaExercises} kana exercises)`);
console.log(`   - Cheat sheet entries: ${cheatCount} across 4 tabs`);
console.log(`   - SRS levels: ${SRS_LEVELS.length} | Contextual tour steps: ${totalTourSteps} (all <= 120 chars)`);
console.log(`   - Mascots: ${expectedMascotFiles.length} expression PNGs verified (no raw *_emotion sheets)`);
console.log(`   - Particle chunker check: "${sampleChunks.join(' / ')}"`);
