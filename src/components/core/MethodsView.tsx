import { useMemo, useState } from 'react';
import { CheckCircle2, HelpCircle, Zap } from 'lucide-react';
import {
  CORRELATION_BANDS,
  CORRELATION_PAIRS,
  NICOTINE_SETUPS,
  RESEARCH_METHODS,
} from '../../data/examCore';
import { SourceLine } from './Shared';

interface MethodsViewProps {
  reviewed: boolean;
  onMarkReviewed: () => void;
  onDrill: () => void;
}

const SPOT_DRILL = [
  { scenario: 'Researchers record the hunting habits of falcons in the wild.', answer: 'Naturalistic observation' },
  { scenario: 'Half the group gets nicotine patches, half get fake patches; cognition is retested.', answer: 'Experimental' },
  { scenario: 'Questionnaires ask 1,000 voters about their political views.', answer: 'Survey' },
  { scenario: 'Researchers check whether class row number goes with GPA, without changing anything.', answer: 'Correlation' },
  { scenario: 'An in-depth record of one patient’s life and symptoms.', answer: 'Case study' },
  { scenario: 'Timing drivers leaving mall parking spots without them knowing.', answer: 'Naturalistic observation' },
];

// Deterministic pseudo-random normal-ish values for the scatter plot.
function seeded(n: number, seed: number) {
  const out: number[] = [];
  let s = seed;
  for (let i = 0; i < n; i++) {
    let sum = 0;
    for (let k = 0; k < 4; k++) {
      s = (s * 9301 + 49297) % 233280;
      sum += s / 233280;
    }
    out.push((sum - 2) * 1.7);
  }
  return out;
}

const XS = seeded(46, 7);
const NOISE = seeded(46, 91);

function bandFor(r: number) {
  if (r < 0.25) return CORRELATION_BANDS[0];
  if (r < 0.75) return CORRELATION_BANDS[1];
  return CORRELATION_BANDS[2];
}

function CorrelationExplorer() {
  const [degree, setDegree] = useState<number>(0.6);
  const [positive, setPositive] = useState<boolean>(true);
  const band = bandFor(degree);
  const r = positive ? degree : -degree;

  const points = useMemo(
    () =>
      XS.map((x, i) => {
        const y = r * x + Math.sqrt(Math.max(0, 1 - r * r)) * NOISE[i];
        return { x: 150 + x * 55, y: 110 - y * 40 };
      }),
    [r]
  );

  return (
    <div className="grid-2">
      <div className="diagram-frame" style={{ margin: 0 }}>
        <svg viewBox="0 0 300 220" className="diagram-svg" role="img" aria-label={`Scatter plot with correlation ${r.toFixed(2)}`}>
          <line x1="20" y1="200" x2="290" y2="200" stroke="#182026" strokeWidth="1.5" />
          <line x1="20" y1="10" x2="20" y2="200" stroke="#182026" strokeWidth="1.5" />
          {points.map((p, i) => (
            <circle
              key={i}
              cx={Math.min(285, Math.max(25, p.x))}
              cy={Math.min(195, Math.max(14, p.y))}
              r="4"
              fill={positive ? '#1d4ed8' : '#c2410c'}
              opacity="0.75"
            />
          ))}
          <text x="155" y="216" fontSize="10" textAnchor="middle" fill="#434e58">
            Variable X
          </text>
          <text x="10" y="105" fontSize="10" textAnchor="middle" fill="#434e58" transform="rotate(-90 10 105)">
            Variable Y
          </text>
        </svg>
      </div>

      <div className="stack">
        <div>
          <div className="row-wrap" style={{ justifyContent: 'space-between' }}>
            <strong>Degree: {degree.toFixed(2)}</strong>
            <span className="rating-pill" style={{ background: band.color, color: 'var(--ink-primary)' }}>
              {band.label} degree
            </span>
          </div>
          <input
            className="corr-slider"
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={degree}
            onChange={(e) => setDegree(Number(e.target.value))}
            aria-label="Correlation degree"
          />
        </div>

        <div className="corr-scale" aria-hidden="true">
          {CORRELATION_BANDS.map((b) => (
            <div key={b.label} style={{ width: `${(b.max - b.min) * 100}%`, background: b.color }}>
              {b.label} {b.range}
            </div>
          ))}
          <span className="corr-marker" style={{ left: `calc(${degree * 100}% - 1.5px)` }} />
        </div>

        <div className="segmented">
          <button type="button" className={positive ? 'active' : ''} onClick={() => setPositive(true)}>
            Positive direction ↗
          </button>
          <button type="button" className={!positive ? 'active' : ''} onClick={() => setPositive(false)}>
            Negative direction ↘
          </button>
        </div>

        <ul className="tight-list">
          <li>
            <strong>Degree</strong> (0 → 1) = how tightly points follow the pattern. 0 = none, 1 = perfect.
          </li>
          <li>
            <strong>Higher degree = more certain prediction.</strong> Still never causation.
          </li>
          <li>
            <strong>Direction</strong>: positive (both rise) or negative (one rises, other falls).
          </li>
        </ul>
      </div>
    </div>
  );
}

