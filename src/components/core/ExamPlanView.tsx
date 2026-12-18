import { ArrowRight, CheckCircle2, Circle, ClipboardCheck, Compass, Mail, RotateCcw } from 'lucide-react';
import { CORE_SOURCES, EXAM_AREAS, EXAM_EMAIL_META } from '../../data/examCore';
import type { CoreTab } from '../../data/examCore';
import { PointSaversPanel, TierBadge } from './Shared';
import type { QId } from '../../data/questionGuides';

interface ExamPlanViewProps {
  checklist: string[];
  reviewed: string[];
  finalsDone: { a?: { score: number; total: number }; b?: { score: number; total: number } };
  onToggleChecklist: (id: string) => void;
  onToggleReviewed: (id: string) => void;
  onGo: (tab: CoreTab) => void;
  onStartFinal: (examId: 'final-a' | 'final-b') => void;
  onOpenGuide: (q: QId) => void;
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
  finalsDone,
  onToggleChecklist,
  onToggleReviewed,
  onGo,
  onStartFinal,
  onOpenGuide,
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
            Built around Prof. Youssef’s 15 Dec email. The 5 Tier 1 files come first; lecture slides are short supporting callouts.
            Then sit the two written Sample Finals under a 120-minute timer.
          </p>
        </div>
        <div className="row-wrap">
          <button type="button" className="btn btn-primary" onClick={() => onOpenGuide('Q1')}>
            <Compass size={16} /> Q1–Q4 Guides
          </button>
          <button type="button" className="btn btn-amber" onClick={() => onStartFinal('final-a')}>
            <ClipboardCheck size={16} /> Sample Final A
          </button>
          <button type="button" className="btn" onClick={() => onStartFinal('final-b')}>
            <ClipboardCheck size={16} /> Sample Final B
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
              <div className="row-wrap">
                <button type="button" className="btn btn-sm btn-primary" onClick={() => onOpenGuide(`Q${a.number}` as QId)}>
                  Q{a.number} guide <ArrowRight size={14} />
                </button>
                <button type="button" className="btn btn-sm" onClick={() => onGo(a.tab)}>
                  Open section
                </button>
              </div>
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
              {(['a', 'b'] as const).map((k, i) => {
                const done = finalsDone[k];
                return (
                  <div key={k} className={`study-step ${done ? 'done' : ''}`}>
                    {done ? <CheckCircle2 size={20} color="var(--teal)" /> : <Circle size={20} color="var(--rule-strong)" />}
                    <span className="grow">
                      <strong>
                        {5 + i}. Sample Final {k.toUpperCase()} (written, 120 min)
                      </strong>
                      <span className="muted-mono" style={{ display: 'block' }}>
                        4 questions · 40 pts · export .md for AI grading{done ? ` · ${done.score}/${done.total} parts answered` : ''}
                      </span>
                    </span>
                    <button type="button" className="btn btn-sm btn-amber" onClick={() => onStartFinal(`final-${k}`)}>
                      {done ? 'Review' : 'Take'}
                    </button>
                  </div>
                );
              })}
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
                  <strong>Supporting insights only</strong>
                  <span className="muted-mono" style={{ display: 'block' }}>
                    Week 8 Validity · Lecture 10 Methods · Week 10 Central Tendency · Week 10 Error bars &amp; p · Week 12 Visual data ·
                    Lectures 2, 4, 6, 7, 9 (Q4 checklists) · Outlining Workshop (Q4). Shown as short expandable callouts in the Q guides.
                  </span>
                </span>
              </div>
              <div className="row-wrap" style={{ flexWrap: 'nowrap', alignItems: 'flex-start', marginTop: '4px' }}>
                <TierBadge tier={3} />
                <span style={{ fontSize: '0.86rem' }}>
                  <strong>De-emphasized</strong>
                  <span className="muted-mono" style={{ display: 'block' }}>
                    Week 9 Bioethics · Week 13 Brain Health: another professor’s biomedical section, not guaranteed in-class case studies.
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
