import { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  RefreshCw,
  SlidersHorizontal,
  Trophy,
  XCircle,
} from 'lucide-react';
import { ALL_FILES, ALL_QUIZ_QUESTIONS, FILE_BY_ID } from '../data';
import type { QuizQuestion } from '../types/study';
import { VisualDiagram } from './VisualDiagram';

interface QuizViewProps {
  initialTarget: string;
  missedQuestionIds: string[];
  onRecordAnswer: (questionId: string, isCorrect: boolean) => void;
  onOpenFileNotes: (fileId: string) => void;
}

const LETTERS = ['A', 'B', 'C', 'D', 'E'];

export function QuizView({
  initialTarget,
  missedQuestionIds,
  onRecordAnswer,
  onOpenFileNotes,
}: QuizViewProps) {
  const [selectedScope, setSelectedScope] = useState<string>(initialTarget || 'ALL_15');
  const [sessionSeed, setSessionSeed] = useState<number>(1);
  const [missedSnapshot, setMissedSnapshot] = useState<string[]>(() => missedQuestionIds);
  const [qIndex, setQIndex] = useState<number>(0);
  const [chosenOption, setChosenOption] = useState<number | null>(null);
  const [sessionResults, setSessionResults] = useState<Record<string, boolean>>({});
  const [isFinished, setIsFinished] = useState<boolean>(false);

  const activeQuestions: QuizQuestion[] = useMemo(() => {
    let pool: QuizQuestion[] = [];

    if (selectedScope === 'ALL_15') {
      const shuffled = [...ALL_QUIZ_QUESTIONS];
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = (i * 29 + sessionSeed * 13) % (i + 1);
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      pool = shuffled.slice(0, 15);
    } else if (selectedScope === 'ALL_FULL') {
      pool = [...ALL_QUIZ_QUESTIONS];
    } else if (selectedScope === 'UNIT_FOUNDATIONS') {
      pool = ALL_QUIZ_QUESTIONS.filter((q) => q.unit === 'foundations');
    } else if (selectedScope === 'UNIT_METHODOLOGY') {
      pool = ALL_QUIZ_QUESTIONS.filter((q) => q.unit === 'methodology');
    } else if (selectedScope === 'UNIT_QUANTITATIVE') {
      pool = ALL_QUIZ_QUESTIONS.filter((q) => q.unit === 'quantitative' || q.unit === 'capstone');
    } else if (selectedScope === 'MISSED') {
      pool = ALL_QUIZ_QUESTIONS.filter((q) => missedSnapshot.includes(q.id));
    } else {
      pool = ALL_QUIZ_QUESTIONS.filter((q) => q.fileId === selectedScope);
    }

    return pool;
  }, [selectedScope, sessionSeed, missedSnapshot]);

  const startScope = (scope: string) => {
    setSelectedScope(scope);
    setMissedSnapshot(missedQuestionIds);
    setSessionSeed((s) => s + 1);
    setQIndex(0);
    setChosenOption(null);
    setSessionResults({});
    setIsFinished(false);
  };

  const currentQuestion = activeQuestions[qIndex];
  const sourceFile = currentQuestion ? FILE_BY_ID[currentQuestion.fileId] : null;

  const handleChoose = (optIdx: number) => {
    if (chosenOption !== null || !currentQuestion) return;
    const correct = optIdx === currentQuestion.correctIndex;
    setChosenOption(optIdx);
    setSessionResults((prev) => ({ ...prev, [currentQuestion.id]: correct }));
    onRecordAnswer(currentQuestion.id, correct);
  };

  const handleNext = () => {
    if (qIndex + 1 >= activeQuestions.length) {
      setIsFinished(true);
    } else {
      setQIndex((i) => i + 1);
      setChosenOption(null);
    }
  };

  const correctCount = Object.values(sessionResults).filter(Boolean).length;

  return (
    <div>
      <header className="page-header">
        <div>
          <span className="eyebrow-code teal">INTERACTIVE TESTS · INDIVIDUAL FILES OR ALL-FILES MIX</span>
          <h1 className="page-title">Interactive Quiz Lab</h1>
          <p className="page-subtitle">
            Test yourself on any single PDF from your <code>Scithink final</code> folder (all 13 files have dedicated
            question banks) or run a randomized cross-course drill with instant slide-verified feedback.
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
          <SlidersHorizontal size={16} color="var(--ink-secondary)" />
          <select
            id="quiz-scope-select"
            className="sidebar-search"
            style={{ width: 'auto', marginBottom: 0, fontWeight: 600 }}
            value={selectedScope}
            onChange={(e) => startScope(e.target.value)}
          >
            <optgroup label="Cross-Folder Mixes">
              <option value="ALL_15">All-Files Quick Mix (15 Random Qs)</option>
              <option value="ALL_FULL">Full Folder Marathon (All {ALL_QUIZ_QUESTIONS.length} Qs)</option>
              <option value="UNIT_FOUNDATIONS">Act I Only: Logic, Reasoning &amp; Fallacies</option>
              <option value="UNIT_METHODOLOGY">Act II Only: Validity, Methods &amp; Bioethics</option>
              <option value="UNIT_QUANTITATIVE">Act III + Week 13: Stats, Graphs &amp; Brain Health</option>
              <option value="MISSED">Missed Questions Retry ({missedQuestionIds.length})</option>
            </optgroup>
            <optgroup label="Individual Drive Files (1–13)">
              {ALL_FILES.map((file) => (
                <option key={file.id} value={file.id}>
                  {file.code} — {file.shortTitle}
                </option>
              ))}
            </optgroup>
          </select>
        </div>
      </header>

      {/* Quick Individual File Chips */}
      <div className="filter-bar" style={{ marginBottom: '22px' }}>
        <button
          type="button"
          className={`chip ${selectedScope === 'ALL_15' ? 'active' : ''}`}
          onClick={() => startScope('ALL_15')}
        >
          15-Q Mix
        </button>
        {ALL_FILES.map((file) => (
          <button
            key={file.id}
            id={`quiz-chip-${file.id}`}
            type="button"
            className={`chip ${selectedScope === file.id ? 'active' : ''}`}
            onClick={() => startScope(file.id)}
          >
            {file.code}
          </button>
        ))}
        {missedQuestionIds.length > 0 ? (
          <button
            type="button"
            className={`chip ${selectedScope === 'MISSED' ? 'active' : ''}`}
            onClick={() => startScope('MISSED')}
          >
            Retry Missed ({missedQuestionIds.length})
          </button>
        ) : null}
      </div>

      {/* Empty Missed Pool */}
      {activeQuestions.length === 0 ? (
        <div className="note-panel" style={{ textAlign: 'center', padding: '36px 24px' }}>
          <CheckCircle2 size={30} color="var(--teal)" style={{ marginBottom: '8px' }} />
          <h3 style={{ marginBottom: '6px' }}>Zero missed questions in your queue!</h3>
          <p style={{ color: 'var(--ink-secondary)', marginBottom: '16px' }}>
            Pick any individual lecture file above or run a 15-question mix to test yourself.
          </p>
          <button type="button" className="btn btn-primary" onClick={() => startScope('ALL_15')}>
            Start 15-Question Mix
          </button>
        </div>
      ) : isFinished ? (
        /* Quiz Summary Card */
        <div className="note-panel" style={{ maxWidth: '720px', margin: '0 auto', padding: '28px 30px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
            <Trophy size={28} color="var(--amber-bright)" />
            <div>
              <span className="eyebrow-code amber" style={{ marginBottom: '2px' }}>QUIZ COMPLETE</span>
              <h2 style={{ fontSize: '1.5rem' }}>
                You scored {correctCount} / {activeQuestions.length} (
                {Math.round((correctCount / activeQuestions.length) * 100)}%)
              </h2>
            </div>
          </div>

          <p style={{ color: 'var(--ink-secondary)', marginBottom: '20px' }}>
            {correctCount === activeQuestions.length
              ? 'Clean sweep! Every answer matched your Fall 2026 lecture slides and Professor Youssef’s key.'
              : 'Any missed items have been saved to your "Retry Missed" tab so you can drill them until they click.'}
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            <button type="button" className="btn btn-primary" onClick={() => startScope(selectedScope)}>
              <RefreshCw size={16} />
              Retake This Quiz
            </button>
            {FILE_BY_ID[selectedScope] ? (
              <button type="button" className="btn" onClick={() => onOpenFileNotes(selectedScope)}>
                <BookOpen size={16} />
                Review {FILE_BY_ID[selectedScope].code} Notes
              </button>
            ) : null}
            <button type="button" className="btn btn-amber" onClick={() => startScope('ALL_15')}>
              New 15-Question Mix
            </button>
          </div>
        </div>
      ) : currentQuestion ? (
        /* Active Question Sheet */
        <div className="note-panel" style={{ maxWidth: '860px', margin: '0 auto' }}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '8px',
              marginBottom: '14px',
              paddingBottom: '12px',
              borderBottom: '1px dashed var(--rule-strong)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span className="eyebrow-code" style={{ marginBottom: 0 }}>
                QUESTION {qIndex + 1} OF {activeQuestions.length}
              </span>
              {sourceFile ? (
                <button
                  type="button"
                  className="chip"
                  style={{ fontSize: '0.74rem', padding: '3px 9px' }}
                  onClick={() => onOpenFileNotes(sourceFile.id)}
                  title="Open source lecture summary"
                >
                  {sourceFile.code}: {sourceFile.shortTitle}
                </button>
              ) : null}
            </div>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', fontWeight: 700, color: 'var(--teal-dark)' }}>
              Score: {correctCount} / {Object.keys(sessionResults).length}
            </span>
          </div>

          {/* Stimulus Passage / Data Table */}
          {currentQuestion.stimulusTitle || currentQuestion.stimulusText || currentQuestion.stimulusTable ? (
            <div className="note-panel-tinted" style={{ marginBottom: '16px' }}>
              {currentQuestion.stimulusTitle ? (
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', fontWeight: 700, color: 'var(--cobalt-dark)', marginBottom: '6px' }}>
                  {currentQuestion.stimulusTitle}
                </div>
              ) : null}
              {currentQuestion.stimulusText ? (
                <p style={{ fontSize: '0.9rem', whiteSpace: 'pre-line', color: 'var(--ink-primary)', marginBottom: currentQuestion.stimulusTable ? '10px' : 0 }}>
                  {currentQuestion.stimulusText}
                </p>
              ) : null}
              {currentQuestion.stimulusTable ? (
                <div className="table-scroll">
                  <table className="notebook-table">
                    <thead>
                      <tr>
                        {currentQuestion.stimulusTable.headers.map((h, i) => (
                          <th key={i}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {currentQuestion.stimulusTable.rows.map((r, ri) => (
                        <tr key={ri}>
                          {r.map((c, ci) => (
                            <td key={ci}>{c}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : null}
            </div>
          ) : null}

          {/* Optional Diagram */}
          {currentQuestion.diagram ? <VisualDiagram kind={currentQuestion.diagram} /> : null}

          <h2 style={{ fontSize: '1.14rem', lineHeight: 1.45, whiteSpace: 'pre-line' }}>{currentQuestion.prompt}</h2>

          <div className="option-list">
            {currentQuestion.options.map((optText, idx) => {
              let stateClass = '';
              if (chosenOption !== null) {
                if (idx === currentQuestion.correctIndex) stateClass = 'correct';
                else if (idx === chosenOption) stateClass = 'wrong';
              }

              return (
                <button
                  key={idx}
                  id={`quiz-option-${idx}`}
                  type="button"
                  className={`option-btn ${stateClass}`}
                  disabled={chosenOption !== null}
                  onClick={() => handleChoose(idx)}
                >
                  <span className="option-letter">{LETTERS[idx]}</span>
                  <span>{optText}</span>
                </button>
              );
            })}
          </div>

          {/* Instant Feedback Explanation */}
          {chosenOption !== null ? (
            <div
              style={{
                marginTop: '18px',
                padding: '16px 18px',
                borderRadius: 'var(--radius-md)',
                background: chosenOption === currentQuestion.correctIndex ? '#F0FDFA' : '#FFF7ED',
                border: `1.5px solid ${chosenOption === currentQuestion.correctIndex ? '#5EEAD4' : '#FDBA74'}`,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, marginBottom: '6px' }}>
                {chosenOption === currentQuestion.correctIndex ? (
                  <>
                    <CheckCircle2 size={18} color="var(--teal)" />
                    <span style={{ color: 'var(--teal-dark)' }}>Spot on!</span>
                  </>
                ) : (
                  <>
                    <XCircle size={18} color="var(--danger)" />
                    <span style={{ color: 'var(--danger)' }}>
                      Not quite — Correct answer is {LETTERS[currentQuestion.correctIndex]}
                    </span>
                  </>
                )}
              </div>

              <p style={{ fontSize: '0.91rem', color: 'var(--ink-primary)' }}>{currentQuestion.explanation}</p>

              {currentQuestion.professorNote ? (
                <div
                  style={{
                    marginTop: '10px',
                    paddingTop: '8px',
                    borderTop: '1px dashed var(--rule-strong)',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '7px',
                    fontSize: '0.84rem',
                    fontWeight: 600,
                    color: 'var(--vermilion-dark)',
                  }}
                >
                  <AlertCircle size={16} style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span>{currentQuestion.professorNote}</span>
                </div>
              ) : null}

              <div style={{ marginTop: '14px', display: 'flex', justifyContent: 'flex-end' }}>
                <button id="quiz-next-btn" type="button" className="btn btn-primary" onClick={handleNext}>
                  {qIndex + 1 >= activeQuestions.length ? 'See Quiz Results' : 'Next Question'}
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
