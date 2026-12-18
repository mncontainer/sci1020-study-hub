import { LECTURES_UNIT_1 } from './lecturesUnit1';
import { LECTURES_UNIT_2 } from './lecturesUnit2';
import { LECTURES_UNIT_3 } from './lecturesUnit3';
import { ALL_FLASHCARDS as LECTURE_FLASHCARDS } from './flashcards';
import { QUIZZES_UNIT_1 } from './quizzesUnit1';
import { QUIZZES_UNIT_2 } from './quizzesUnit2';
import { QUIZZES_UNIT_3 } from './quizzesUnit3';
import { SAMPLE_EXAMS as LECTURE_SAMPLE_EXAMS } from './sampleExams';
import { CORE_FINAL, FLASHCARDS_CORE, QUIZZES_CORE } from './quizzesCore';
import { CORE_SOURCES } from './examCore';
import type { CourseFile, Flashcard, QuizQuestion, SampleExam } from '../types/study';

/** Lecture slide decks (Tier 2 — backup reference). */
export const ALL_FILES: CourseFile[] = [
  ...LECTURES_UNIT_1,
  ...LECTURES_UNIT_2,
  ...LECTURES_UNIT_3,
].sort((a, b) => a.order - b.order);

export const FILE_BY_ID: Record<string, CourseFile> = Object.fromEntries(
  ALL_FILES.map((file) => [file.id, file])
);

/** Unified label lookup for any source id (Tier 1 core sources take priority). */
export interface SourceLabel {
  id: string;
  code: string;
  shortTitle: string;
  core: boolean;
}

export const SOURCE_BY_ID: Record<string, SourceLabel> = {
  ...Object.fromEntries(ALL_FILES.map((f) => [f.id, { id: f.id, code: f.code, shortTitle: f.shortTitle, core: false }])),
  ...Object.fromEntries(CORE_SOURCES.map((s) => [s.id, { id: s.id, code: s.code, shortTitle: s.shortTitle, core: true }])),
};

/** Tier 1 sources that have their own question bank, in priority order. */
export const CORE_QUIZ_SOURCES = CORE_SOURCES.filter((s) => s.id !== 'exam-email');

export const LECTURE_ONLY_FILES = ALL_FILES.filter((f) => f.id !== 'stats-quiz');

export const ALL_QUIZ_QUESTIONS: QuizQuestion[] = [
  ...QUIZZES_CORE,
  ...QUIZZES_UNIT_1,
  ...QUIZZES_UNIT_2,
  ...QUIZZES_UNIT_3,
];

export const CORE_QUIZ_QUESTIONS: QuizQuestion[] = [
  ...QUIZZES_CORE,
  ...QUIZZES_UNIT_3.filter((q) => q.fileId === 'stats-quiz'),
];

export const ALL_FLASHCARDS: Flashcard[] = [...FLASHCARDS_CORE, ...LECTURE_FLASHCARDS];

export const SAMPLE_EXAMS: SampleExam[] = [CORE_FINAL, ...LECTURE_SAMPLE_EXAMS];
