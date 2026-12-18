import { useState } from 'react';
import { ArrowRight, CheckCircle2, HelpCircle } from 'lucide-react';
import { PARKING_EXAM_LINES, PARKING_SETUP, PARKING_STAGES } from '../../data/examCore';
import { MASTER_CASE_STUDIES } from '../../data/courseOverview';
import { BarList, SourceLine, TierBadge } from './Shared';

interface CaseStudiesViewProps {
  reviewed: boolean;
  onMarkReviewed: () => void;
  onDrill: () => void;
  onOpenLecture: (fileId: string) => void;
}

const STAGE_COLORS: Record<string, string> = {
  teal: 'var(--teal)',
  cobalt: 'var(--cobalt)',
  amber: 'var(--amber-bright)',
};

const CASE_QUESTIONS = [
  {
    q: 'Part I — Research question & hypothesis?',
    a: 'Does another car waiting change how long drivers take to leave a spot? Lisa’s hypothesis: drivers leave slower (territorial defense). Prediction: longer departure times when a car is waiting.',
  },
  {
    q: 'Part II — Which method, and how does it test the hypothesis?',
    a: 'Naturalistic observation. Compare departure times of drivers with vs. without a waiting car, in a real setting, without interfering.',
  },
  {
    q: 'Part III — Do the data support the hypothesis? Weakness?',
    a: 'Yes: 39.03 s vs 32.15 s. Weakness: no control over the waiting car (type, driver behavior) or other factors → cannot conclude cause.',
  },
  {
    q: 'Part III — Additional effect found?',
    a: 'Drivers with passengers took longer (37.45 s) than solo drivers (30.64 s).',
  },
  {
    q: 'Part IV — What made it an experiment?',
    a: 'The researchers manipulated the IV — their own car created no / low / high intrusion, in low- or high-status cars — and measured seconds to leave (DV).',
  },
  {
    q: 'Part V — What did they find?',
    a: 'High 42.75 s > low 30.80 s > none 26.45 s. More intrusion → slower. No significant effect of car status.',
  },
  {
    q: 'Part VI — What do people think vs. do?',
    a: 'With a quiet waiting car people say they’d leave faster (own 1.87, others 2.83 — below the "no effect" 4), yet they actually left slower. Only honking moves ratings above 4. Self-report ≠ behavior.',
  },
  {
    q: 'Part VI — Beyond parking?',
    a: 'Territorial behavior in other shared spaces: e.g., lingering at an ATM, phone booth, or table when someone is waiting.',
  },
];

