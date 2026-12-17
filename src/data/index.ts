import { LECTURES_UNIT_1 } from './lecturesUnit1';
import { LECTURES_UNIT_2 } from './lecturesUnit2';
import { LECTURES_UNIT_3 } from './lecturesUnit3';
import { ALL_FLASHCARDS } from './flashcards';
import { QUIZZES_UNIT_1 } from './quizzesUnit1';
import { QUIZZES_UNIT_2 } from './quizzesUnit2';
import { QUIZZES_UNIT_3 } from './quizzesUnit3';
import { SAMPLE_EXAMS } from './sampleExams';
import type { CourseFile, QuizQuestion } from '../types/study';

export const ALL_FILES: CourseFile[] = [
  ...LECTURES_UNIT_1,
  ...LECTURES_UNIT_2,
  ...LECTURES_UNIT_3,
].sort((a, b) => a.order - b.order);

export const FILE_BY_ID: Record<string, CourseFile> = Object.fromEntries(
  ALL_FILES.map((file) => [file.id, file])
);

export const ALL_QUIZ_QUESTIONS: QuizQuestion[] = [
  ...QUIZZES_UNIT_1,
  ...QUIZZES_UNIT_2,
  ...QUIZZES_UNIT_3,
];

export { ALL_FLASHCARDS, SAMPLE_EXAMS };
