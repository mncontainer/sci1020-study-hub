export type UnitId = 'foundations' | 'methodology' | 'quantitative' | 'capstone';

export type DiagramKind =
  | 'arg-map-independent'
  | 'arg-map-linked'
  | 'arg-map-mixed'
  | 'dartboard-validity'
  | 'skewness-curves'
  | 'error-bars-overlap'
  | 'histogram-vs-bar'
  | 'seed-histogram-options'
  | 'misleading-truncated-axis'
  | 'population-pyramids';

export interface ConceptCard {
  term: string;
  definition: string;
  example?: string;
  tag?: string;
}

export interface ComparisonTable {
  title: string;
  headers: string[];
  rows: string[][];
  footnote?: string;
}

export interface CaseStudyNote {
  name: string;
  yearOrContext: string;
  whatHappened: string;
  scientificLesson: string;
}

export interface CourseFile {
  id: string;
  order: number;
  code: string;
  shortTitle: string;
  driveFileName: string;
  slideCount: number;
  unit: UnitId;
  unitLabel: string;
  accentColor: 'cobalt' | 'teal' | 'amber' | 'vermilion';
  tldr: string;
  bigTakeaways: string[];
  concepts: ConceptCard[];
  comparisons: ComparisonTable[];
  caseStudies: CaseStudyNote[];
  examTraps: string[];
  diagram?: {
    kind: DiagramKind;
    caption: string;
  };
}

export interface Flashcard {
  id: string;
  fileId: string;
  unit: UnitId;
  front: string;
  back: string;
  hint?: string;
}

export interface QuizQuestion {
  id: string;
  fileId: string;
  unit: UnitId;
  pillar?: 'validity-methods' | 'case-studies' | 'central-tendency-stats' | 'document-study' | 'logic-foundations';
  stimulusTitle?: string;
  stimulusText?: string;
  stimulusTable?: {
    headers: string[];
    rows: string[][];
  };
  diagram?: DiagramKind;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  professorNote?: string;
}

export interface SampleExam {
  id: string;
  title: string;
  subtitle: string;
  recommendedMinutes: number;
  focusBadge: string;
  description: string;
  questions: QuizQuestion[];
}

export interface StudyProgress {
  masteredFiles: string[];
  flashcardStatus: Record<string, 'mastered' | 'review'>;
  missedQuestionIds: string[];
  answeredQuestionIds: string[];
  completedExams: Record<
    string,
    {
      score: number;
      total: number;
      completedAt: string;
    }
  >;
  /** Ids of "How Not to Lose Points" rules the student has ticked as memorized. */
  coreChecklist: string[];
  /** Tier 1 sections marked as reviewed (validity, methods, cases, stats). */
  coreReviewed: string[];
}
