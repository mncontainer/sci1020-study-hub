import { ArrowRight, CheckCircle2, Circle, ClipboardCheck, Mail, RotateCcw } from 'lucide-react';
import { CORE_SOURCES, EXAM_AREAS, EXAM_EMAIL_META } from '../../data/examCore';
import type { CoreTab } from '../../data/examCore';
import { PointSaversPanel, TierBadge } from './Shared';

interface ExamPlanViewProps {
  checklist: string[];
  reviewed: string[];
  coreFinalScore?: { score: number; total: number };
  onToggleChecklist: (id: string) => void;
  onToggleReviewed: (id: string) => void;
  onGo: (tab: CoreTab) => void;
  onStartCoreFinal: () => void;
  onOpenLectures: () => void;
  onResetProgress: () => void;
}

const STUDY_ORDER: { id: CoreTab; label: string; detail: string }[] = [
  { id: 'validity', label: 'Validity Lab', detail: 'Deduction checklist + all 4 exercises' },
  { id: 'methods', label: 'Research Methods', detail: '5 methods, nicotine setups, correlation bands' },
  { id: 'cases', label: 'Parking Debate', detail: 'Observation → Experiment → Survey' },
  { id: 'stats', label: 'Stats Quiz Key', detail: 'Corrected answers + histogram rule' },
];

export function ExamPlanView({
  checklist,
  reviewed,
  coreFinalScore,
  onToggleChecklist,
  onToggleReviewed,
  onGo,
  onStartCoreFinal,
  onOpenLectures,
  onResetProgress,
}: ExamPlanViewProps) {
  return (
    <div>
      <header className="page-header">
        <div>
          <span className="eyebrow-code vermilion">SCI 1020 · FINAL EXAM PLAN · FALL 2026</span>
          <h1 className="page-title">
            Study <span className="hl-amber">exactly</span> what’s on the final.
          </h1>
          <p className="page-subtitle">
            Built around Prof. Youssef’s 15 Dec email. The 5 Tier 1 files come first; lecture slides are backup only.
          </p>
        </div>
        <div className="row-wrap">
          <button type="button" className="btn btn-primary" onClick={() => onGo('validity')}>
            Start with Validity <ArrowRight size={16} />
          </button>
          <button type="button" className="btn btn-amber" onClick={onStartCoreFinal}>
            <ClipboardCheck size={16} /> Core Final
            {coreFinalScore ? ` · ${coreFinalScore.score}/${coreFinalScore.total}` : ''}
          </button>
        </div>
      </header>

      {/* The email */}
      <section className="section-block">
        <div className="email-card">
          <div className="email-card-head">
            <span>
              <Mail size={13} style={{ verticalAlign: '-2px' }} /> <strong>{EXAM_EMAIL_META.from}</strong> ·{' '}
              {EXAM_EMAIL_META.course}
            </span>
            <span>{EXAM_EMAIL_META.date}</span>
          </div>
          <div className="email-card-body">
            <div style={{ fontWeight: 700 }}>{EXAM_EMAIL_META.subject}</div>
            <ul className="email-topics">
              {EXAM_AREAS.map((a) => (
                <li key={a.number}>
                  <span className="num-dot">{a.number}</span>
                  {a.emailWording}
                </li>
              ))}
            </ul>
            <p className="muted-mono">“{EXAM_EMAIL_META.note}”</p>
          </div>
        </div>
      </section>

      {/* 4 Areas */}
      <section className="section-block">
        <h2 className="section-heading">The 4 exam areas — what to know cold</h2>
        <div className="grid-4-blueprint">
          {EXAM_AREAS.map((a) => (
            <article key={a.number} className="area-card">
              <div className="row-wrap" style={{ justifyContent: 'space-between' }}>
                <span className="num-dot">{a.number}</span>
                <TierBadge tier={1} />
              </div>
              <h3>{a.title}</h3>
              <ul className="tight-list">
                {a.mustKnow.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
              <button type="button" className="btn btn-sm" onClick={() => onGo(a.tab)}>
                Open section <ArrowRight size={14} />
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* Deductions */}
      <section className="section-block">
        <PointSaversPanel checked={checklist} onToggle={onToggleChecklist} />
      </section>

      {/* Study order */}
      <section className="section-block">
        <div className="grid-2">
          <div className="note-panel">
            <h2 className="section-heading" style={{ fontSize: '1.08rem' }}>
              Study order (tick when done)
            </h2>
            <div className="stack" style={{ gap: '8px' }}>
              {STUDY_ORDER.map((s, i) => {
                const done = reviewed.includes(s.id);
                return (
                  <div key={s.id} className={`study-step ${done ? 'done' : ''}`}>
                    <button
                      type="button"
                      aria-label={done ? `Mark ${s.label} not done` : `Mark ${s.label} done`}
                      onClick={() => onToggleReviewed(s.id)}
                      style={{ background: 'none', border: 'none', padding: 0, display: 'inline-flex' }}
                    >
                      {done ? <CheckCircle2 size={20} color="var(--teal)" /> : <Circle size={20} color="var(--rule-strong)" />}
                    </button>
                    <span className="grow">
                      <strong>
                        {i + 1}. {s.label}
                      </strong>
                      <span className="muted-mono" style={{ display: 'block' }}>
                        {s.detail}
                      </span>
                    </span>
                    <button type="button" className="btn btn-sm" onClick={() => onGo(s.id)}>
                      Go
                    </button>
                  </div>
                );
              })}
              <div className={`study-step ${coreFinalScore ? 'done' : ''}`}>
                {coreFinalScore ? <CheckCircle2 size={20} color="var(--teal)" /> : <Circle size={20} color="var(--rule-strong)" />}
                <span className="grow">
                  <strong>5. Core Final (20 Qs)</strong>
                  <span className="muted-mono" style={{ display: 'block' }}>
                    Tier 1 questions only{coreFinalScore ? ` · last ${coreFinalScore.score}/${coreFinalScore.total}` : ''}
                  </span>
                </span>
                <button type="button" className="btn btn-sm btn-amber" onClick={onStartCoreFinal}>
                  Take
                </button>
              </div>
            </div>
          </div>

          <div className="note-panel-tinted">
            <h2 className="section-heading" style={{ fontSize: '1.08rem' }}>
              Source priority
            </h2>
            <div className="stack" style={{ gap: '8px' }}>
              {CORE_SOURCES.map((s, i) => (
                <div key={s.id} className="row-wrap" style={{ flexWrap: 'nowrap', alignItems: 'flex-start' }}>
                  <TierBadge tier={1} />
                  <span style={{ fontSize: '0.86rem' }}>
                    <strong>
                      {i + 1}. {s.shortTitle}
                    </strong>
                    <span className="muted-mono" style={{ display: 'block', wordBreak: 'break-word' }}>
                      {s.driveFileName}
                    </span>
                  </span>
                </div>
              ))}
              <div className="row-wrap" style={{ flexWrap: 'nowrap', alignItems: 'flex-start', marginTop: '4px' }}>
                <TierBadge tier={2} />
                <span style={{ fontSize: '0.86rem' }}>
                  <strong>Lecture slides (Weeks 2–13)</strong>
                  <span className="muted-mono" style={{ display: 'block' }}>
                    Backup reference only — use when a Tier 1 point needs more context.
                  </span>
                </span>
              </div>
              <div className="row-wrap" style={{ marginTop: '6px' }}>
                <button type="button" className="btn btn-sm" onClick={onOpenLectures}>
                  Open lecture backup
                </button>
                <button type="button" className="btn btn-sm" onClick={onResetProgress}>
                  <RotateCcw size={13} /> Reset progress
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