export function MethodsView({ reviewed, onMarkReviewed, onDrill }: MethodsViewProps) {
  return (
    <div>
      <header className="page-header">
        <div>
          <span className="eyebrow-code">EXAM AREA 1 · RESEARCH METHODS</span>
          <h1 className="page-title">Research Methods — fast ID</h1>
          <p className="page-subtitle">Five methods, the causation boundary, the nicotine setups, and correlation degrees.</p>
          <div style={{ marginTop: '8px' }}>
            <SourceLine ids={['fady-methods']} />
          </div>
        </div>
        <div className="row-wrap">
          <button type="button" className="btn btn-amber" onClick={onDrill}>
            <HelpCircle size={16} /> Drill 10 methods Qs
          </button>
          <button type="button" className={`btn ${reviewed ? 'btn-teal' : ''}`} onClick={onMarkReviewed}>
            <CheckCircle2 size={16} /> {reviewed ? 'Reviewed' : 'Mark reviewed'}
          </button>
        </div>
      </header>

      <section className="section-block">
        <div className="causal-banner">
          <Zap size={22} color="#fde68a" />
          <span style={{ fontSize: '0.98rem' }}>
            <strong>The causation boundary:</strong> only the <strong>Experimental</strong> method establishes cause &
            effect. Naturalistic observation, correlation, survey and case study only <em>describe</em>.
          </span>
        </div>
      </section>

      <section className="section-block">
        <h2 className="section-heading">The 5 methods</h2>
        <div className="method-grid">
          {RESEARCH_METHODS.map((m) => (
            <article key={m.id} className={`method-card ${m.causal ? 'causal' : ''}`}>
              <div className="row-wrap" style={{ justifyContent: 'space-between' }}>
                <h3 style={{ fontSize: '1.06rem' }}>{m.name}</h3>
                <span
                  className="rating-pill"
                  style={m.causal ? { color: 'var(--teal-dark)', background: 'var(--teal-wash)' } : { color: 'var(--ink-muted)' }}
                >
                  {m.causal ? 'Cause & effect ✓' : 'Descriptive'}
                </span>
              </div>
              <div className="method-spot">Spot it: {m.spotIt}</div>
              <div className="pc-cols">
                <div>
                  <h4 style={{ color: 'var(--teal-dark)' }}>PROS</h4>
                  <ul>
                    {m.pros.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 style={{ color: 'var(--danger)' }}>CONS</h4>
                  <ul>
                    {m.cons.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="muted-mono">e.g. {m.example}</div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block">
        <h2 className="section-heading">Nicotine & cognitive performance — 3 setups</h2>
        <p style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)', marginBottom: '14px' }}>
          IV = nicotine · DV = cognitive performance. Which setup is most reliable?
        </p>
        <div className="grid-2" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))' }}>
          {NICOTINE_SETUPS.map((s) => (
            <article key={s.id} className={`setup-card ${s.rank === 1 ? 'best' : ''}`}>
              <span className="rank-badge">{s.rank === 1 ? 'MOST RELIABLE' : s.rank === 3 ? 'WEAKEST' : 'BETTER'}</span>
              <h3 style={{ fontSize: '1rem', marginBottom: '2px' }}>
                {s.label} · {s.tag}
              </h3>
              <p style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)', marginBottom: '8px' }}>{s.design}</p>
              <p style={{ fontSize: '0.86rem', fontWeight: 600 }}>{s.verdict}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block">
        <h2 className="section-heading">Correlation: degree & direction</h2>
        <CorrelationExplorer />
        <div className="table-scroll" style={{ marginTop: '14px' }}>
          <table className="notebook-table">
            <thead>
              <tr>
                <th>Variable pair (from handout)</th>
                <th>Direction</th>
                <th>Note</th>
              </tr>
            </thead>
            <tbody>
              {CORRELATION_PAIRS.map((p) => (
                <tr key={p.pair}>
                  <td>{p.pair}</td>
                  <td>{p.direction}</td>
                  <td>{p.note} · correlation, not causation</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section-block" style={{ marginBottom: 0 }}>
        <h2 className="section-heading">Spot the method (tap to check)</h2>
        <div className="stack" style={{ gap: '8px' }}>
          {SPOT_DRILL.map((d) => (
            <details key={d.scenario} className="reveal">
              <summary>{d.scenario}</summary>
              <div className="reveal-body">
                <strong>{d.answer}</strong>
              </div>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