export function CaseStudiesView({ reviewed, onMarkReviewed, onDrill, onOpenLecture }: CaseStudiesViewProps) {
  const [stageId, setStageId] = useState<string>(PARKING_STAGES[0].id);
  const stage = PARKING_STAGES.find((s) => s.id === stageId) ?? PARKING_STAGES[0];
  const maxVal = stage.results[0].unit === 's' ? 45 : 7;

  return (
    <div>
      <header className="page-header">
        <div>
          <span className="eyebrow-code teal">EXAM AREA 2 · CASE STUDIES SEEN IN CLASS</span>
          <h1 className="page-title">The Great Parking Debate</h1>
          <p className="page-subtitle">
            The anchor case: one question, three methods in a chain — each fixing the last one’s weakness.
          </p>
          <div style={{ marginTop: '8px' }}>
            <SourceLine ids={['parking-case']} />
          </div>
        </div>
        <div className="row-wrap">
          <button type="button" className="btn btn-amber" onClick={onDrill}>
            <HelpCircle size={16} /> Drill 8 parking Qs
          </button>
          <button type="button" className={`btn ${reviewed ? 'btn-teal' : ''}`} onClick={onMarkReviewed}>
            <CheckCircle2 size={16} /> {reviewed ? 'Reviewed' : 'Mark reviewed'}
          </button>
        </div>
      </header>

      <section className="section-block">
        <div className="tldr-sticky">
          <div style={{ fontWeight: 700, marginBottom: '6px' }}>Part I — {PARKING_SETUP.question}</div>
          <div className="grid-2" style={{ gap: '8px' }}>
            <div style={{ fontSize: '0.9rem' }}>🚗 {PARKING_SETUP.lisa}</div>
            <div style={{ fontSize: '0.9rem' }}>🙂 {PARKING_SETUP.katelyn}</div>
          </div>
        </div>
      </section>

      <section className="section-block">
        <h2 className="section-heading">The 3-method chain (tap a stage)</h2>
        <div className="chain" style={{ marginBottom: '16px' }}>
          {PARKING_STAGES.map((s, i) => (
            <FragmentStep
              key={s.id}
              active={s.id === stageId}
              parts={s.parts}
              method={s.method}
              last={i === PARKING_STAGES.length - 1}
              onClick={() => setStageId(s.id)}
            />
          ))}
        </div>

        <div className="note-panel" style={{ borderTop: `4px solid ${STAGE_COLORS[stage.color]}` }}>
          <div className="row-wrap" style={{ justifyContent: 'space-between', marginBottom: '10px' }}>
            <h3 style={{ fontSize: '1.15rem' }}>
              {stage.parts}: {stage.method}
            </h3>
          </div>
          <div className="grid-2">
            <div>
              <div className="fullmarks-label" style={{ color: 'var(--ink-secondary)', marginBottom: '4px' }}>
                DESIGN
              </div>
              <ul className="tight-list">
                {stage.design.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>
            <div>
              <div className="fullmarks-label" style={{ color: 'var(--ink-secondary)', marginBottom: '8px' }}>
                RESULTS {stage.results[0].unit === 's' ? '(avg. seconds to leave)' : '(1 shorter · 4 no effect · 7 longer)'}
              </div>
              <BarList rows={stage.results} max={maxVal} color={STAGE_COLORS[stage.color]} />
              <p style={{ fontSize: '0.86rem', marginTop: '10px', fontWeight: 600 }}>{stage.resultsNote}</p>
            </div>
          </div>
          <div className="grid-2" style={{ marginTop: '14px' }}>
            <div className="note-panel-tinted" style={{ padding: '12px 14px' }}>
              <div className="fullmarks-label">TAKEAWAY</div>
              <p style={{ fontSize: '0.88rem' }}>{stage.takeaway}</p>
            </div>
            <div className="trap-box" style={{ padding: '12px 14px' }}>
              <div className="fullmarks-label" style={{ color: 'var(--danger)' }}>
                WEAKNESS
              </div>
              <p style={{ fontSize: '0.88rem' }}>{stage.weakness}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-block">
        <h2 className="section-heading">Lines to write on the exam</h2>
        <ul className="tight-list" style={{ fontSize: '0.93rem' }}>
          {PARKING_EXAM_LINES.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
        <p className="muted-mono" style={{ marginTop: '8px' }}>
          Source study: {PARKING_SETUP.reference}
        </p>
      </section>

      <section className="section-block">
        <h2 className="section-heading">The case’s own questions (tap to check)</h2>
        <div className="stack" style={{ gap: '8px' }}>
          {CASE_QUESTIONS.map((c) => (
            <details key={c.q} className="reveal">
              <summary>{c.q}</summary>
              <div className="reveal-body">{c.a}</div>
            </details>
          ))}
        </div>
      </section>

      <section className="section-block" style={{ marginBottom: 0 }}>
        <div className="row-wrap" style={{ marginBottom: '10px' }}>
          <h2 className="section-heading" style={{ marginBottom: 0 }}>
            Other cases seen in class
          </h2>
          <TierBadge tier={2} />
        </div>
        <p className="muted-mono" style={{ marginBottom: '10px' }}>
          From the lecture slides — one-line takeaways for quick recall.
        </p>
        <div className="table-scroll">
          <table className="notebook-table">
            <thead>
              <tr>
                <th style={{ width: '30%' }}>Case</th>
                <th>Exam takeaway</th>
                <th style={{ width: '90px' }}>Slides</th>
              </tr>
            </thead>
            <tbody>
              {MASTER_CASE_STUDIES.map((cs) => (
                <tr key={cs.id}>
                  <td>{cs.title}</td>
                  <td>{cs.coreTakeaway}</td>
                  <td>
                    <button
                      type="button"
                      className="chip"
                      style={{ fontSize: '0.72rem', padding: '3px 8px' }}
                      onClick={() => onOpenLecture(cs.fileId)}
                    >
                      {cs.fileCode}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function FragmentStep({
  active,
  parts,
  method,
  last,
  onClick,
}: {
  active: boolean;
  parts: string;
  method: string;
  last: boolean;
  onClick: () => void;
}) {
  return (
    <>
      <button type="button" className={`chain-step ${active ? 'active' : ''}`} onClick={onClick} aria-pressed={active}>
        <span className="muted-mono">{parts}</span>
        <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1rem' }}>
          {method}
        </span>
      </button>
      {!last ? (
        <span className="chain-arrow" aria-hidden="true">
          <ArrowRight size={20} />
        </span>
      ) : null}
    </>
  );
}
