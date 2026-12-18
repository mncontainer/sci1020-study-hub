import { useState } from 'react';
import { BookOpen, ChevronRight, ClipboardCheck, Layers, ListChecks, Map, Lightbulb, Target } from 'lucide-react';
import { QUESTION_GUIDES } from '../../data/questionGuides';
import type { QId } from '../../data/questionGuides';
import { CORE_SOURCE_BY_ID } from '../../data/examCore';

interface QuestionGuidesViewProps {
  initialQ?: QId;
  onOpenSource: (sourceId: string) => void;
  onFlashcards: (q: QId) => void;
  onStartFinal: (examId: 'final-a' | 'final-b') => void;
}

const SECTION_ICONS = [Target, ListChecks, Lightbulb, Map];

export function QuestionGuidesView({ initialQ = 'Q1', onOpenSource, onFlashcards, onStartFinal }: QuestionGuidesViewProps) {
  const [active, setActive] = useState<QId>(initialQ);
  const g = QUESTION_GUIDES.find((x) => x.id === active) ?? QUESTION_GUIDES[0];
  const [I1, I2, I3, I4] = SECTION_ICONS;

  return (
    <div>
      <header className="page-header">
        <div>
          <span className="eyebrow-code vermilion">THE 4 EXAM QUESTIONS · ONE GUIDE EACH</span>
          <h1 className="page-title">Q1–Q4 Question Guides</h1>
          <p className="page-subtitle">
            Every guide follows the same order: What You Must Know → How It Could Come → Step-by-Step Solved Example → Related Lectures.
            Lecture slides are kept to short expandable callouts.
          </p>
        </div>
      </header>

      <div className="guide-switch" role="tablist" aria-label="Exam questions">
        {QUESTION_GUIDES.map((q) => (
          <button
            key={q.id}
            type="button"
            role="tab"
            aria-selected={active === q.id}
            className={`guide-tab ${q.accent} ${active === q.id ? 'active' : ''}`}
            onClick={() => setActive(q.id)}
          >
            <span className="guide-tab-num">{q.id}</span>
            <span className="guide-tab-title">{q.title}</span>
          </button>
        ))}
      </div>

      <article className={`guide-sheet ${g.accent}`}>
        <div className="guide-head">
          <span className="eyebrow-code" style={{ marginBottom: 4 }}>
            EMAIL WORDING: “{g.emailWording.toUpperCase()}”
          </span>
          <h2 className="guide-title">
            {g.id} · {g.title}
          </h2>
          <p className="guide-oneliner">{g.oneLiner}</p>
        </div>

        <section className="guide-section">
          <h3 className="guide-section-title">
            <I1 size={18} /> 1. What You Must Know
          </h3>
          <ul className="guide-must">
            {g.mustKnow.map((m) => (
              <li key={m.point}>
                <strong>{m.point}</strong>
                {m.detail ? <span>{m.detail}</span> : null}
              </li>
            ))}
          </ul>
        </section>

        <section className="guide-section">
          <h3 className="guide-section-title">
            <I2 size={18} /> 2. How It Could Come
          </h3>
          <ul className="guide-come">
            {g.howItCouldCome.map((h) => (
              <li key={h.prompt}>
                <span className={`part-type ${h.format === 'MCQ' ? 'mcq' : h.format === 'Short answer' ? 'short' : 'long'}`}>{h.format}</span>
                <span>{h.prompt}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="guide-section">
          <h3 className="guide-section-title">
            <I3 size={18} /> 3. Step-by-Step Solved Example — {g.solvedExample.title}
          </h3>
          <div className="solved-prompt">{g.solvedExample.prompt}</div>
          <ol className="solved-steps">
            {g.solvedExample.steps.map((s, i) => (
              <li key={s.title}>
                <span className="step-num">{i + 1}</span>
                <div>
                  <strong>{s.title}</strong>
                  <p>{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="solved-answer">
            <strong>Model answer</strong>
            <p>{g.solvedExample.modelAnswer}</p>
          </div>
        </section>

        <section className="guide-section">
          <h3 className="guide-section-title">
            <I4 size={18} /> 4. Related Lectures
          </h3>
          <div className="related-list">
            {g.related.map((r) => {
              const isCore = Boolean(CORE_SOURCE_BY_ID[r.sourceId]);
              const canOpen = r.sourceId !== 'outline-workshop';
              if (r.tier === 1 || !r.insights) {
                return (
                  <button key={r.sourceId + r.label} type="button" className="related-core" onClick={() => onOpenSource(r.sourceId)}>
                    <span className="tier-chip t1">Tier 1</span>
                    <span>{r.label}</span>
                    <ChevronRight size={16} />
                  </button>
                );
              }
              return (
                <details key={r.sourceId + r.label} className="related-callout">
                  <summary>
                    <span className="tier-chip t2">Tier 2</span>
                    <span>{r.label}</span>
                    <span className="muted-mono">
                      {r.insights.length} {r.insights.length === 1 ? 'insight' : 'insights'}
                    </span>
                  </summary>
                  <ul>
                    {r.insights.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                  {canOpen && !isCore ? (
                    <button type="button" className="btn btn-sm" onClick={() => onOpenSource(r.sourceId)}>
                      <BookOpen size={14} /> Open full lecture notes
                    </button>
                  ) : null}
                </details>
              );
            })}
          </div>
          {g.tier3Note ? (
            <div className="tier3-note">
              <span className="tier-chip t3">Tier 3 · de-emphasized</span>
              <p>{g.tier3Note}</p>
            </div>
          ) : null}
        </section>

        <div className="row-wrap guide-actions">
          <button type="button" className="btn btn-sm btn-teal" onClick={() => onFlashcards(g.id)}>
            <Layers size={15} /> {g.id} flashcards
          </button>
          <button type="button" className="btn btn-sm btn-amber" onClick={() => onStartFinal('final-a')}>
            <ClipboardCheck size={15} /> Practice in Sample Final A
          </button>
          <button type="button" className="btn btn-sm" onClick={() => onStartFinal('final-b')}>
            <ClipboardCheck size={15} /> Sample Final B
          </button>
        </div>
      </article>
    </div>
  );
}
