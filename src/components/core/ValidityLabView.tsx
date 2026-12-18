import { useState } from 'react';
import { CheckCircle2, Eye, EyeOff, HelpCircle } from 'lucide-react';
import { POINT_SAVERS, VALIDITY_EXERCISES, VALIDITY_FRAMEWORK } from '../../data/examCore';
import { PointSaversPanel, RatingPill, SourceLine } from './Shared';

interface ValidityLabViewProps {
  checklist: string[];
  reviewed: boolean;
  onToggleChecklist: (id: string) => void;
  onMarkReviewed: () => void;
  onDrill: () => void;
}

/** Schematic redraw of the jewelweed rash-severity graph described in Exercise 4. */
function JewelweedGraph() {
  // severity (0–10) by day 1..10
  const treat = [6, 5.2, 5.4, 6.4, 7, 7.3, 7.6, 6.2, 4.6, 3.8];
  const water = [6, 5.9, 6.1, 6.6, 6.9, 6.8, 6.3, 5.6, 4.7, 3.9];
  const x = (d: number) => 40 + (d - 1) * 50;
  const y = (s: number) => 200 - s * 15;
  const path = (arr: number[]) => arr.map((v, i) => `${i === 0 ? 'M' : 'L'}${x(i + 1)},${y(v)}`).join(' ');
  return (
    <figure className="diagram-frame" style={{ margin: 0 }}>
      <svg viewBox="0 0 520 236" className="diagram-svg" role="img" aria-label="Schematic rash severity graph">
        <line x1="40" y1="200" x2="500" y2="200" stroke="#182026" strokeWidth="1.5" />
        <line x1="40" y1="50" x2="40" y2="200" stroke="#182026" strokeWidth="1.5" />
        {Array.from({ length: 10 }).map((_, i) => (
          <text key={i} x={x(i + 1)} y="215" fontSize="10" textAnchor="middle" fill="#6c7781">
            {i + 1}
          </text>
        ))}
        <text x="270" y="230" fontSize="10" textAnchor="middle" fill="#434e58">
          Day
        </text>
        <text x="14" y="125" fontSize="10" fill="#434e58" transform="rotate(-90 14 125)" textAnchor="middle">
          Rash severity
        </text>
        <rect x={x(2) - 18} y="52" width="86" height="148" fill="#ccfbf1" opacity="0.5" />
        <rect x={x(7) - 18} y="52" width="36" height="148" fill="#fee2e2" opacity="0.7" />
        <path d={path(water)} fill="none" stroke="#6c7781" strokeWidth="2.5" strokeDasharray="6 4" />
        <path d={path(treat)} fill="none" stroke="#c2410c" strokeWidth="3" />
        <text x={x(2.5)} y="64" fontSize="10" fill="#115e59" textAnchor="middle">
          slightly better
        </text>
        <text x={x(7)} y="64" fontSize="10" fill="#b91c1c" textAnchor="middle">
          worse
        </text>
        <text x={x(9.4)} y={y(5.6)} fontSize="10" fill="#434e58" textAnchor="middle">
          converge
        </text>
        <line x1="50" y1="18" x2="74" y2="18" stroke="#c2410c" strokeWidth="3" />
        <text x="80" y="22" fontSize="11" fill="#182026">
          Jewelweed arm
        </text>
        <line x1="180" y1="18" x2="204" y2="18" stroke="#6c7781" strokeWidth="2.5" strokeDasharray="6 4" />
        <text x="210" y="22" fontSize="11" fill="#182026">
          Water arm
        </text>
      </svg>
      <figcaption className="diagram-caption">
        Schematic redraw from the assignment’s description — the data do not support “efficient treatment”.
      </figcaption>
    </figure>
  );
}

