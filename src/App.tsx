import { useEffect, useState } from 'react';
import { BookOpen, ClipboardCheck, Compass, HelpCircle, Layers } from 'lucide-react';
import { ALL_FILES, ALL_FLASHCARDS, ALL_QUIZ_QUESTIONS, SAMPLE_EXAMS } from './data';
import type { StudyProgress } from './types/study';
import { CourseMapView } from './components/CourseMapView';
import { NotebookView } from './components/NotebookView';
import { FlashcardsView } from './components/FlashcardsView';
import { QuizView } from './components/QuizView';
import { ExamSimulatorView } from './components/ExamSimulatorView';

type ActiveTab = 'map' | 'notebook' | 'flashcards' | 'quizzes' | 'exams';

const STORAGE_KEY = 'sci1020_fall2026_study_progress_v1';

const INITIAL_PROGRESS: StudyProgress = {
  masteredFiles: [],
  flashcardStatus: {},
  missedQuestionIds: [],
  answeredQuestionIds: [],
  completedExams: {},
};

function loadProgress(): StudyProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<StudyProgress>;
    return {
      masteredFiles: Array.isArray(parsed.masteredFiles) ? parsed.masteredFiles : [],
      flashcardStatus: parsed.flashcardStatus && typeof parsed.flashcardStatus === 'object' ? parsed.flashcardStatus : {},
      missedQuestionIds: Array.isArray(parsed.missedQuestionIds) ? parsed.missedQuestionIds : [],
      answeredQuestionIds: Array.isArray(parsed.answeredQuestionIds) ? parsed.answeredQuestionIds : [],
      completedExams: parsed.completedExams && typeof parsed.completedExams === 'object' ? parsed.completedExams : {},
    };
  } catch {
    return INITIAL_PROGRESS;
  }
}

