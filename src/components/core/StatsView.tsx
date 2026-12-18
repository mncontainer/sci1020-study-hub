import { useState } from 'react';
import { AlertTriangle, ArrowRight, CheckCircle2, HelpCircle, RefreshCw, XCircle } from 'lucide-react';
import { HISTOGRAM_OPTIONS, SEED_TABLE, STATS_KEY } from '../../data/examCore';
import { QUIZZES_UNIT_3 } from '../../data/quizzesUnit3';
import type { QuizQuestion } from '../../types/study';
import { VisualDiagram } from '../VisualDiagram';
import { SourceLine } from './Shared';

interface StatsViewProps {
  reviewed: boolean;
  onMarkReviewed: () => void;
  onDrill: () => void;
  onRecordAnswer: (questionId: string, isCorrect: boolean) => void;
}

const LETTERS = ['A', 'B', 'C', 'D'];
const OFFICIAL_QS: QuizQuestion[] = QUIZZES_UNIT_3.filter((q) => ['q-rev-1', 'q-rev-2', 'q-rev-3', 'q-rev-4', 'q-rev-5'].includes(q.id));

function OfficialQuiz({ onRecordAnswer }: { onRecordAnswer: StatsViewProps['onRecordAnswer'] }) {
  const [idx, setIdx] = useState(0);
  const [chosen, setChosen] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const q = OFFICIAL_QS[idx];

  const restart = () => {
    setIdx(0);
    setChosen(null);
    setScore(0);
    setDone(false);
  };

  if (done) {
    return (
      <div className="note-panel" style={{ textAlign: 'center' }}>
        <h3 style={{ marginBottom: '6px' }}>
          {score} / {OFFICIAL_QS.length} on the official quiz
        </h3>
        <p style={{ color: 'var(--ink-secondary)', marginBottom: '12px' }}>
          Remember: C · A · B · B · A (histogram with touching bars).
        </p>
        <button type="button" className="btn btn-primary" onClick={restart}>
          <RefreshCw size={15} /> Retake
        </button>
      </div>
    );
  }

  return (
    <div className="note-panel">
      <div className="row-wrap" style={{ justifyContent: 'space-between', marginBottom: '10px' }}>
        <span className="eyebrow-code amber" style={{ marginBottom: 0 }}>
          OFFICIAL Q{idx + 1} OF {OFFICIAL_QS.length}
        </span>
        <span className="muted-mono">Score {score}</span>
      </div>

      {q.stimulusTable ? (
        <div className="table-scroll" style={{ marginBottom: '10px' }}>
          <table className="notebook-table">
            <thead>
              <tr>
                {q.stimulusTable.headers.map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {q.stimulusTable.rows.map((r) => (
                <tr key={r[0]}>
                  {r.map((c) => (
                    <td key={c}>{c}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
      {q.diagram ? <VisualDiagram kind={q.diagram} /> : null}

      <h3 style={{ fontSize: '1.05rem', lineHeight: 1.45 }}>{q.prompt.replace(/^\[Official Stats Quiz Q\d\]\s*/, '')}</h3>
      <div className="option-list">
        {q.options.map((o, i) => {
          let cls = '';
          if (chosen !== null) {
            if (i === q.correctIndex) cls = 'correct';
            else if (i === chosen) cls = 'wrong';
          }
          return (
            <button
              key={o}
              type="button"
              className={`option-btn ${cls}`}
              disabled={chosen !== null}
              onClick={() => {
                setChosen(i);
                const ok = i === q.correctIndex;
                if (ok) setScore((s) => s + 1);
                onRecordAnswer(q.id, ok);
              }}
            >
              <span className="option-letter">{LETTERS[i]}</span>
              <span>{o}</span>
            </button>
          );
        })}
      </div>

      {chosen !== null ? (
        <div
          style={{
            marginTop: '14px',
            padding: '12px 14px',
            borderRadius: 'var(--radius-md)',
            background: chosen === q.correctIndex ? '#F0FDFA' : '#FFF7ED',
            border: `1.5px solid ${chosen === q.correctIndex ? '#5EEAD4' : '#FDBA74'}`,
          }}
        >
          <div className="row-wrap" style={{ fontWeight: 700, marginBottom: '4px' }}>
            {chosen === q.correctIndex ? (
              <CheckCircle2 size={17} color="var(--teal)" />
            ) : (
              <XCircle size={17} color="var(--danger)" />
            )}
            Correct answer: {LETTERS[q.correctIndex]}
          </div>
          <p style={{ fontSize: '0.9rem' }}>{q.explanation}</p>
          {q.professorNote ? (
            <p style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--vermilion-dark)', marginTop: '6px' }}>{q.professorNote}</p>
          ) : null}
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '10px' }}>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => {
                if (idx + 1 >= OFFICIAL_QS.length) setDone(true);
                else {
                  setIdx(idx + 1);
                  setChosen(null);
                }
              }}
            >
              {idx + 1 >= OFFICIAL_QS.length ? 'See score' : 'Next'} <ArrowRight size={14} />
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

const BASE_INCOMES = [45, 52, 58, 61, 66, 70, 75];
const EXECS = [3000, 5000];

function OutlierDemo() {
  const [withExecs, setWithExecs] = useState(false);
  const data = withExecs ? [...BASE_INCOMES, ...EXECS] : BASE_INCOMES;
  const sorted = [...data].sort((a, b) => a - b);
  const mean = data.reduce((a, b) => a + b, 0) / data.length;
  const mid = Math.floor(sorted.length / 2);
  const median = sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
  const fmt = (k: number) => (k >= 1000 ? `$${(k / 1000).toFixed(2)}M` : `$${Math.round(k)}k`);

  return (
    <div className="note-panel">
      <div className="row-wrap" style={{ justifyContent: 'space-between', marginBottom: '10px' }}>
        <strong>Quiz Q3 in action — household incomes</strong>
        <button type="button" className={`btn btn-sm ${withExecs ? 'btn-amber' : ''}`} onClick={() => setWithExecs((v) => !v)}>
          {withExecs ? 'Remove' : 'Add'} 2 tech executives
        </button>
      </div>
      <div className="row-wrap" style={{ marginBottom: '12px' }}>
        {sorted.map((v, i) => (
          <span
            key={`${v}-${i}`}
            className="chip"
            style={v >= 1000 ? { borderColor: 'var(--danger)', color: 'var(--danger)' } : undefined}
          >
            {fmt(v)}
          </span>
        ))}
      </div>
      <div className="grid-2" style={{ gap: '10px' }}>
        <div className="note-panel-tinted" style={{ padding: '10px 14px' }}>
          <div className="muted-mono">MEAN</div>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.3rem', color: withExecs ? 'var(--danger)' : undefined }}>
            {fmt(mean)}
          </div>
          {withExecs ? <div style={{ fontSize: '0.8rem' }}>Pulled up by outliers — not "typical".</div> : null}
        </div>
        <div className="note-panel-tinted" style={{ padding: '10px 14px' }}>
          <div className="muted-mono">MEDIAN</div>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.3rem', color: 'var(--teal-dark)' }}>
            {fmt(median)}
          </div>
          {withExecs ? <div style={{ fontSize: '0.8rem' }}>Barely moves → best for skewed data.</div> : null}
        </div>
      </div>
    </div>
  );
}

export function StatsView({ reviewed, onMarkReviewed, onDrill, onRecordAnswer }: StatsViewProps) {
  return (
    <div>
      <header className="page-header">
        <div>
          <span className="eyebrow-code amber">EXAM AREA 3 · CENTRAL TENDENCY STATISTICS</span>
          <h1 className="page-title">Official Stats Quiz — corrected key</h1>
          <p className="page-subtitle">
            Prof. Youssef’s ungraded Canvas review quiz, answered the way his written feedback says.
          </p>
          <div style={{ marginTop: '8px' }}>
            <SourceLine ids={['stats-quiz']} />
          </div>
        </div>
        <div className="row-wrap">
          <button type="button" className="btn btn-amber" onClick={onDrill}>
            <HelpCircle size={16} /> Drill stats Qs
          </button>
          <button type="button" className={`btn ${reviewed ? 'btn-teal' : ''}`} onClick={onMarkReviewed}>
            <CheckCircle2 size={16} /> {reviewed ? 'Reviewed' : 'Mark reviewed'}
          </button>
        </div>
      </header>

      <section className="section-block">
        <div className="alert-strip" style={{ marginBottom: '14px' }}>
          <AlertTriangle size={20} style={{ flexShrink: 0 }} />
          <span>
            <strong>Canvas auto-graded Q1, Q3 and Q4 wrong</strong> (it defaulted to option A). Ignore the Canvas
            checkmarks — use the professor’s feedback answers below.
          </span>
        </div>
        <div className="table-scroll">
          <table className="notebook-table">
            <thead>
              <tr>
                <th style={{ width: '48px' }}>Q</th>
                <th>Topic</th>
                <th>Canvas said</th>
                <th>Correct</th>
                <th>Why</th>
              </tr>
            </thead>
            <tbody>
              {STATS_KEY.map((r) => (
                <tr key={r.q}>
                  <td>Q{r.q}</td>
                  <td>{r.topic}</td>
                  <td>{r.canvasDefault ? <span className="key-wrong">{r.canvasDefault}</span> : <span className="muted-mono">—</span>}</td>
                  <td>
                    <span className="key-correct">{r.correct}</span>
                  </td>
                  <td>{r.why}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section-block">
        <h2 className="section-heading">Take the official 5 questions</h2>
        <OfficialQuiz onRecordAnswer={onRecordAnswer} />
      </section>

      <section className="section-block">
        <h2 className="section-heading">Q5 — the seed histogram</h2>
        <VisualDiagram kind="seed-histogram-options" caption="Official answer: Option A — ordered intervals, frequency on y, touching bars." />
        <div className="grid-2">
          <div className="stack">
            <div className="table-scroll">
              <table className="notebook-table">
                <thead>
                  <tr>
                    {SEED_TABLE.headers.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {SEED_TABLE.rows.map((r) => (
                    <tr key={r[0]}>
                      <td>{r[0]}</td>
                      <td>{r[1]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ol className="tight-list">
              <li>
                <strong>x-axis:</strong> Germination time (days). <strong>y-axis:</strong> number of seeds.
              </li>
              <li>
                <strong>Order:</strong> 1–3, 4–6, 7–9, 10–12 → heights 4, 11, 9, 6.
              </li>
              <li>
                <strong>Bars touch:</strong> time is continuous, grouped into consecutive intervals.
              </li>
            </ol>
            <div className="stack" style={{ gap: '6px' }}>
              {HISTOGRAM_OPTIONS.map((o) => (
                <div key={o.option} className="row-wrap" style={{ flexWrap: 'nowrap', alignItems: 'flex-start', fontSize: '0.86rem' }}>
                  <span className={o.verdict === 'Correct' ? 'key-correct' : 'key-wrong'} style={{ minWidth: '22px' }}>
                    {o.option}
                  </span>
                  <span>{o.reason}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-block" style={{ marginBottom: 0 }}>
        <h2 className="section-heading">Central tendency in 60 seconds</h2>
        <div className="grid-2">
          <div className="stack">
            <div className="table-scroll">
              <table className="notebook-table">
                <thead>
                  <tr>
                    <th>Measure</th>
                    <th>Definition</th>
                    <th>Use when</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Mean</td>
                    <td>Arithmetic average (sum ÷ count)</td>
                    <td>Symmetric data, no outliers</td>
                  </tr>
                  <tr>
                    <td>Median</td>
                    <td>Middle value when ordered</td>
                    <td>Skewed data / outliers (incomes)</td>
                  </tr>
                  <tr>
                    <td>Mode</td>
                    <td>Most frequent value</td>
                    <td>Most common category / value</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="note-panel-tinted">
              <div className="fullmarks-label" style={{ marginBottom: '4px' }}>
                P-VALUES (Q1 + Q4)
              </div>
              <ul className="tight-list">
                <li>
                  <strong>p &lt; 0.05</strong>: data this extreme would occur &lt; 5% of the time <em>if H₀ were true</em> → reject H₀.
                </li>
                <li>
                  <strong>p = 0.02</strong>: unlikely due to chance alone at the 0.05 level.
                </li>
                <li>
                  ✗ Not “5% chance the hypothesis is true”. ✗ Not “large / practically important effect”. ✗ Never “H₀ proven impossible”.
                </li>
              </ul>
            </div>
          </div>
          <OutlierDemo />
        </div>
      </section>
    </div>
  );
}
