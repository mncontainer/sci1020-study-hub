import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, RotateCw, Shuffle, Sparkles } from 'lucide-react';
import { ALL_FLASHCARDS, SOURCE_BY_ID as FILE_BY_ID } from '../data';
import { CORE_SOURCES } from '../data/examCore';
import { SOURCE_TO_Q, TIER3_IDS } from '../data/questionGuides';
import type { QId } from '../data/questionGuides';

type QFilter = 'ALL' | QId;

const CORE_IDS = new Set(CORE_SOURCES.map((s) => s.id));
const Q_CHIPS: { id: QFilter; label: string }[] = [
  { id: 'ALL', label: 'All' },
  { id: 'Q1', label: 'Q1 · Validity & Methods' },
  { id: 'Q2', label: 'Q2 · Case Studies' },
  { id: 'Q3', label: 'Q3 · Central Tendency' },
  { id: 'Q4', label: 'Q4 · Document Study' },
];
const Q_IDS = new Set<string>(['Q1', 'Q2', 'Q3', 'Q4']);

const tierRank = (fileId: string) => (CORE_IDS.has(fileId) ? 0 : TIER3_IDS.has(fileId) ? 2 : 1);
/** Tier 1 first, Tier 3 (other professor's biomedical section) last. */
const ORDERED_CARDS = [...ALL_FLASHCARDS].sort((a, b) => tierRank(a.fileId) - tierRank(b.fileId));

const inQ = (q: QFilter, fileId: string) => q === 'ALL' || SOURCE_TO_Q[fileId] === q;

function parseInitial(initial: string): { q: QFilter; source: string } {
  if (Q_IDS.has(initial)) return { q: initial as QId, source: 'ANY' };
  if (!initial || initial === 'CORE' || initial === 'ALL') return { q: 'ALL', source: 'ANY' };
  return { q: 'ALL', source: initial };
}

interface FlashcardsViewProps {
  initialFileFilter: string;
  flashcardStatus: Record<string, 'mastered' | 'review'>;
  onMarkCard: (cardId: string, status: 'mastered' | 'review') => void;
}