export function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('map');
  const [selectedFileId, setSelectedFileId] = useState<string>('lec-2');
  const [quizTarget, setQuizTarget] = useState<string>('ALL_15');
  const [flashcardFileFilter, setFlashcardFileFilter] = useState<string>('ALL');
  const [progress, setProgress] = useState<StudyProgress>(() => loadProgress());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore private-mode quota issues
    }
  }, [progress]);

  const handleOpenFile = (fileId: string) => {
    setSelectedFileId(fileId);
    setActiveTab('notebook');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuizFile = (fileId: string) => {
    setQuizTarget(fileId);
    setActiveTab('quizzes');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFlashcardsFile = (fileId: string) => {
    setFlashcardFileFilter(fileId);
    setActiveTab('flashcards');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleMasteredFile = (fileId: string) => {
    setProgress((prev) => {
      const exists = prev.masteredFiles.includes(fileId);
      return {
        ...prev,
        masteredFiles: exists ? prev.masteredFiles.filter((id) => id !== fileId) : [...prev.masteredFiles, fileId],
      };
    });
  };

  const handleMarkFlashcard = (cardId: string, status: 'mastered' | 'review') => {
    setProgress((prev) => ({
      ...prev,
      flashcardStatus: {
        ...prev.flashcardStatus,
        [cardId]: status,
      },
    }));
  };

  const handleRecordQuizAnswer = (questionId: string, isCorrect: boolean) => {
    setProgress((prev) => {
      const answered = prev.answeredQuestionIds.includes(questionId)
        ? prev.answeredQuestionIds
        : [...prev.answeredQuestionIds, questionId];

      let missed = prev.missedQuestionIds;
      if (!isCorrect && !missed.includes(questionId)) {
        missed = [...missed, questionId];
      } else if (isCorrect && missed.includes(questionId)) {
        missed = missed.filter((id) => id !== questionId);
      }

      return {
        ...prev,
        answeredQuestionIds: answered,
        missedQuestionIds: missed,
      };
    });
  };

  const handleFinishExam = (examId: string, score: number, total: number, _missedIds: string[]) => {
    setProgress((prev) => ({
      ...prev,
      completedExams: {
        ...prev.completedExams,
        [examId]: {
          score,
          total,
          completedAt: new Date().toISOString(),
        },
      },
    }));
  };

  const handleResetProgress = () => {
    if (window.confirm('Reset your saved study progress in this browser?')) {
      setProgress(INITIAL_PROGRESS);
    }
  };

  const overallPercent = Math.round(
    ((progress.masteredFiles.length / ALL_FILES.length) * 0.5 +
      (Object.values(progress.flashcardStatus).filter((s) => s === 'mastered').length / ALL_FLASHCARDS.length) * 0.5) *
      100
  );

  return (
    <div className="app-desk">
      {/* Top Dark Ink Stationery Spine */}
      <div className="binder-topbar">
        <div className="brand-cluster">
          <span className="brand-stamp">SCI 1020</span>
          <div className="brand-titles">
            <span className="brand-name">Scientific Thinking — Fall 2026 Field Notebook</span>
            <span className="brand-sub">AUC Final Study Hub · 13 Drive Files · Quizzes · Flashcards · 3 Sample Finals</span>
          </div>
        </div>

        <div className="progress-meter-pill" aria-label="Personal readiness meter">
          <span>Readiness {overallPercent}%</span>
          <div className="mini-progress-track">
            <div className="mini-progress-fill" style={{ width: `${overallPercent}%` }} />
          </div>
        </div>
      </div>

      {/* Physical Divider Tabs */}
      <nav className="binder-tabs" aria-label="Notebook Sections">
        <button
          id="nav-tab-map"
          type="button"
          className={`binder-tab ${activeTab === 'map' ? 'active' : ''}`}
          onClick={() => setActiveTab('map')}
        >
          <Compass size={16} />
          <span>Course Map</span>
        </button>

        <button
          id="nav-tab-notebook"
          type="button"
          className={`binder-tab ${activeTab === 'notebook' ? 'active' : ''}`}
          onClick={() => setActiveTab('notebook')}
        >
          <BookOpen size={16} />
          <span>File Summaries</span>
          <span className="tab-count">{ALL_FILES.length}</span>
        </button>

        <button
          id="nav-tab-quizzes"
          type="button"
          className={`binder-tab ${activeTab === 'quizzes' ? 'active' : ''}`}
          onClick={() => setActiveTab('quizzes')}
        >
          <HelpCircle size={16} />
          <span>Interactive Quizzes</span>
          <span className="tab-count">{ALL_QUIZ_QUESTIONS.length}</span>
        </button>

        <button
          id="nav-tab-flashcards"
          type="button"
          className={`binder-tab ${activeTab === 'flashcards' ? 'active' : ''}`}
          onClick={() => setActiveTab('flashcards')}
        >
          <Layers size={16} />
          <span>Flashcards</span>
          <span className="tab-count">{ALL_FLASHCARDS.length}</span>
        </button>

        <button
          id="nav-tab-exams"
          type="button"
          className={`binder-tab ${activeTab === 'exams' ? 'active' : ''}`}
          onClick={() => setActiveTab('exams')}
        >
          <ClipboardCheck size={16} />
          <span>Sample Finals</span>
          <span className="tab-count">{SAMPLE_EXAMS.length}</span>
        </button>
      </nav>

      {/* Main Dot-Journal Notebook Page */}
      <main className="notebook-sheet">
        <div className="binder-holes" aria-hidden="true">
          {Array.from({ length: 7 }).map((_, idx) => (
            <span key={idx} className="binder-hole" />
          ))}
        </div>

        {activeTab === 'map' ? (
          <CourseMapView
            progress={progress}
            onOpenFile={handleOpenFile}
            onQuizFile={handleQuizFile}
            onStartAllQuiz={() => {
              setQuizTarget('ALL_15');
              setActiveTab('quizzes');
            }}
            onOpenExams={() => setActiveTab('exams')}
            onOpenFlashcards={() => {
              setFlashcardFileFilter('ALL');
              setActiveTab('flashcards');
            }}
            onResetProgress={handleResetProgress}
          />
        ) : null}

        {activeTab === 'notebook' ? (
          <NotebookView
            selectedFileId={selectedFileId}
            masteredFiles={progress.masteredFiles}
            onSelectFile={setSelectedFileId}
            onToggleMastered={handleToggleMasteredFile}
            onQuizFile={handleQuizFile}
            onFlashcardsFile={handleFlashcardsFile}
          />
        ) : null}

        {activeTab === 'quizzes' ? (
          <QuizView
            key={quizTarget}
            initialTarget={quizTarget}
            missedQuestionIds={progress.missedQuestionIds}
            onRecordAnswer={handleRecordQuizAnswer}
            onOpenFileNotes={handleOpenFile}
          />
        ) : null}

        {activeTab === 'flashcards' ? (
          <FlashcardsView
            key={flashcardFileFilter}
            initialFileFilter={flashcardFileFilter}
            flashcardStatus={progress.flashcardStatus}
            onMarkCard={handleMarkFlashcard}
          />
        ) : null}

        {activeTab === 'exams' ? (
          <ExamSimulatorView
            completedExams={progress.completedExams}
            onFinishExam={handleFinishExam}
            onOpenFileNotes={handleOpenFile}
          />
        ) : null}
      </main>
    </div>
  );
}

export default App;
