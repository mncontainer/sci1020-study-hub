import { ClipboardCheck, HelpCircle, Layers } from 'lucide-react';
import type { StudyProgress } from '../types/study';
import { QuizView } from './QuizView';
import { FlashcardsView } from './FlashcardsView';
import { SampleFinalsView } from './finals/SampleFinalsView';

export type PracticeMode = 'quiz' | 'flashcards' | 'exams';

interface PracticeViewProps {
  mode: PracticeMode;
  onModeChange: (mode: PracticeMode) => void;
  quizTarget: string;
  flashcardFilter: string;
  examToLaunch: string | null;
  progress: StudyProgress;
  onRecordAnswer: (questionId: string, isCorrect: boolean) => void;
  onMarkCard: (cardId: string, status: 'mastered' | 'review') => void;
  onFinishExam: (examId: string, score: number, total: number) => void;
  onOpenSource: (sourceId: string) => void;
}

export default function PracticeView({
  mode,
  onModeChange,
  quizTarget,
  flashcardFilter,
  examToLaunch,
  progress,
  onRecordAnswer,
  onMarkCard,
  onFinishExam,
  onOpenSource,
}: PracticeViewProps) {
  return (
    <div>
      <div className="segmented" role="tablist" aria-label="Practice tools" style={{ marginBottom: '20px' }}>
        <button type="button" role="tab" aria-selected={mode === 'exams'} className={mode === 'exams' ? 'active' : ''} onClick={() => onModeChange('exams')}>
          <ClipboardCheck size={15} style={{ verticalAlign: '-2px', marginRight: '6px' }} />
          Sample Finals A & B
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'flashcards'}
          className={mode === 'flashcards' ? 'active' : ''}
          onClick={() => onModeChange('flashcards')}
        >
          <Layers size={15} style={{ verticalAlign: '-2px', marginRight: '6px' }} />
          Flashcards
        </button>
        <button type="button" role="tab" aria-selected={mode === 'quiz'} className={mode === 'quiz' ? 'active' : ''} onClick={() => onModeChange('quiz')}>
          <HelpCircle size={15} style={{ verticalAlign: '-2px', marginRight: '6px' }} />
          Quick-Check Quiz
        </button>
      </div>

      {mode === 'exams' ? (
        <SampleFinalsView key={examToLaunch ?? 'lobby'} initialExamId={examToLaunch} onFinish={onFinishExam} />
      ) : null}

      {mode === 'flashcards' ? (
        <FlashcardsView
          key={flashcardFilter}
          initialFileFilter={flashcardFilter}
          flashcardStatus={progress.flashcardStatus}
          onMarkCard={onMarkCard}
        />
      ) : null}

      {mode === 'quiz' ? (
        <QuizView
          key={quizTarget}
          initialTarget={quizTarget}
          missedQuestionIds={progress.missedQuestionIds}
          onRecordAnswer={onRecordAnswer}
          onOpenFileNotes={onOpenSource}
        />
      ) : null}
    </div>
  );
}
