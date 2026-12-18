import { Component, Suspense, lazy, useEffect, useState } from 'react';
import type { ComponentType, ReactNode } from 'react';
import { BookOpen, Calculator, Car, ClipboardList, Compass, Dumbbell, FlaskConical, ShieldCheck } from 'lucide-react';
import type { StudyProgress } from './types/study';
import { CORE_SOURCE_BY_ID, POINT_SAVERS } from './data/examCore';
import type { CoreTab } from './data/examCore';
import { ExamPlanView } from './components/core/ExamPlanView';
import type { PracticeMode } from './components/PracticeView';
import { QuestionGuidesView } from './components/core/QuestionGuidesView';
import type { QId } from './data/questionGuides';

import { ValidityLabView } from './components/core/ValidityLabView';
import { MethodsView } from './components/core/MethodsView';
import { CaseStudiesView } from './components/core/CaseStudiesView';
import { StatsView } from './components/core/StatsView';

/**
 * Lazy import with one retry. If a chunk still fails (e.g. a stale cached
 * index.html after a redeploy), reload the page once to pick up fresh hashes.
 */
function lazyWithRetry<T extends ComponentType<any>>(factory: () => Promise<{ default: T }>) {
  return lazy(async () => {
    try {
      const mod = await factory();
      sessionStorage.removeItem('sci1020_chunk_reload');
      return mod;
    } catch {
      await new Promise((r) => setTimeout(r, 400));
      try {
        return await factory();
      } catch (err) {
        const key = 'sci1020_chunk_reload';
        if (!sessionStorage.getItem(key)) {
          sessionStorage.setItem(key, '1');
          window.location.reload();
        }
        throw err;
      }
    }
  });
}

// The big practice banks and lecture notes load on demand so first paint stays fast on iPad / mobile.
const PracticeView = lazyWithRetry(() => import('./components/PracticeView'));
const NotebookView = lazyWithRetry(() => import('./components/NotebookView').then((m) => ({ default: m.NotebookView })));

class SectionErrorBoundary extends Component<{ children: ReactNode; resetKey: string }, { failed: boolean; key: string }> {
  state = { failed: false, key: this.props.resetKey };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  static getDerivedStateFromProps(props: { resetKey: string }, state: { failed: boolean; key: string }) {
    return props.resetKey !== state.key ? { failed: false, key: props.resetKey } : null;
  }

