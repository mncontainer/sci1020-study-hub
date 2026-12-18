import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ClipboardCopy,
  Clock,
  Download,
  Eye,
  FileText,
  Pause,
  Play,
  RotateCcw,
  Save,
  Trash2,
} from 'lucide-react';
import { SAMPLE_FINALS, allParts, examTotalPoints, questionPoints } from '../../data/sampleFinals';
import type { ExamPart, SampleFinal } from '../../data/sampleFinals';
import { buildGradingPacket, packetFileName } from '../../lib/gradingPacket';
import type { AnswerMap } from '../../lib/gradingPacket';
import { ExamFigureView } from './ExamFigures';

const LETTERS = ['A', 'B', 'C', 'D'];

interface SavedExam {
  answers: AnswerMap;
  remainingMs: number;
  runningSince: number | null;
  revealed: boolean;
  finishedAt?: string;
  savedAt?: number;
}

const storageKey = (id: string) => `sci1020_sample_final_${id}_v1`;
const fullMs = (exam: SampleFinal) => exam.minutes * 60 * 1000;

function freshState(exam: SampleFinal): SavedExam {
  return { answers: {}, remainingMs: fullMs(exam), runningSince: null, revealed: false };
}

function loadExam(exam: SampleFinal): SavedExam {
  try {
    const raw = window.localStorage.getItem(storageKey(exam.id));
    if (!raw) return freshState(exam);
    const p = JSON.parse(raw) as Partial<SavedExam>;
    return {
      answers: p.answers && typeof p.answers === 'object' ? p.answers : {},
      remainingMs: typeof p.remainingMs === 'number' ? Math.min(p.remainingMs, fullMs(exam)) : fullMs(exam),
      runningSince: typeof p.runningSince === 'number' ? p.runningSince : null,
      revealed: Boolean(p.revealed),
      finishedAt: p.finishedAt,
      savedAt: p.savedAt,
    };
  } catch {
    return freshState(exam);
  }
}

function remainingOf(s: SavedExam, now: number) {
  return Math.max(0, s.remainingMs - (s.runningSince ? now - s.runningSince : 0));
}

const isAnswered = (part: ExamPart, v: AnswerMap[string]) =>
  part.type === 'mcq' ? typeof v === 'number' : typeof v === 'string' && v.trim().length > 0;

const fmtClock = (ms: number) => {
  const total = Math.ceil(ms / 1000);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
};

const wordCount = (s: string) => (s.trim() ? s.trim().split(/\s+/).length : 0);

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fall through to the legacy path
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

