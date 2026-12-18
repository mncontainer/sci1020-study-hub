import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  Clock,
  Flag,
  Play,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { SOURCE_BY_ID as FILE_BY_ID, SAMPLE_EXAMS } from '../data';
import type { SampleExam, StudyProgress } from '../types/study';
import { VisualDiagram } from './VisualDiagram';

interface ExamSimulatorViewProps {
  initialExamId?: string | null;
  completedExams: StudyProgress['completedExams'];
  onFinishExam: (examId: string, score: number, total: number, missedIds: string[]) => void;
  onOpenFileNotes: (fileId: string) => void;
}

const LETTERS = ['A', 'B', 'C', 'D', 'E'];

const PILLAR_LABELS: Record<string, string> = {
  'validity-methods': 'Pillar 1: Research Validity & Methods',
  'case-studies': 'Pillar 2: In-Class Case Studies',
  'central-tendency-stats': 'Pillar 3: Central Tendency & Quant Stats',
  'document-study': 'Pillar 4: Document & Graph Study',
  'logic-foundations': 'Act I: Reasoning, Fallacies & Logic',
};

export function ExamSimulatorView({
  initialExamId,
  completedExams,
  onFinishExam,
  onOpenFileNotes,
}: ExamSimulatorViewProps) {
  const initialExam = initialExamId ? SAMPLE_EXAMS.find((e) => e.id === initialExamId) ?? null : null;
  const [activeExam, setActiveExam] = useState<SampleExam | null>(initialExam);
  const [useTimer, setUseTimer] = useState<boolean>(!initialExam);
  const [secondsLeft, setSecondsLeft] = useState<number>(initialExam ? initialExam.recommendedMinutes * 60 : 0);
  const [currentQ, setCurrentQ] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flagged, setFlagged] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState<boolean>(false);

  const submitRef = useRef<() => void>(() => {});

  const launchExam = (exam: SampleExam, timed: boolean) => {
    setActiveExam(exam);
    setUseTimer(timed);
    setSecondsLeft(exam.recommendedMinutes * 60);
    setCurrentQ(0);
    setAnswers({});
    setFlagged([]);
    setSubmitted(false);
  };

  const submitCurrentExam = () => {
    if (!activeExam || submitted) return;
    let score = 0;
    const missed: string[] = [];
    for (const q of activeExam.questions) {
      if (answers[q.id] === q.correctIndex) {
        score += 1;
      } else {
        missed.push(q.id);
      }
    }
    setSubmitted(true);
    onFinishExam(activeExam.id, score, activeExam.questions.length, missed);
  };

  useEffect(() => {
    submitRef.current = submitCurrentExam;
  });

  useEffect(() => {
    if (!activeExam || !useTimer || submitted) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          window.setTimeout(() => submitRef.current(), 0);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [activeExam, useTimer, submitted]);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  /* Lobby — Choose from 3 Sample Final Exams */
  if (!activeExam) {
    return (
      <div>
        <header className="page-header">
          <div>
            <span className="eyebrow-code vermilion">SAMPLE FINAL EXAMS · AUC SCI 1020 SIMULATOR</span>
            <h1 className="page-title">Final Exam Simulator</h1>
            <p className="page-subtitle">
              Start with the Core Final (Tier 1 sources only), then use the {SAMPLE_EXAMS.length - 1} longer mock finals
              for extra practice. Each ends with a topic diagnostic telling you what to revisit.
            </p>
          </div>
        </header>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          {SAMPLE_EXAMS.map((exam) => {
            const record = completedExams[exam.id];
            return (
              <article key={exam.id} className="note-panel" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '20px' }}>
                <div style={{ flex: '1 1 480px' }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                    <span className="eyebrow-code vermilion" style={{ marginBottom: 0 }}>
                      {exam.focusBadge} · {exam.recommendedMinutes} MIN
                    </span>
                    {record ? (
                      <span className="eyebrow-code teal" style={{ marginBottom: 0 }}>
                        LAST SCORE: {record.score}/{record.total} ({Math.round((record.score / record.total) * 100)}%)
                      </span>
                    ) : null}
                  </div>
                  <h2 style={{ fontSize: '1.28rem', marginBottom: '4px' }}>{exam.title}</h2>
                  <div style={{ fontSize: '0.86rem', fontWeight: 600, color: 'var(--cobalt-dark)', marginBottom: '8px' }}>
                    {exam.subtitle}
                  </div>
                  <p style={{ fontSize: '0.91rem', color: 'var(--ink-secondary)' }}>{exam.description}</p>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', minWidth: '210px' }}>
                  <button
                    id={`start-timed-${exam.id}`}
                    type="button"
                    className="btn btn-primary"
                    onClick={() => launchExam(exam, true)}
                  >
                    <Play size={16} />
                    Start Timed ({exam.recommendedMinutes}m)
                  </button>
                  <button
                    id={`start-untimed-${exam.id}`}
                    type="button"
                    className="btn"
                    onClick={() => launchExam(exam, false)}
                  >
                    <ClipboardList size={16} />
                    Untimed Practice Mode
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    );
  }

  /* Post-Submission Diagnostic Grade Report */
  if (submitted) {
    const total = activeExam.questions.length;
    const score = activeExam.questions.filter((q) => answers[q.id] === q.correctIndex).length;
    const pct = Math.round((score / total) * 100);

    const pillarStats: Record<string, { right: number; total: number }> = {};
    const weakFileIds = new Set<string>();

    for (const q of activeExam.questions) {
      const key = q.pillar || 'logic-foundations';
      if (!pillarStats[key]) pillarStats[key] = { right: 0, total: 0 };
      pillarStats[key].total += 1;
      if (answers[q.id] === q.correctIndex) {
        pillarStats[key].right += 1;
      } else {
        weakFileIds.add(q.fileId);
      }
    }

    return (
      <div>
        <header className="page-header">
          <div>
            <span className="eyebrow-code teal">EXAM DIAGNOSTIC REPORT</span>
            <h1 className="page-title">
              {activeExam.title}: {score} / {total} ({pct}%)
            </h1>
            <p className="page-subtitle">
              {pct >= 85
                ? 'Exam-ready performance! Review any tricky explanations below to lock in a top grade.'
                : 'Solid diagnostic run—check your Pillar Breakdown and jump directly into the flagged lecture summaries below.'}
            </p>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button type="button" className="btn" onClick={() => setActiveExam(null)}>
              <ArrowLeft size={16} />
              All Sample Finals
            </button>
            <button type="button" className="btn btn-primary" onClick={() => launchExam(activeExam, useTimer)}>
              <RotateCcw size={16} />
              Retake Exam
            </button>
          </div>
        </header>

        {/* Pillar Breakdown + Recommended Files */}
        <section className="section-block">
          <div className="grid-2">
            <div className="note-panel">
              <h2 className="section-heading" style={{ fontSize: '1.08rem' }}>
                <Award size={19} color="var(--cobalt)" />
                <span>Score by Official Exam Pillar</span>
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {Object.entries(pillarStats).map(([pillarKey, stat]) => {
                  const pPct = Math.round((stat.right / stat.total) * 100);
                  return (
                    <div key={pillarKey}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.86rem', fontWeight: 600, marginBottom: '3px' }}>
                        <span>{PILLAR_LABELS[pillarKey] ?? pillarKey}</span>
                        <span style={{ fontFamily: 'var(--font-mono)' }}>
                          {stat.right}/{stat.total} ({pPct}%)
                        </span>
                      </div>
                      <div style={{ height: '8px', background: 'var(--paper-tinted)', borderRadius: '99px', overflow: 'hidden' }}>
                        <div
                          style={{
                            width: `${pPct}%`,
                            height: '100%',
                            background: pPct >= 80 ? 'var(--teal)' : pPct >= 60 ? 'var(--amber-bright)' : 'var(--vermilion)',
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="note-panel">
              <h2 className="section-heading" style={{ fontSize: '1.08rem' }}>
                <BookOpen size={19} color="var(--vermilion)" />
                <span>Sources to Revisit Based on Missed Items</span>
              </h2>
              {weakFileIds.size === 0 ? (
                <p style={{ color: 'var(--teal-dark)', fontWeight: 600 }}>
                  Zero weak files—you answered every single question accurately!
                </p>
              ) : (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {Array.from(weakFileIds).map((fid) => {
                    const f = FILE_BY_ID[fid];
                    if (!f) return null;
                    return (
                      <button
                        key={fid}
                        type="button"
                        className="btn btn-sm btn-amber"
                        onClick={() => onOpenFileNotes(fid)}
                      >
                        {f.code}: {f.shortTitle}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Question-by-Question Answer Key */}
        <section className="section-block" style={{ marginBottom: 0 }}>
          <h2 className="section-heading">Full Question-by-Question Review &amp; Explanations</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {activeExam.questions.map((q, idx) => {
              const userChoice = answers[q.id];
              const isRight = userChoice === q.correctIndex;
              const f = FILE_BY_ID[q.fileId];
              return (
                <div key={q.id} className="note-panel">
                  <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '8px', marginBottom: '8px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      {isRight ? <CheckCircle2 size={18} color="var(--teal)" /> : <XCircle size={18} color="var(--danger)" />}
                      <strong style={{ fontFamily: 'var(--font-mono)', fontSize: '0.83rem' }}>Q{idx + 1}</strong>
                      {f ? (
                        <button type="button" className="chip" style={{ fontSize: '0.72rem', padding: '2px 8px' }} onClick={() => onOpenFileNotes(f.id)}>
                          {f.code}
                        </button>
                      ) : null}
                    </div>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: isRight ? 'var(--teal-dark)' : 'var(--danger)' }}>
                      Your Answer: {userChoice !== undefined ? LETTERS[userChoice] : 'Unanswered'} · Correct: {LETTERS[q.correctIndex]}
                    </span>
                  </div>

                  <p style={{ fontWeight: 600, marginBottom: '8px', whiteSpace: 'pre-line' }}>{q.prompt}</p>
                  <p style={{ fontSize: '0.88rem', color: 'var(--teal-dark)', fontWeight: 600, marginBottom: '6px' }}>
                    ✓ {LETTERS[q.correctIndex]}. {q.options[q.correctIndex]}
                  </p>
                  <p style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>{q.explanation}</p>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    );
  }

  /* Active Exam Taking Sheet */
  const q = activeExam.questions[currentQ];
  const answeredCount = Object.keys(answers).length;
  const isFlagged = flagged.includes(q.id);

  const toggleFlag = () => {
    setFlagged((prev) => (prev.includes(q.id) ? prev.filter((id) => id !== q.id) : [...prev, q.id]));
  };

  return (
    <div>
      {/* Sticky Exam Bar */}
      <div
        className="note-panel-tinted"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '12px',
          marginBottom: '18px',
        }}
      >
        <div>
          <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.02rem' }}>{activeExam.title}</strong>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
            Answered {answeredCount} of {activeExam.questions.length} · Flagged {flagged.length}
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px' }}>
          {useTimer ? (
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                fontFamily: 'var(--font-mono)',
                fontWeight: 700,
                fontSize: '0.92rem',
                padding: '6px 12px',
                borderRadius: '6px',
                background: secondsLeft < 300 ? 'var(--danger-wash)' : 'var(--paper-elevated)',
                color: secondsLeft < 300 ? 'var(--danger)' : 'var(--ink-primary)',
                border: '1.5px solid var(--rule-strong)',
              }}
            >
              <Clock size={15} />
              {formatTime(secondsLeft)}
            </span>
          ) : null}

          <button type="button" className="btn btn-sm" onClick={() => setActiveExam(null)}>
            Exit
          </button>
          <button id="submit-exam-btn" type="button" className="btn btn-sm btn-teal" onClick={submitCurrentExam}>
            Submit &amp; Grade Exam
          </button>
        </div>
      </div>

      {/* Question Number Palette */}
      <div className="question-palette" style={{ marginBottom: '18px' }}>
        {activeExam.questions.map((item, idx) => {
          const hasAns = answers[item.id] !== undefined;
          const hasFlag = flagged.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              className={`palette-dot ${hasAns ? 'answered' : ''} ${hasFlag ? 'flagged' : ''} ${idx === currentQ ? 'current' : ''}`}
              onClick={() => setCurrentQ(idx)}
              title={`Jump to Question ${idx + 1}`}
            >
              {idx + 1}
            </button>
          );
        })}
      </div>

      {/* Current Exam Question Card */}
      <div className="note-panel">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
          <span className="eyebrow-code vermilion" style={{ marginBottom: 0 }}>
            QUESTION {currentQ + 1} OF {activeExam.questions.length} · {PILLAR_LABELS[q.pillar || 'logic-foundations']}
          </span>

          <button
            type="button"
            className={`btn btn-sm ${isFlagged ? 'btn-amber' : ''}`}
            onClick={toggleFlag}
          >
            <Flag size={14} />
            {isFlagged ? 'Flagged' : 'Flag for Review'}
          </button>
        </div>

        {/* Stimulus Passage or Table */}
        {q.stimulusTitle || q.stimulusText || q.stimulusTable ? (
          <div className="note-panel-tinted" style={{ marginBottom: '16px' }}>
            {q.stimulusTitle ? (
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', fontWeight: 700, color: 'var(--vermilion-dark)', marginBottom: '6px' }}>
                {q.stimulusTitle}
              </div>
            ) : null}
            {q.stimulusText ? (
              <p style={{ fontSize: '0.91rem', whiteSpace: 'pre-line', marginBottom: q.stimulusTable ? '10px' : 0 }}>
                {q.stimulusText}
              </p>
            ) : null}
            {q.stimulusTable ? (
              <div className="table-scroll">
                <table className="notebook-table">
                  <thead>
                    <tr>
                      {q.stimulusTable.headers.map((h, i) => (
                        <th key={i}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {q.stimulusTable.rows.map((r, ri) => (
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

        {q.diagram ? <VisualDiagram kind={q.diagram} /> : null}

        <h2 style={{ fontSize: '1.14rem', lineHeight: 1.48, whiteSpace: 'pre-line' }}>{q.prompt}</h2>

        <div className="option-list">
          {q.options.map((opt, idx) => (
            <button
              key={idx}
              id={`exam-opt-${idx}`}
              type="button"
              className={`option-btn ${answers[q.id] === idx ? 'selected' : ''}`}
              onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: idx }))}
            >
              <span className="option-letter">{LETTERS[idx]}</span>
              <span>{opt}</span>
            </button>
          ))}
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: '22px',
            paddingTop: '14px',
            borderTop: '1px dashed var(--rule-strong)',
          }}
        >
          <button
            type="button"
            className="btn"
            disabled={currentQ === 0}
            onClick={() => setCurrentQ((i) => Math.max(0, i - 1))}
          >
            <ArrowLeft size={16} />
            Previous
          </button>

          {currentQ + 1 < activeExam.questions.length ? (
            <button
              id="exam-next-q-btn"
              type="button"
              className="btn btn-primary"
              onClick={() => setCurrentQ((i) => i + 1)}
            >
              Next Question
              <ArrowRight size={16} />
            </button>
          ) : (
            <button type="button" className="btn btn-teal" onClick={submitCurrentExam}>
              Finish &amp; Grade Exam
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
