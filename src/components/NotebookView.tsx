import { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  FileText,
  FlaskConical,
  HelpCircle,
  Layers,
  Lightbulb,
  Table2,
} from 'lucide-react';
import { ALL_FILES, FILE_BY_ID } from '../data';
import { VisualDiagram } from './VisualDiagram';

interface NotebookViewProps {
  selectedFileId: string;
  masteredFiles: string[];
  onSelectFile: (fileId: string) => void;
  onToggleMastered: (fileId: string) => void;
  onQuizFile: (fileId: string) => void;
  onFlashcardsFile: (fileId: string) => void;
}

export function NotebookView({
  selectedFileId,
  masteredFiles,
  onSelectFile,
  onToggleMastered,
  onQuizFile,
  onFlashcardsFile,
}: NotebookViewProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const activeFile = FILE_BY_ID[selectedFileId] ?? ALL_FILES[0];
  const isMastered = masteredFiles.includes(activeFile.id);

  const q = searchQuery.trim().toLowerCase();
  const visibleFiles = q
    ? ALL_FILES.filter(
        (f) =>
          f.shortTitle.toLowerCase().includes(q) ||
          f.driveFileName.toLowerCase().includes(q) ||
          f.code.toLowerCase().includes(q) ||
          f.tldr.toLowerCase().includes(q) ||
          f.concepts.some((c) => c.term.toLowerCase().includes(q) || c.definition.toLowerCase().includes(q))
      )
    : ALL_FILES;

  const currentIdx = ALL_FILES.findIndex((f) => f.id === activeFile.id);
  const prevFile = currentIdx > 0 ? ALL_FILES[currentIdx - 1] : null;
  const nextFile = currentIdx < ALL_FILES.length - 1 ? ALL_FILES[currentIdx + 1] : null;

  return (
    <div className="notebook-layout">
      {/* Left Binder File Index */}
      <aside className="file-index-sidebar" aria-label="Course Files Index">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', fontWeight: 700, color: 'var(--ink-secondary)' }}>
            TIER 2 · LECTURE BACKUP
          </span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--teal)' }}>
            {masteredFiles.length}/{ALL_FILES.length} done
          </span>
        </div>

        <input
          id="notebook-file-search"
          type="search"
          className="sidebar-search"
          placeholder="Search lectures, terms, cases..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />

        <div className="file-list">
          {visibleFiles.map((file) => {
            const done = masteredFiles.includes(file.id);
            const isCurrent = file.id === activeFile.id;
            return (
              <button
                key={file.id}
                id={`sidebar-file-${file.id}`}
                type="button"
                className={`file-nav-item ${isCurrent ? 'active' : ''}`}
                onClick={() => onSelectFile(file.id)}
              >
                <div>
                  <span className="file-nav-code">
                    {String(file.order).padStart(2, '0')} · {file.code}
                  </span>
                  <span className="file-nav-title">{file.shortTitle}</span>
                </div>
                {done ? (
                  <CheckCircle2 size={16} color="var(--teal)" style={{ flexShrink: 0 }} />
                ) : (
                  <Circle size={15} color="var(--rule-strong)" style={{ flexShrink: 0 }} />
                )}
              </button>
            );
          })}
          {visibleFiles.length === 0 ? (
            <p style={{ fontSize: '0.84rem', color: 'var(--ink-muted)', padding: '8px' }}>
              No files match "{searchQuery}".
            </p>
          ) : null}
        </div>
      </aside>

      {/* Main Individual File Summary Sheet */}
      <article>
        <header className="page-header">
          <div>
            <span className={`eyebrow-code ${activeFile.accentColor === 'cobalt' ? '' : activeFile.accentColor}`}>
              FILE {String(activeFile.order).padStart(2, '0')} OF {ALL_FILES.length} · {activeFile.unitLabel}
            </span>
            <h1 className="page-title">
              {activeFile.code}: {activeFile.shortTitle}
            </h1>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '7px',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.78rem',
                color: 'var(--ink-muted)',
              }}
            >
              <FileText size={14} />
              <span>{activeFile.driveFileName}</span>
              <span>·</span>
              <span>
                {activeFile.slideCount} {activeFile.slideCount === 3 ? 'pages' : 'slides'}
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            <button
              id="toggle-mastered-file-btn"
              type="button"
              className={`btn btn-sm ${isMastered ? 'btn-teal' : ''}`}
              onClick={() => onToggleMastered(activeFile.id)}
            >
              <CheckCircle2 size={15} />
              {isMastered ? 'Reviewed & Mastered' : 'Mark Reviewed'}
            </button>
            <button
              id="quiz-this-file-btn"
              type="button"
              className="btn btn-sm btn-primary"
              onClick={() => onQuizFile(activeFile.id)}
            >
              <HelpCircle size={15} />
              Quiz This File
            </button>
            <button
              id="flashcards-this-file-btn"
              type="button"
              className="btn btn-sm btn-amber"
              onClick={() => onFlashcardsFile(activeFile.id)}
            >
              <Layers size={15} />
              6 Flashcards
            </button>
          </div>
        </header>

        {/* TL;DR Sticky Summary */}
        <section className="section-block">
          <div className="tldr-sticky">
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', fontWeight: 700, color: 'var(--amber)', marginBottom: '6px' }}>
              SHORT TL;DR SUMMARY
            </div>
            <p style={{ fontSize: '1.01rem', fontWeight: 500, color: 'var(--ink-primary)', marginBottom: '12px' }}>
              {activeFile.tldr}
            </p>
            <div style={{ borderTop: '1px dashed #e5c97b', paddingTop: '10px' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.73rem', fontWeight: 700, color: 'var(--ink-secondary)', marginBottom: '6px' }}>
                MUST-KNOW TAKEAWAYS
              </div>
              <ul style={{ margin: 0, paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '5px', fontSize: '0.9rem' }}>
                {activeFile.bigTakeaways.map((pt, idx) => (
                  <li key={idx}>{pt}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Optional Visual Diagram */}
        {activeFile.diagram ? (
          <section className="section-block">
            <VisualDiagram kind={activeFile.diagram.kind} caption={activeFile.diagram.caption} />
          </section>
        ) : null}

        {/* Core Concepts & Definitions */}
        <section className="section-block">
          <h2 className="section-heading">
            <Lightbulb size={20} color="var(--cobalt)" />
            <span>Key Concepts &amp; Definitions</span>
          </h2>
          <div className="grid-2">
            {activeFile.concepts.map((concept, idx) => (
              <div key={idx} className="concept-item">
                <div className="concept-header">
                  <span className="concept-term">{concept.term}</span>
                  {concept.tag ? <span className="concept-tag">{concept.tag}</span> : null}
                </div>
                <p style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>{concept.definition}</p>
                {concept.example ? <div className="concept-example">Slide Example: {concept.example}</div> : null}
              </div>
            ))}
          </div>
        </section>

        {/* Comparison Tables */}
        {activeFile.comparisons.length > 0 ? (
          <section className="section-block">
            <h2 className="section-heading">
              <Table2 size={20} color="var(--teal)" />
              <span>Side-by-Side Comparisons &amp; Rules</span>
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {activeFile.comparisons.map((table, tIdx) => (
                <div key={tIdx}>
                  <h3 style={{ fontSize: '0.98rem', marginBottom: '8px' }}>{table.title}</h3>
                  <div className="table-scroll">
                    <table className="notebook-table">
                      <thead>
                        <tr>
                          {table.headers.map((h, hIdx) => (
                            <th key={hIdx}>{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {table.rows.map((row, rIdx) => (
                          <tr key={rIdx}>
                            {row.map((cell, cIdx) => (
                              <td key={cIdx}>{cell}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {/* In-Class Case Studies */}
        {activeFile.caseStudies.length > 0 ? (
          <section className="section-block">
            <h2 className="section-heading">
              <FlaskConical size={20} color="var(--amber-bright)" />
              <span>In-Class Case Studies &amp; Walkthroughs</span>
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {activeFile.caseStudies.map((cs, idx) => (
                <div key={idx} className="note-panel">
                  <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '8px', marginBottom: '6px' }}>
                    <h3 style={{ fontSize: '1.02rem' }}>{cs.name}</h3>
                    <span className="concept-tag">{cs.yearOrContext}</span>
                  </div>
                  <p style={{ fontSize: '0.89rem', color: 'var(--ink-secondary)', marginBottom: '8px' }}>
                    <strong>What happened:</strong> {cs.whatHappened}
                  </p>
                  <p style={{ fontSize: '0.89rem', color: 'var(--ink-primary)' }}>
                    <span className="hl-teal">Scientific Lesson:</span> {cs.scientificLesson}
                  </p>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {/* Exam Traps */}
        <section className="section-block">
          <div className="trap-box">
            <h2 className="section-heading" style={{ marginBottom: '10px', fontSize: '1.08rem', color: 'var(--vermilion-dark)' }}>
              <AlertTriangle size={19} color="var(--vermilion)" />
              <span>Common Final-Exam Traps to Avoid</span>
            </h2>
            <ul style={{ margin: 0, paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '7px', fontSize: '0.9rem' }}>
              {activeFile.examTraps.map((trap, idx) => (
                <li key={idx}>{trap}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Bottom Navigation Bar */}
        <footer
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '12px',
            paddingTop: '18px',
            borderTop: '1.5px dashed var(--rule-strong)',
          }}
        >
          <div>
            {prevFile ? (
              <button type="button" className="btn btn-sm" onClick={() => onSelectFile(prevFile.id)}>
                <ArrowLeft size={15} />
                {prevFile.code}: {prevFile.shortTitle}
              </button>
            ) : null}
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button type="button" className="btn btn-sm btn-primary" onClick={() => onQuizFile(activeFile.id)}>
              Test Yourself on {activeFile.code}
            </button>
            {nextFile ? (
              <button type="button" className="btn btn-sm" onClick={() => onSelectFile(nextFile.id)}>
                {nextFile.code}: {nextFile.shortTitle}
                <ArrowRight size={15} />
              </button>
            ) : null}
          </div>
        </footer>
      </article>
    </div>
  );
}