function downloadText(text: string, fileName: string) {
  const blob = new Blob([text], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

/* ------------------------------------------------------------------ */

interface ExamRunnerProps {
  exam: SampleFinal;
  onBack: () => void;
  onFinish: (examId: string, answered: number, total: number) => void;
}

function ExamRunner({ exam, onBack, onFinish }: ExamRunnerProps) {
  const [state, setState] = useState<SavedExam>(() => loadExam(exam));
  const [now, setNow] = useState(() => Date.now());
  const [toast, setToast] = useState<string | null>(null);
  const [showPreview, setShowPreview] = useState(false);
  const toastTimer = useRef<number | undefined>(undefined);

  const parts = useMemo(() => allParts(exam), [exam]);
  const total = examTotalPoints(exam);
  const FULL = fullMs(exam);

  // Auto-save every change (answers, MCQ choices, timer) to localStorage.
  useEffect(() => {
    try {
      window.localStorage.setItem(storageKey(exam.id), JSON.stringify(state));
    } catch {
      // private mode / quota — nothing we can do
    }
  }, [exam.id, state]);

  // Tick while running.
  useEffect(() => {
    if (!state.runningSince) return undefined;
    const t = window.setInterval(() => {
      const n = Date.now();
      setNow(n);
      // Auto-stop at 0:00 (done in the tick, not in a render effect).
      setState((s) => (s.runningSince !== null && remainingOf(s, n) <= 0 ? { ...s, remainingMs: 0, runningSince: null } : s));
    }, 500);
    return () => window.clearInterval(t);
  }, [state.runningSince]);

  const remaining = remainingOf(state, now);
  const running = state.runningSince !== null;
  const timeUp = remaining <= 0;

  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  const flash = (msg: string) => {
    setToast(msg);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 3200);
  };

  const setAnswer = (id: string, value: string | number) =>
    setState((s) => ({ ...s, answers: { ...s.answers, [id]: value }, savedAt: Date.now() }));

  const start = () => {
    if (timeUp) return;
    const t = Date.now();
    setNow(t);
    setState((s) => ({ ...s, runningSince: t }));
  };
  const pause = () => {
    const t = Date.now();
    setNow(t);
    setState((s) => ({ ...s, remainingMs: remainingOf(s, t), runningSince: null }));
  };
  const resetTimer = () => {
    if (!window.confirm(`Reset the timer to ${exam.minutes}:00? Your answers are kept.`)) return;
    setState((s) => ({ ...s, remainingMs: FULL, runningSince: null }));
  };
  const clearAnswers = () => {
    if (!window.confirm('Clear ALL your answers for this exam and reset the timer? This cannot be undone.')) return;
    setState(freshState(exam));
    flash('Exam cleared.');
  };

  const answeredCount = parts.filter((p) => isAnswered(p, state.answers[p.id])).length;

  /** Always build from the latest live state so every typed character is captured. */
  const packet = () =>
    buildGradingPacket(exam, state.answers, {
      generatedAt: new Date(),
      elapsedSeconds: Math.round((FULL - remainingOf(state, Date.now())) / 1000),
      timerMinutes: exam.minutes,
    });

  const handleDownload = () => {
    downloadText(packet(), packetFileName(exam));
    flash(`Downloaded ${packetFileName(exam)}`);
  };

  const handleCopy = async () => {
    const md = packet();
    const ok = await copyText(md);
    flash(ok ? `Copied ✓ ${md.length.toLocaleString()} characters — paste into your AI chat for grading.` : 'Copy blocked by the browser — use Download instead.');
  };

  const reveal = () => {
    if (!state.revealed && !window.confirm('Reveal the model answers and marking scheme? (Export your packet first if you want an unbiased AI grade.)')) return;
    if (state.revealed) {
      setState((s) => ({ ...s, revealed: false }));
      return;
    }
    const t = Date.now();
    setNow(t);
    setState((s) => ({
      ...s,
      revealed: true,
      finishedAt: s.finishedAt ?? new Date().toISOString(),
      remainingMs: remainingOf(s, t),
      runningSince: null,
    }));
    onFinish(exam.id, answeredCount, parts.length);
  };

  const mcqScore = parts
    .filter((p) => p.type === 'mcq')
    .reduce((s, p) => s + (state.answers[p.id] === p.correctIndex ? p.points : 0), 0);
  const mcqTotal = parts.filter((p) => p.type === 'mcq').reduce((s, p) => s + p.points, 0);

  const timerClass = timeUp ? 'danger' : remaining <= 10 * 60 * 1000 ? 'warn' : running ? 'live' : '';

  const exportButtons = (
    <>
      <button type="button" className="btn btn-primary btn-sm" onClick={handleDownload}>
        <Download size={15} /> Download .md Grading Packet
      </button>
      <button type="button" className="btn btn-teal btn-sm" onClick={handleCopy}>
        <ClipboardCopy size={15} /> Copy .md for AI Grading
      </button>
    </>
  );

  return (
    <div className="final-runner">
      <header className="page-header" style={{ marginBottom: 14 }}>
        <div>
          <button type="button" className="btn btn-sm" onClick={onBack} style={{ marginBottom: 10 }}>
            <ArrowLeft size={15} /> All sample finals
          </button>
          <span className="eyebrow-code vermilion">
            SAMPLE FINAL {exam.letter} · 4 QUESTIONS · {total} POINTS · {exam.minutes} MIN
          </span>
          <h1 className="page-title">{exam.title}</h1>
          <p className="page-subtitle">{exam.subtitle}</p>
        </div>
      </header>

      <section className={`timer-panel ${timerClass}`} aria-label="Exam timer">
        <div className="timer-readout">
          <Clock size={20} />
          <span className="timer-digits" aria-live="off">
            {fmtClock(remaining)}
          </span>
          <span className="timer-state">{timeUp ? 'Time is up' : running ? 'Running' : remaining === FULL ? 'Not started' : 'Paused'}</span>
        </div>
        <div className="row-wrap">
          {running ? (
            <button type="button" className="btn btn-sm btn-amber" onClick={pause}>
              <Pause size={15} /> Pause
            </button>
          ) : (
            <button type="button" className="btn btn-sm btn-primary" onClick={start} disabled={timeUp}>
              <Play size={15} /> {remaining === FULL ? 'Start' : 'Resume'}
            </button>
          )}
          <button type="button" className="btn btn-sm" onClick={resetTimer}>
            <RotateCcw size={15} /> Reset
          </button>
        </div>
        <div className="autosave-note">
          <Save size={14} /> Auto-saved in this browser{state.savedAt ? ` · ${new Date(state.savedAt).toLocaleTimeString()}` : ''}
        </div>
      </section>

      {timeUp ? (
        <div className="note-panel" style={{ borderColor: 'var(--danger)', background: 'var(--danger-wash)', marginBottom: 16 }}>
          <strong>Time is up.</strong> In the real exam you would stop writing now. Export your packet below to get it graded.
        </div>
      ) : null}

      <nav className="q-jump" aria-label="Jump to question">
        {exam.questions.map((q) => {
          const done = q.parts.filter((p) => isAnswered(p, state.answers[p.id])).length;
          return (
            <a key={q.id} href={`#${q.id}`} className="chip">
              Q{q.number} · {done}/{q.parts.length}
            </a>
          );
        })}
      </nav>

      {exam.questions.map((q) => (
        <section key={q.id} id={q.id} className="exam-q">
          <div className="exam-q-head">
            <span className="exam-q-num">Q{q.number}</span>
            <div>
              <span className="eyebrow-code" style={{ marginBottom: 2 }}>
                {q.area.toUpperCase()} · {questionPoints(q)} POINTS
              </span>
              <h2 className="exam-q-title">{q.title}</h2>
            </div>
          </div>
          <p className="exam-q-intro">{q.intro}</p>

          {q.stimulus ? (
            <div className="exam-stimulus">
              <div className="exam-stimulus-title">
                <FileText size={15} /> {q.stimulus.title}
              </div>
              {q.stimulus.paragraphs.map((para, i) => (
                <p key={i}>
                  {q.stimulus?.numbered ? <span className="para-num">¶{i + 1}</span> : null}
                  {para}
                </p>
              ))}
            </div>
          ) : null}

          {q.figures.length ? (
            <div className={`exam-figures ${q.figures.length > 1 ? 'two' : ''}`}>
              {q.figures.map((f) => (
                <ExamFigureView key={f.id} fig={f} />
              ))}
            </div>
          ) : null}

          {q.parts.map((p) => {
            const v = state.answers[p.id];
            const text = typeof v === 'string' ? v : '';
            return (
              <div key={p.id} className="exam-part">
                <div className="exam-part-head">
                  <span className="exam-part-label">{p.label}</span>
                  <span className={`part-type ${p.type}`}>{p.type === 'mcq' ? 'MCQ' : p.type === 'short' ? 'Short answer' : 'Long answer'}</span>
                  <span className="part-points">
                    {p.points} pt{p.points === 1 ? '' : 's'}
                  </span>
                  <span className="muted-mono part-id">{p.id}</span>
                </div>
                <p className="exam-part-prompt">{p.prompt}</p>

                {p.type === 'mcq' && p.options ? (
                  <div className="mcq-list" role="radiogroup" aria-label={`${p.id} options`}>
                    {p.options.map((o, i) => {
                      const chosen = v === i;
                      const correct = state.revealed && i === p.correctIndex;
                      const wrong = state.revealed && chosen && i !== p.correctIndex;
                      return (
                        <button
                          key={i}
                          type="button"
                          role="radio"
                          aria-checked={chosen}
                          className={`mcq-option ${chosen ? 'chosen' : ''} ${correct ? 'correct' : ''} ${wrong ? 'wrong' : ''}`}
                          onClick={() => setAnswer(p.id, i)}
                        >
                          <span className="mcq-letter">{LETTERS[i]}</span>
                          <span>{o}</span>
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <>
                    <textarea
                      className={`answer-box ${p.type}`}
                      rows={p.rows ?? (p.type === 'long' ? 8 : 3)}
                      value={text}
                      placeholder={p.placeholder ?? (p.type === 'long' ? 'Write your full answer here…' : 'Short answer…')}
                      onChange={(e) => setAnswer(p.id, e.target.value)}
                      aria-label={`Answer for ${p.id}`}
                      data-part-id={p.id}
                    />
                    <div className="answer-meta">
                      {wordCount(text)} words{p.validityDeductions ? ' · ⚠ professor’s −0.5 validity deductions apply' : ''}
                    </div>
                  </>
                )}

                {state.revealed ? (
                  <div className="model-answer">
                    <strong>Model answer</strong>
                    {p.type === 'mcq' && typeof p.correctIndex === 'number' ? (
                      <span className="muted-mono"> · correct option {LETTERS[p.correctIndex]}</span>
                    ) : null}
                    <p style={{ whiteSpace: 'pre-line' }}>{p.model}</p>
                    <strong>Marking</strong>
                    <ul>
                      {p.rubric.map((r) => (
                        <li key={r}>{r}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>
            );
          })}
        </section>
      ))}

      <section className="finish-section" aria-label="Finish exam">
        <h2 className="exam-q-title">Finish & get graded</h2>
        <ol className="finish-steps">
          <li>Download or copy the <strong>.md grading packet</strong> — it contains the AI grader prompt, every question with the exact chart data, all your answers, and the marking key.</li>
          <li>Paste it into any AI chat (Gemini, ChatGPT, Claude…). It grades as Dr. Abdelaziz, with partial credit and the −0.5 deductions.</li>
          <li>Then reveal the model answers here to self-check.</li>
        </ol>
        <div className="row-wrap" style={{ marginBottom: 12 }}>
          {exportButtons}
          <button type="button" className="btn btn-sm btn-amber" onClick={reveal}>
            <Eye size={15} /> {state.revealed ? 'Hide model answers' : 'Finish & reveal model answers'}
          </button>
          <button type="button" className="btn btn-sm" onClick={() => setShowPreview((x) => !x)}>
            <FileText size={15} /> {showPreview ? 'Hide' : 'Preview'} .md packet
          </button>
          <button type="button" className="btn btn-sm" onClick={clearAnswers}>
            <Trash2 size={15} /> Clear answers
          </button>
        </div>
        {state.revealed ? (
          <p className="muted-mono">
            <CheckCircle2 size={14} style={{ verticalAlign: '-2px' }} /> MCQ points: {mcqScore} / {mcqTotal}. The other {total - mcqTotal} points are written answers — grade them with the packet or the marking scheme above.
          </p>
        ) : null}
        {showPreview ? <pre className="packet-preview" data-testid="packet-preview">{packet()}</pre> : null}
      </section>

      <div className="finish-bar" role="region" aria-label="Exam finish bar">
        <span className={`finish-clock ${timerClass}`}>
          <Clock size={14} /> {fmtClock(remaining)}
        </span>
        <span className="finish-count">
          {answeredCount}/{parts.length} answered
        </span>
        <div className="finish-actions">{exportButtons}</div>
      </div>

      {toast ? (
        <div className="toast" role="status" aria-live="polite">
          {toast}
        </div>
      ) : null}
    </div>
  );
}

/* ------------------------------------------------------------------ */

interface SampleFinalsViewProps {
  initialExamId: string | null;
  onFinish: (examId: string, answered: number, total: number) => void;
}

export function SampleFinalsView({ initialExamId, onFinish }: SampleFinalsViewProps) {
  const [activeId, setActiveId] = useState<string | null>(
    SAMPLE_FINALS.some((e) => e.id === initialExamId) ? initialExamId : null
  );
  const [lobbyNow] = useState(() => Date.now());
  const active = SAMPLE_FINALS.find((e) => e.id === activeId);

  if (active) {
    return (
      <ExamRunner
        key={active.id}
        exam={active}
        onBack={() => {
          setActiveId(null);
          window.scrollTo({ top: 0 });
        }}
        onFinish={onFinish}
      />
    );
  }

  return (
    <div>
      <header className="page-header">
        <div>
          <span className="eyebrow-code vermilion">EXAM-REALISTIC · WRITTEN ANSWERS · 120-MINUTE TIMER</span>
          <h1 className="page-title">Sample Finals A & B</h1>
          <p className="page-subtitle">
            Same format as Dr. Abdelaziz’s final: 4 multi-part questions (Q1 Research Validity & Methods · Q2 Case Studies · Q3 Central
            Tendency & Visual Data · Q4 Document Study). Mostly long and short written answers, with only a few MCQs. Everything auto-saves.
          </p>
        </div>
      </header>

      <div className="finals-grid">
        {SAMPLE_FINALS.map((exam) => {
          const saved = loadExam(exam);
          const parts = allParts(exam);
          const done = parts.filter((p) => isAnswered(p, saved.answers[p.id])).length;
          const writtenPts = parts.filter((p) => p.type !== 'mcq').reduce((s, p) => s + p.points, 0);
          const rem = remainingOf(saved, lobbyNow);
          return (
            <article key={exam.id} className="final-card">
              <span className="final-letter">{exam.letter}</span>
              <h2 className="exam-q-title">{exam.title}</h2>
              <p className="page-subtitle" style={{ marginBottom: 10 }}>
                {exam.subtitle}
              </p>
              <ul className="final-meta">
                {exam.questions.map((q) => (
                  <li key={q.id}>
                    <strong>Q{q.number}</strong> {q.area} — {q.title}
                  </li>
                ))}
              </ul>
              <p className="muted-mono" style={{ margin: '10px 0' }}>
                {examTotalPoints(exam)} pts · {writtenPts} pts written · {exam.minutes} min
                <br />
                Progress: {done}/{parts.length} parts · {fmtClock(rem)} left{saved.finishedAt ? ' · key revealed' : ''}
              </p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  setActiveId(exam.id);
                  window.scrollTo({ top: 0 });
                }}
              >
                <Play size={16} /> {done > 0 ? 'Continue' : 'Open'} Exam {exam.letter}
              </button>
            </article>
          );
        })}
      </div>

      <div className="note-panel note-panel-tinted" style={{ marginTop: 18 }}>
        <strong>How to use:</strong> press <em>Start</em> on the timer, write as you would on paper, then use <em>Download .md Grading Packet</em>{' '}
        or <em>Copy .md for AI Grading</em> and paste it into an AI chat. The packet includes the grader instructions, every chart’s exact
        numbers, your answers, and the model key, with the professor’s −0.5 validity deductions built in.
      </div>
    </div>
  );
}
