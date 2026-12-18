import { Check, ShieldAlert } from 'lucide-react';
import { ANSWER_FORMULA, CORE_SOURCE_BY_ID, POINT_SAVERS } from '../../data/examCore';
import type { Rating } from '../../data/examCore';

export function RatingPill({ rating }: { rating: Rating }) {
  return <span className={`rating-pill ${rating.toLowerCase()}`}>{rating}</span>;
}

export function TierBadge({ tier }: { tier: 1 | 2 | 3 }) {
  const cls = tier === 2 ? 't2' : tier === 3 ? 't3' : '';
  return <span className={`tier-badge ${cls}`}>Tier {tier}</span>;
}

export function SourceLine({ ids }: { ids: string[] }) {
  return (
    <div className="row-wrap">
      {ids.map((id) => {
        const s = CORE_SOURCE_BY_ID[id];
        if (!s) return null;
        return (
          <span key={id} className="muted-mono" title={s.driveFileName}>
            📄 {s.driveFileName}
          </span>
        );
      })}
    </div>
  );
}

interface PointSaversPanelProps {
  checked: string[];
  onToggle: (id: string) => void;
  compact?: boolean;
}

/** The professor's exact deductions — shown prominently on Home and in the Validity Lab. */
export function PointSaversPanel({ checked, onToggle, compact }: PointSaversPanelProps) {
  const doneCount = POINT_SAVERS.filter((p) => checked.includes(p.id)).length;
  return (
    <section className="savers-box" aria-labelledby="savers-title">
      <h2 id="savers-title" className="savers-title">
        <ShieldAlert size={24} />
        <span>How Not to Lose Points — Professor’s Exact Deductions</span>
      </h2>
      <p style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>
        All −2.0 on the Validity Assignment came from <strong>leaving out a weakness or a reason</strong>. Every
        validity answer needs a rating (strong / moderate / weak) plus strengths <em>and</em> weaknesses.{' '}
        <span className="muted-mono">
          {doneCount}/{POINT_SAVERS.length} memorized
        </span>
      </p>

      <div className="savers-grid">
        {POINT_SAVERS.map((p) => {
          const done = checked.includes(p.id);
          return (
            <button
              key={p.id}
              type="button"
              className={`saver-item ${done ? 'done' : ''}`}
              onClick={() => onToggle(p.id)}
              aria-pressed={done}
            >
              <span className="saver-check">{done ? <Check size={15} strokeWidth={3} /> : null}</span>
              <span>
                <span className="vtype">{p.validity} validity</span>
                <span className="saver-rule">{p.rule}</span>
                {!compact ? <span className="saver-detail">{p.detail}</span> : null}
                <span className="lost-tag">Lost on {p.lostOn}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="formula-strip">
        <strong>Full-marks formula →</strong> {ANSWER_FORMULA}
      </div>
    </section>
  );
}

export function BarList({
  rows,
  max,
  color,
}: {
  rows: { label: string; value: number; unit: string }[];
  max: number;
  color: string;
}) {
  return (
    <div className="stack" style={{ gap: '8px' }}>
      {rows.map((r) => (
        <div key={r.label} className="bar-row">
          <span>{r.label}</span>
          <div className="bar-track">
            <div className="bar-fill" style={{ width: `${(r.value / max) * 100}%`, background: color }} />
          </div>
          <span className="bar-value">
            {r.value.toFixed(2)}
            {r.unit === 's' ? ' s' : ''}
          </span>
        </div>
      ))}
    </div>
  );
}
