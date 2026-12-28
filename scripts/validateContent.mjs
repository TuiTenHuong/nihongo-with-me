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
import { parseImportedProgress } from '../src/utils/storage.js';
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
  if (/(_emotion\.|^genshin chibi\.)/i.test(f)) {
    addError(`Raw uncut mascot sheet should not stay in public/mascot/: ${f}`);
  }
}

// 8. Check JSON Export/Import backup round-trip preserves all key fields
const sampleState = {
  app: 'MochiGo',
  version: 1,
  progress: {
    displayMode: 'dual',
    activeCourseId: 'hiragana',
    activeMascotId: 'hutao',
    xp: 320,
    dailyXp: 50,
    dailyGoal: 50,
    streak: 7,
    lastStudyDate: '2026-12-28',
    nickname: 'Huong',
    onboardingNicknameSeen: true,
    seenTours: { learn: true, conversation: true, review: false, kana: false },
    micWarmupSeen: true,
    matchBestScore: 140,
    completedLessons: ['p1-l1', 'p1-l2'],
    unlockedParts: [1, 2, 3],
    claimedChests: ['chest-comm-zero-p1-g1'],
    masteredPhraseIds: ['p1l1-1'],
    wrongPhraseIds: ['p1l1-2'],
    srsRecords: { 'p1l1-2': { level: 1, wrongCount: 2, nextReviewAt: 123456 } },
    customMistakePhrases: { 'sp-test': { id: 'sp-test', romaji: 'Arigatou', ja: 'ありがとう', vi: 'Cảm ơn' } },
    soundEnabled: false
  }
};
const restored = parseImportedProgress(JSON.stringify(sampleState));
const mustMatchKeys = [
  'xp',
  'streak',
  'activeMascotId',
  'nickname',
  'matchBestScore',
  'soundEnabled'
];
for (const k of mustMatchKeys) {
  if (restored[k] !== sampleState.progress[k]) {
    addError(`Backup round-trip mismatch for "${k}": got ${restored[k]}, expected ${sampleState.progress[k]}`);
  }
}
if (!restored.completedLessons.includes('p1-l1') || !restored.wrongPhraseIds.includes('p1l1-2')) {
  addError('Backup round-trip lost completedLessons or wrongPhraseIds.');
}
if (!restored.srsRecords?.['p1l1-2'] || !restored.customMistakePhrases?.['sp-test']) {
  addError('Backup round-trip lost srsRecords or customMistakePhrases.');
}

// 9. Scan Romaji particle typos (ha/wa, he/e, wo/o) across lessons, conversations & cheat sheet
const checkRomajiParticle = (loc, romaji, ja) => {
  if (!romaji || !ja) return;
  if (/\bha\b/i.test(romaji) && /は/.test(ja)) {
    addError(`Romaji particle "ha" (should be "wa") at ${loc}: "${romaji}"`);
  }
  if (/\bhe\b/i.test(romaji) && /へ/.test(ja)) {
    addError(`Romaji particle "he" (should be "e") at ${loc}: "${romaji}"`);
  }
  if (/\b(konnichiha|konbanha|watashiha|koreha|soreha|areha|deha)\b/i.test(romaji)) {
    addError(`Attached Romaji particle typo at ${loc}: "${romaji}"`);
  }
};
for (const l of ALL_LESSONS) {
  for (const p of l.intro || []) checkRomajiParticle(`${l.id}/${p.id}`, p.romaji, p.ja);
  for (const ex of l.exercises || []) {
    if (ex.displayRef) checkRomajiParticle(`${ex.id}/ref`, ex.displayRef.romaji, ex.displayRef.ja);
    for (const t of ex.tokens || []) checkRomajiParticle(`${ex.id}/${t.id}`, t.romaji, t.ja);
    for (const o of ex.options || []) checkRomajiParticle(`${ex.id}/${o.id}`, o.romaji, o.ja);
  }
}
for (const c of CONVERSATIONS) {
  for (const ln of c.lines || []) {
    if (ln.speaker === 'partner') checkRomajiParticle(`${c.id}/${ln.id}`, ln.romaji, ln.ja);
    else for (const o of ln.options || []) checkRomajiParticle(`${c.id}/${ln.id}/${o.id}`, o.romaji, o.ja);
  }
}
for (const [tab, arr] of Object.entries(CHEAT_SHEET_DATA)) {
  for (const it of arr) {
    if (tab === 'politeness') {
      checkRomajiParticle(`cs/${it.id}/p`, it.polite.romaji, it.polite.ja);
      checkRomajiParticle(`cs/${it.id}/c`, it.casual.romaji, it.casual.ja);
    } else {
      checkRomajiParticle(`cs/${it.id}`, it.romaji, it.ja);
    }
  }
}

// 10. Sanity check Particle Chunker requirement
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
console.log(`   - Mascots: ${expectedMascotFiles.length} expression PNGs verified (no raw sheets)`);
console.log('   - Backup JSON round-trip & Romaji particle checks: PASSED');
console.log(`   - Particle chunker check: "${sampleChunks.join(' / ')}"`);