  render() {
    if (this.state.failed) {
      return (
        <div className="loading-sheet">
          <p style={{ marginBottom: '12px' }}>This section didn’t load (network hiccup).</p>
          <button type="button" className="btn btn-primary" onClick={() => window.location.reload()}>
            Reload page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

type ActiveTab = CoreTab | 'guides' | 'practice' | 'lectures';

const STORAGE_KEY = 'sci1020_fall2026_study_progress_v1';
const FINAL_IDS = ['final-a', 'final-b'] as const;
type FinalId = (typeof FINAL_IDS)[number];
const REVIEWABLE: CoreTab[] = ['validity', 'methods', 'cases', 'stats'];

const INITIAL_PROGRESS: StudyProgress = {
  masteredFiles: [],
  flashcardStatus: {},
  missedQuestionIds: [],
  answeredQuestionIds: [],
  completedExams: {},
  coreChecklist: [],
  coreReviewed: [],
};

const asArray = (v: unknown): string[] => (Array.isArray(v) ? (v as string[]) : []);

function loadProgress(): StudyProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<StudyProgress>;
    return {
      masteredFiles: asArray(parsed.masteredFiles),
      flashcardStatus: parsed.flashcardStatus && typeof parsed.flashcardStatus === 'object' ? parsed.flashcardStatus : {},
      missedQuestionIds: asArray(parsed.missedQuestionIds),
      answeredQuestionIds: asArray(parsed.answeredQuestionIds),
      completedExams: parsed.completedExams && typeof parsed.completedExams === 'object' ? parsed.completedExams : {},
      coreChecklist: asArray(parsed.coreChecklist),
      coreReviewed: asArray(parsed.coreReviewed),
    };
  } catch {
    return INITIAL_PROGRESS;
  }
}

const TABS: { id: ActiveTab; label: string; icon: typeof BookOpen }[] = [
  { id: 'plan', label: 'Exam Plan', icon: ClipboardList },
  { id: 'guides', label: 'Q1–Q4 Guides', icon: Compass },
  { id: 'validity', label: 'Validity Lab', icon: ShieldCheck },
  { id: 'methods', label: 'Methods', icon: FlaskConical },
  { id: 'cases', label: 'Parking Case', icon: Car },
  { id: 'stats', label: 'Stats', icon: Calculator },
  { id: 'practice', label: 'Practice', icon: Dumbbell },
  { id: 'lectures', label: 'Lecture Backup', icon: BookOpen },
];

export function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('plan');
  const [selectedFileId, setSelectedFileId] = useState<string>('wk-8');
  const [practiceMode, setPracticeMode] = useState<PracticeMode>('exams');
  const [quizTarget, setQuizTarget] = useState<string>('CORE_ALL');
  const [flashcardFilter, setFlashcardFilter] = useState<string>('ALL');
  const [guideQ, setGuideQ] = useState<QId>('Q1');
  const [examToLaunch, setExamToLaunch] = useState<string | null>(null);
  const [progress, setProgress] = useState<StudyProgress>(() => loadProgress());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore private-mode quota issues
    }
  }, [progress]);

  const go = (tab: ActiveTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openLecture = (fileId: string) => {
    setSelectedFileId(fileId);
    go('lectures');
  };

  /** Route any source id: Tier 1 sources open their section, lecture ids open the backup notebook. */
  const openSource = (sourceId: string) => {
    const core = CORE_SOURCE_BY_ID[sourceId];
    if (core) go(core.tab);
    else openLecture(sourceId);
  };

  const drill = (scope: string) => {
    setQuizTarget(scope);
    setPracticeMode('quiz');
    go('practice');
  };

  const startFinal = (examId: FinalId) => {
    setExamToLaunch(examId);
    setPracticeMode('exams');
    go('practice');
  };

  const openGuide = (q: QId) => {
    setGuideQ(q);
    go('guides');
  };

  const openFlashcards = (filter: string) => {
    setFlashcardFilter(filter);
    setExamToLaunch(null);
    setPracticeMode('flashcards');
    go('practice');
  };

  const toggleIn = (key: 'coreChecklist' | 'coreReviewed' | 'masteredFiles', id: string) =>
    setProgress((prev) => {
      const list = prev[key];
      return { ...prev, [key]: list.includes(id) ? list.filter((x) => x !== id) : [...list, id] };
    });

  const markReviewed = (tab: CoreTab) => toggleIn('coreReviewed', tab);

  const handleMarkFlashcard = (cardId: string, status: 'mastered' | 'review') => {
    setProgress((prev) => ({ ...prev, flashcardStatus: { ...prev.flashcardStatus, [cardId]: status } }));
  };

  const handleRecordQuizAnswer = (questionId: string, isCorrect: boolean) => {
    setProgress((prev) => {
      const answered = prev.answeredQuestionIds.includes(questionId)
        ? prev.answeredQuestionIds
        : [...prev.answeredQuestionIds, questionId];
      let missed = prev.missedQuestionIds;
      if (!isCorrect && !missed.includes(questionId)) missed = [...missed, questionId];
      else if (isCorrect && missed.includes(questionId)) missed = missed.filter((id) => id !== questionId);
      return { ...prev, answeredQuestionIds: answered, missedQuestionIds: missed };
    });
  };

  const handleFinishExam = (examId: string, score: number, total: number) => {
    setProgress((prev) => ({
      ...prev,
      completedExams: { ...prev.completedExams, [examId]: { score, total, completedAt: new Date().toISOString() } },
    }));
  };

  const handleResetProgress = () => {
    if (window.confirm('Reset your saved study progress in this browser?')) {
      setProgress(INITIAL_PROGRESS);
    }
  };

  // Readiness = 4 core sections reviewed + 4 deduction rules memorized + Sample Finals A & B finished.
  const readinessItems =
    REVIEWABLE.filter((t) => progress.coreReviewed.includes(t)).length +
    POINT_SAVERS.filter((p) => progress.coreChecklist.includes(p.id)).length +
    FINAL_IDS.filter((id) => progress.completedExams[id]).length;
  const readinessTotal = REVIEWABLE.length + POINT_SAVERS.length + FINAL_IDS.length;
  const overallPercent = Math.round((readinessItems / readinessTotal) * 100);

  const isReviewed = (t: CoreTab) => progress.coreReviewed.includes(t);

  return (
    <div className="app-desk">
      <div className="binder-topbar">
        <div className="brand-cluster">
          <span className="brand-stamp">SCI 1020</span>
          <div className="brand-titles">
            <span className="brand-name">Scientific Thinking — Final Exam Notebook</span>
            <span className="brand-sub">Fall 2026 · AUC · Built from the 15 Dec exam email · Tier 1 first, Tier 2 as callouts</span>
          </div>
        </div>

        <div className="progress-meter-pill" aria-label="Exam readiness meter" title="Sections reviewed + deduction rules + Sample Finals A & B">
          <span>Ready {overallPercent}%</span>
          <div className="mini-progress-track">
            <div className="mini-progress-fill" style={{ width: `${overallPercent}%` }} />
          </div>
        </div>
      </div>

      <nav className="binder-tabs" aria-label="Notebook sections">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            id={`nav-tab-${id}`}
            type="button"
            className={`binder-tab ${activeTab === id ? 'active' : ''}`}
            onClick={() => {
              if (id === 'practice') setExamToLaunch(null);
              go(id);
            }}
            aria-current={activeTab === id ? 'page' : undefined}
          >
            <Icon size={16} />
            <span>{label}</span>
            {REVIEWABLE.includes(id as CoreTab) && isReviewed(id as CoreTab) ? <span className="tab-count">✓</span> : null}
          </button>
        ))}
      </nav>

      <main className="notebook-sheet">
        <div className="binder-holes" aria-hidden="true">
          {Array.from({ length: 7 }).map((_, idx) => (
            <span key={idx} className="binder-hole" />
          ))}
        </div>

        {activeTab === 'plan' ? (
          <ExamPlanView
            checklist={progress.coreChecklist}
            reviewed={progress.coreReviewed}
            finalsDone={{ a: progress.completedExams['final-a'], b: progress.completedExams['final-b'] }}
            onToggleChecklist={(id) => toggleIn('coreChecklist', id)}
            onToggleReviewed={(id) => toggleIn('coreReviewed', id)}
            onGo={go}
            onStartFinal={startFinal}
            onOpenGuide={openGuide}
            onOpenLectures={() => go('lectures')}
            onResetProgress={handleResetProgress}
          />
        ) : null}

        {activeTab === 'guides' ? (
          <QuestionGuidesView
            key={guideQ}
            initialQ={guideQ}
            onOpenSource={openSource}
            onFlashcards={openFlashcards}
            onStartFinal={startFinal}
          />
        ) : null}

        <SectionErrorBoundary resetKey={activeTab}>
        <Suspense fallback={<div className="loading-sheet">Opening section…</div>}>
          {activeTab === 'validity' ? (
            <ValidityLabView
              checklist={progress.coreChecklist}
              reviewed={isReviewed('validity')}
              onToggleChecklist={(id) => toggleIn('coreChecklist', id)}
              onMarkReviewed={() => markReviewed('validity')}
              onDrill={() => drill('validity-assign')}
            />
          ) : null}

          {activeTab === 'methods' ? (
            <MethodsView
              reviewed={isReviewed('methods')}
              onMarkReviewed={() => markReviewed('methods')}
              onDrill={() => drill('fady-methods')}
            />
          ) : null}

          {activeTab === 'cases' ? (
            <CaseStudiesView
              reviewed={isReviewed('cases')}
              onMarkReviewed={() => markReviewed('cases')}
              onDrill={() => drill('parking-case')}
              onOpenLecture={openLecture}
            />
          ) : null}

          {activeTab === 'stats' ? (
            <StatsView
              reviewed={isReviewed('stats')}
              onMarkReviewed={() => markReviewed('stats')}
              onDrill={() => drill('stats-quiz')}
              onRecordAnswer={handleRecordQuizAnswer}
            />
          ) : null}

          {activeTab === 'practice' ? (
            <PracticeView
              mode={practiceMode}
              onModeChange={(m) => {
                setExamToLaunch(null);
                setPracticeMode(m);
              }}
              quizTarget={quizTarget}
              flashcardFilter={flashcardFilter}
              examToLaunch={examToLaunch}
              progress={progress}
              onRecordAnswer={handleRecordQuizAnswer}
              onMarkCard={handleMarkFlashcard}
              onFinishExam={handleFinishExam}
              onOpenSource={openSource}
            />
          ) : null}

          {activeTab === 'lectures' ? (
            <NotebookView
              selectedFileId={selectedFileId}
              masteredFiles={progress.masteredFiles}
              onSelectFile={setSelectedFileId}
              onToggleMastered={(id) => toggleIn('masteredFiles', id)}
              onQuizFile={(id) => drill(id)}
              onFlashcardsFile={openFlashcards}
            />
          ) : null}
        </Suspense>
        </SectionErrorBoundary>
      </main>
    </div>
  );
}

export default App;