export function ValidityLabView({ checklist, reviewed, onToggleChecklist, onMarkReviewed, onDrill }: ValidityLabViewProps) {
  const [exId, setExId] = useState<string>('ex-2');
  const [selfTest, setSelfTest] = useState<boolean>(false);
  const [revealed, setRevealed] = useState<string[]>([]);
  const ex = VALIDITY_EXERCISES.find((e) => e.id === exId) ?? VALIDITY_EXERCISES[0];

  const toggleSelfTest = () => {
    setSelfTest((s) => !s);
    setRevealed([]);
  };

  return (
    <div>
      <header className="page-header">
        <div>
          <span className="eyebrow-code">EXAM AREAS 1 + 4 · RESEARCH VALIDITY · DOCUMENT STUDY</span>
          <h1 className="page-title">Validity Lab</h1>
          <p className="page-subtitle">
            Your graded Validity Assignment is the model for the document-study question. Learn the 4 types, the
            professor’s deductions, then the 4 exercises.
          </p>
          <div style={{ marginTop: '8px' }}>
            <SourceLine ids={['validity-assign']} />
          </div>
        </div>
        <div className="row-wrap">
          <button type="button" className="btn btn-amber" onClick={onDrill}>
            <HelpCircle size={16} /> Drill 10 validity Qs
          </button>
          <button type="button" className={`btn ${reviewed ? 'btn-teal' : ''}`} onClick={onMarkReviewed}>
            <CheckCircle2 size={16} /> {reviewed ? 'Reviewed' : 'Mark reviewed'}
          </button>
        </div>
      </header>

      <section className="section-block">
        <PointSaversPanel checked={checklist} onToggle={onToggleChecklist} />
      </section>

      <section className="section-block">
        <h2 className="section-heading">The 4 validity types</h2>
        <div className="table-scroll">
          <table className="notebook-table">
            <thead>
              <tr>
                <th style={{ width: '16%' }}>Validity</th>
                <th style={{ width: '34%' }}>Core question</th>
                <th>What to check (threats)</th>
              </tr>
            </thead>
            <tbody>
              {VALIDITY_FRAMEWORK.map((r) => (
                <tr key={r.type}>
                  <td>{r.type}</td>
                  <td>{r.question}</td>
                  <td>{r.threats}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section-block">
        <div className="row-wrap" style={{ justifyContent: 'space-between', marginBottom: '14px' }}>
          <h2 className="section-heading" style={{ marginBottom: 0 }}>
            The 4 exercises
          </h2>
          <button type="button" className="btn btn-sm" onClick={toggleSelfTest}>
            {selfTest ? <Eye size={14} /> : <EyeOff size={14} />}
            {selfTest ? 'Show all answers' : 'Self-test: hide answers'}
          </button>
        </div>

        <div className="segmented" role="tablist" style={{ marginBottom: '14px' }}>
          {VALIDITY_EXERCISES.map((e) => (
            <button
              key={e.id}
              type="button"
              role="tab"
              aria-selected={e.id === exId}
              className={e.id === exId ? 'active' : ''}
              onClick={() => {
                setExId(e.id);
                setRevealed([]);
              }}
            >
              Ex {e.number}
              <span className="muted-mono" style={{ marginLeft: '6px' }}>
                {e.title.split(' ')[0]}
              </span>
            </button>
          ))}
        </div>

        <div className="note-panel" style={{ marginBottom: '14px' }}>
          <div className="row-wrap" style={{ justifyContent: 'space-between', marginBottom: '8px' }}>
            <h3 style={{ fontSize: '1.15rem' }}>
              Exercise {ex.number}: {ex.title}
            </h3>
            {ex.graded ? (
              <span className="eyebrow-code vermilion" style={{ marginBottom: 0 }}>
                GRADED · PROFESSOR FEEDBACK
              </span>
            ) : (
              <span className="eyebrow-code teal" style={{ marginBottom: 0 }}>
                MODEL ANSWER · NO GRADED FEEDBACK RECORDED
              </span>
            )}
          </div>
          <ul className="tight-list">
            {ex.facts.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>

        {ex.id === 'ex-4' ? (
          <div style={{ marginBottom: '14px' }}>
            <JewelweedGraph />
          </div>
        ) : null}

        <div className="verdict-grid">
          {ex.verdicts.map((v) => {
            const key = `${ex.id}-${v.type}`;
            const hidden = selfTest && !revealed.includes(key);
            return (
              <article key={key} className={`verdict-card ${v.deduction ? 'lost' : ''}`}>
                <div className="row-wrap" style={{ justifyContent: 'space-between' }}>
                  <span className="vtype">{v.type}</span>
                  {hidden ? <span className="muted-mono">rating?</span> : <RatingPill rating={v.rating} />}
                </div>

                {hidden ? (
                  <button
                    type="button"
                    className="btn btn-sm"
                    onClick={() => setRevealed((r) => [...r, key])}
                    style={{ alignSelf: 'flex-start' }}
                  >
                    <Eye size={14} /> Reveal full-marks answer
                  </button>
                ) : (
                  <>
                    {v.submitted ? (
                      <div className="submitted-line">
                        <strong>Submitted:</strong> {v.submitted}
                      </div>
                    ) : null}
                    {v.deduction ? (
                      <div className="deduction-line">✗ {v.deduction}</div>
                    ) : v.submitted ? (
                      <div className="muted-mono" style={{ color: 'var(--teal-dark)' }}>
                        ✓ No deduction
                      </div>
                    ) : null}
                    <div>
                      <div className="fullmarks-label">FULL-MARKS ANSWER</div>
                      <ul className="tight-list" style={{ fontSize: '0.86rem', marginTop: '4px' }}>
                        {v.fullMarks.map((f) => (
                          <li key={f}>{f}</li>
                        ))}
                      </ul>
                    </div>
                    {v.deduction && v.rating === 'Strong' ? (
                      <div className="muted-mono">Points were lost for missing weaknesses — not for the rating.</div>
                    ) : null}
                  </>
                )}
              </article>
            );
          })}
        </div>
      </section>

      <section className="section-block" style={{ marginBottom: 0 }}>
        <h2 className="section-heading">Deduction summary (−2.0 total)</h2>
        <div className="table-scroll">
          <table className="notebook-table">
            <thead>
              <tr>
                <th>Where</th>
                <th>Validity</th>
                <th>Penalty</th>
                <th>Always include on the final</th>
              </tr>
            </thead>
            <tbody>
              {POINT_SAVERS.map((p) => (
                <tr key={p.id}>
                  <td>{p.lostOn.split(' · ').slice(0, 2).join(' · ')}</td>
                  <td>{p.validity}</td>
                  <td style={{ color: 'var(--danger)', fontWeight: 700 }}>−0.5</td>
                  <td>{p.rule}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