export function FlashcardsView({
  initialFileFilter,
  flashcardStatus,
  onMarkCard,
}: FlashcardsViewProps) {
  const initial = parseInitial(initialFileFilter);
  const [qFilter, setQFilter] = useState<QFilter>(initial.q);
  const [fileFilter, setFileFilter] = useState<string>(initial.source);
  const [statusFilter, setStatusFilter] = useState<'all' | 'review' | 'mastered'>('all');
  const [shuffleSeed, setShuffleSeed] = useState<number>(0);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);

  const inScope = (fileId: string) => inQ(qFilter, fileId) && (fileFilter === 'ANY' || fileId === fileFilter);

  /** Sources that have cards inside the current Q filter (for the secondary dropdown). */
  const sourceOptions = useMemo(() => {
    const ids: string[] = [];
    ORDERED_CARDS.forEach((c) => {
      if (inQ(qFilter, c.fileId) && !ids.includes(c.fileId)) ids.push(c.fileId);
    });
    return ids;
  }, [qFilter]);

  const deck = useMemo(() => {
    let cards = ORDERED_CARDS.filter((c) => {
      if (!inQ(qFilter, c.fileId) || (fileFilter !== 'ANY' && c.fileId !== fileFilter)) return false;
      const st = flashcardStatus[c.id];
      if (statusFilter === 'mastered') return st === 'mastered';
      if (statusFilter === 'review') return st !== 'mastered';
      return true;
    });

    if (shuffleSeed > 0) {
      cards = [...cards];
      for (let i = cards.length - 1; i > 0; i--) {
        const j = (i * 17 + shuffleSeed * 31) % (i + 1);
        [cards[i], cards[j]] = [cards[j], cards[i]];
      }
    }
    return cards;
  }, [qFilter, fileFilter, statusFilter, shuffleSeed, flashcardStatus]);

  const safeIndex = deck.length === 0 ? 0 : Math.min(currentIndex, deck.length - 1);
  const activeCard = deck[safeIndex];
  const activeFile = activeCard ? FILE_BY_ID[activeCard.fileId] : null;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement) return;
      if (e.code === 'Space') {
        e.preventDefault();
        setIsFlipped((prev) => !prev);
      } else if (e.key === 'ArrowRight' && deck.length > 0) {
        setIsFlipped(false);
        setCurrentIndex((prev) => (prev + 1) % deck.length);
      } else if (e.key === 'ArrowLeft' && deck.length > 0) {
        setIsFlipped(false);
        setCurrentIndex((prev) => (prev - 1 + deck.length) % deck.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [deck.length]);

  const handleGrade = (status: 'mastered' | 'review') => {
    if (!activeCard) return;
    onMarkCard(activeCard.id, status);
    setIsFlipped(false);
    if (deck.length > 1) {
      setCurrentIndex((prev) => (prev + 1) % deck.length);
    }
  };

  const masteredInScope = ALL_FLASHCARDS.filter((c) => inScope(c.fileId) && flashcardStatus[c.id] === 'mastered').length;
  const totalInScope = ALL_FLASHCARDS.filter((c) => inScope(c.fileId)).length;
  const qCount = (q: QFilter) => ALL_FLASHCARDS.filter((c) => inQ(q, c.fileId)).length;

  return (
    <div>
      <header className="page-header">
        <div>
          <span className="eyebrow-code amber">ACTIVE RECALL · {ALL_FLASHCARDS.length} CARDS · FILTER BY EXAM QUESTION</span>
          <h1 className="page-title">Flashcard Study Deck</h1>
          <p className="page-subtitle">
            Pick Q1, Q2, Q3, Q4 or All. Tier 1 cards come first. Click the card (or press{' '}
            <code>Space</code>) to flip, and use <code>←</code> / <code>→</code> to browse.
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
          <select
            id="flashcard-file-select"
            aria-label="Filter by source"
            value={fileFilter}
            onChange={(e) => {
              setFileFilter(e.target.value);
              setCurrentIndex(0);
              setIsFlipped(false);
            }}
            className="sidebar-search"
            style={{ width: 'auto', maxWidth: '100%', marginBottom: 0, fontWeight: 600 }}
          >
            <option value="ANY">Every source in {qFilter === 'ALL' ? 'All' : qFilter}</option>
            {sourceOptions.map((id) => {
              const src = FILE_BY_ID[id];
              const tier = tierRank(id) === 0 ? 'Tier 1' : tierRank(id) === 2 ? 'Tier 3' : 'Tier 2';
              return (
                <option key={id} value={id}>
                  {tier} · {src?.code ?? id} — {src?.shortTitle ?? id}
                </option>
              );
            })}
          </select>

          <button
            id="shuffle-flashcards-btn"
            type="button"
            className="btn btn-sm"
            onClick={() => {
              setShuffleSeed((s) => s + 1);
              setCurrentIndex(0);
              setIsFlipped(false);
            }}
          >
            <Shuffle size={15} />
            Shuffle
          </button>
        </div>
      </header>

      <div className="filter-bar q-filter" role="tablist" aria-label="Filter by exam question" style={{ marginBottom: '12px' }}>
        {Q_CHIPS.map((chip) => (
          <button
            key={chip.id}
            type="button"
            role="tab"
            aria-selected={qFilter === chip.id}
            className={`chip ${qFilter === chip.id ? 'active' : ''}`}
            onClick={() => {
              setQFilter(chip.id);
              setFileFilter('ANY');
              setCurrentIndex(0);
              setIsFlipped(false);
            }}
          >
            {chip.label} <span className="chip-count">{qCount(chip.id)}</span>
          </button>
        ))}
      </div>

      {/* Filter Chips & Mastery Counter */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '12px',
          marginBottom: '22px',
        }}
      >
        <div className="filter-bar">
          {[
            { id: 'all', label: 'All Cards' },
            { id: 'review', label: 'Needs Review / Unseen' },
            { id: 'mastered', label: 'Got It!' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`chip ${statusFilter === tab.id ? 'active' : ''}`}
              onClick={() => {
                setStatusFilter(tab.id as 'all' | 'review' | 'mastered');
                setCurrentIndex(0);
                setIsFlipped(false);
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem', color: 'var(--teal-dark)', fontWeight: 700 }}>
          Mastered in scope: {masteredInScope} / {totalInScope}
        </div>
      </div>

      {activeCard ? (
        <div>
          <div className="flashcard-stage">
            <div
              id="flashcard-active-card"
              role="button"
              tabIndex={0}
              aria-label="Flip flashcard"
              className={`flashcard-3d ${isFlipped ? 'flipped' : ''}`}
              onClick={() => setIsFlipped((f) => !f)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') setIsFlipped((f) => !f);
              }}
            >
              {/* Front */}
              <div className="flashcard-face front">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="eyebrow-code" style={{ marginBottom: 0 }}>
                    {activeFile?.code} · {SOURCE_TO_Q[activeCard.fileId] ?? (TIER3_IDS.has(activeCard.fileId) ? 'TIER 3' : 'GENERAL')}
                  </span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                    Card {safeIndex + 1} of {deck.length}
                  </span>
                </div>

                <div className="flashcard-text">{activeCard.front}</div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
                  <span>{activeFile?.shortTitle}</span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontFamily: 'var(--font-mono)' }}>
                    <RotateCw size={13} /> Click or Space to flip
                  </span>
                </div>
              </div>

              {/* Back */}
              <div className="flashcard-face back">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="eyebrow-code teal" style={{ marginBottom: 0 }}>
                    {activeFile?.code} · VERIFIED ANSWER
                  </span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                    Card {safeIndex + 1} of {deck.length}
                  </span>
                </div>

                <div className="flashcard-text">{activeCard.back}</div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
                  <span>Status: {flashcardStatus[activeCard.id] === 'mastered' ? 'Got It' : 'In Review'}</span>
                  <span style={{ fontFamily: 'var(--font-mono)' }}>Click to flip back</span>
                </div>
              </div>
            </div>
          </div>

          {/* Action Controls */}
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '10px', maxWidth: '680px', margin: '0 auto' }}>
            <button
              id="fc-prev-btn"
              type="button"
              className="btn"
              onClick={() => {
                setIsFlipped(false);
                setCurrentIndex((prev) => (prev - 1 + deck.length) % deck.length);
              }}
            >
              <ArrowLeft size={16} />
              Prev
            </button>

            <button
              id="fc-review-again-btn"
              type="button"
              className="btn btn-amber"
              onClick={() => handleGrade('review')}
            >
              <RotateCw size={16} />
              Review Again
            </button>

            <button
              id="fc-got-it-btn"
              type="button"
              className="btn btn-teal"
              onClick={() => handleGrade('mastered')}
            >
              <Check size={16} />
              Got It!
            </button>

            <button
              id="fc-next-btn"
              type="button"
              className="btn"
              onClick={() => {
                setIsFlipped(false);
                setCurrentIndex((prev) => (prev + 1) % deck.length);
              }}
            >
              Next
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      ) : (
        <div className="note-panel" style={{ textAlign: 'center', padding: '36px 24px', maxWidth: '540px', margin: '0 auto' }}>
          <Sparkles size={28} color="var(--teal)" style={{ marginBottom: '8px' }} />
          <h3 style={{ marginBottom: '6px' }}>Every card in this filter is sorted!</h3>
          <p style={{ color: 'var(--ink-secondary)', fontSize: '0.92rem', marginBottom: '14px' }}>
            Switch back to "All Cards" or pick another question filter to keep practicing.
          </p>
          <button type="button" className="btn btn-primary" onClick={() => setStatusFilter('all')}>
            Show All Cards in Scope
          </button>
        </div>
      )}
    </div>
  );
}
