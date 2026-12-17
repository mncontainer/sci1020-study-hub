import { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  FileText,
  FlaskConical,
  Layers,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import {
  FOLDER_EXECUTIVE_SUMMARY,
  FOLDER_UNITS,
  MASTER_CASE_STUDIES,
  PROF_EXAM_BLUEPRINT,
} from '../data/courseOverview';
import { ALL_FILES, ALL_FLASHCARDS, ALL_QUIZ_QUESTIONS, FILE_BY_ID } from '../data';
import type { StudyProgress } from '../types/study';

interface CourseMapViewProps {
  progress: StudyProgress;
  onOpenFile: (fileId: string) => void;
  onQuizFile: (fileId: string) => void;
  onStartAllQuiz: () => void;
  onOpenExams: () => void;
  onOpenFlashcards: () => void;
  onResetProgress: () => void;
}

export function CourseMapView({
  progress,
  onOpenFile,
  onQuizFile,
  onStartAllQuiz,
  onOpenExams,
  onOpenFlashcards,
  onResetProgress,
}: CourseMapViewProps) {
  const [caseFilter, setCaseFilter] = useState<string>('ALL');

  const categories = ['ALL', 'Bias & Blinding', 'Pseudoscience & Logic', 'Research Validity', 'Bioethics', 'Document Study'];
  const filteredCases =
    caseFilter === 'ALL'
      ? MASTER_CASE_STUDIES
      : MASTER_CASE_STUDIES.filter((item) => item.category === caseFilter);

  const masteredCardsCount = Object.values(progress.flashcardStatus).filter((s) => s === 'mastered').length;
  const examsTakenCount = Object.keys(progress.completedExams).length;

  return (
    <div>
      <header className="page-header">
        <div>
          <span className="eyebrow-code">
            {FOLDER_EXECUTIVE_SUMMARY.courseCode} · {FOLDER_EXECUTIVE_SUMMARY.semester} · AUC CORE CURRICULUM
          </span>
          <h1 className="page-title">{FOLDER_EXECUTIVE_SUMMARY.headline}</h1>
          <p className="page-subtitle">{FOLDER_EXECUTIVE_SUMMARY.shortPitch}</p>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          <button id="hero-open-notebook-btn" type="button" className="btn btn-primary" onClick={() => onOpenFile('lec-2')}>
            <BookOpen size={17} />
            Read All 13 File Summaries
          </button>
          <button id="hero-open-exams-btn" type="button" className="btn btn-amber" onClick={onOpenExams}>
            <ClipboardCheck size={17} />
            Take a Sample Final
          </button>
        </div>
      </header>

      {/* Personal Study Snapshot */}
      <section className="section-block">
        <div className="note-panel-tinted" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '16px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px' }}>
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', color: 'var(--ink-muted)' }}>FILES MASTERED</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', fontWeight: 700 }}>
                {progress.masteredFiles.length} / {ALL_FILES.length}
              </div>
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', color: 'var(--ink-muted)' }}>FLASHCARDS GOT IT</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', fontWeight: 700 }}>
                {masteredCardsCount} / {ALL_FLASHCARDS.length}
              </div>
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', color: 'var(--ink-muted)' }}>QUIZ QUESTIONS TRIED</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', fontWeight: 700 }}>
                {progress.answeredQuestionIds.length} / {ALL_QUIZ_QUESTIONS.length}
              </div>
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', color: 'var(--ink-muted)' }}>SAMPLE FINALS COMPLETED</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', fontWeight: 700 }}>
                {examsTakenCount} / 3
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            <button id="quick-mix-quiz-btn" type="button" className="btn btn-sm" onClick={onStartAllQuiz}>
              <Sparkles size={15} />
              Quick All-Files Quiz
            </button>
            <button id="quick-flashcards-btn" type="button" className="btn btn-sm" onClick={onOpenFlashcards}>
              <Layers size={15} />
              Flip Flashcards
            </button>
            <button id="reset-progress-btn" type="button" className="btn btn-sm" onClick={onResetProgress} title="Clear browser study progress">
              <RotateCcw size={14} />
              Reset Progress
            </button>
          </div>
        </div>
      </section>

      {/* Prof. Youssef Dec 15 Final Exam Blueprint */}
      <section className="section-block">
        <h2 className="section-heading">
          <Compass size={21} color="var(--vermilion)" />
          <span>Official Final Exam Blueprint (Prof. Youssef Abdel Aziz · 15 Dec Review)</span>
        </h2>
        <div className="grid-4-blueprint">
          {PROF_EXAM_BLUEPRINT.map((pillar) => (
            <article key={pillar.number} className="note-panel" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '12px' }}>
              <div>
                <span className="eyebrow-code vermilion">PILLAR {pillar.number}</span>
                <h3 style={{ fontSize: '1.05rem', marginBottom: '6px' }}>{pillar.title}</h3>
                <p style={{ fontSize: '0.78rem', fontFamily: 'var(--font-mono)', color: 'var(--ink-muted)', marginBottom: '8px' }}>
                  {pillar.sourceNote}
                </p>
                <p style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>{pillar.whatToKnow}</p>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', paddingTop: '8px', borderTop: '1px dashed var(--rule-light)' }}>
                {pillar.linkedFileIds.map((fid) => {
                  const file = FILE_BY_ID[fid];
                  if (!file) return null;
                  return (
                    <button
                      key={fid}
                      type="button"
                      className="chip"
                      style={{ fontSize: '0.73rem', padding: '3px 9px' }}
                      onClick={() => onOpenFile(fid)}
                    >
                      {file.code}
                    </button>
                  );
                })}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* The 4-Act Folder Map & All 13 Files */}
      <section className="section-block">
        <h2 className="section-heading">
          <FileText size={21} color="var(--cobalt)" />
          <span>How All 13 Files in Your Drive Folder Connect</span>
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          {FOLDER_UNITS.map((unit) => (
            <div key={unit.id} className="note-panel">
              <div style={{ marginBottom: '14px' }}>
                <span className={`eyebrow-code ${unit.color === 'cobalt' ? '' : unit.color}`}>{unit.badge}</span>
                <h3 style={{ fontSize: '1.18rem', marginBottom: '6px' }}>{unit.title}</h3>
                <p style={{ fontSize: '0.91rem', color: 'var(--ink-secondary)' }}>{unit.summary}</p>
              </div>

              <div className="grid-2">
                {unit.fileIds.map((fid) => {
                  const file = FILE_BY_ID[fid];
                  if (!file) return null;
                  const isMastered = progress.masteredFiles.includes(file.id);
                  return (
                    <div
                      key={file.id}
                      className="note-panel-tinted"
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        gap: '10px',
                        padding: '14px 16px',
                      }}
                    >
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', fontWeight: 700, color: 'var(--cobalt-dark)' }}>
                            {file.code} · {file.slideCount} {file.slideCount === 3 ? 'pages' : 'slides'}
                          </span>
                          {isMastered ? (
                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '0.74rem', fontWeight: 700, color: 'var(--teal)' }}>
                              <CheckCircle2 size={14} /> Reviewed
                            </span>
                          ) : null}
                        </div>
                        <h4 style={{ fontSize: '0.98rem', marginBottom: '3px' }}>{file.shortTitle}</h4>
                        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.71rem', color: 'var(--ink-muted)', marginBottom: '6px', wordBreak: 'break-word' }}>
                          {file.driveFileName}
                        </div>
                        <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>{file.tldr}</p>
                      </div>

                      <div style={{ display: 'flex', gap: '8px', marginTop: '4px' }}>
                        <button
                          id={`map-read-${file.id}`}
                          type="button"
                          className="btn btn-sm"
                          onClick={() => onOpenFile(file.id)}
                        >
                          Summary Notes
                        </button>
                        <button
                          id={`map-quiz-${file.id}`}
                          type="button"
                          className="btn btn-sm btn-amber"
                          onClick={() => onQuizFile(file.id)}
                        >
                          Quiz File
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Master In-Class Case Studies Directory */}
      <section className="section-block" style={{ marginBottom: 0 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
          <h2 className="section-heading" style={{ marginBottom: 0 }}>
            <FlaskConical size={21} color="var(--teal)" />
            <span>In-Class Case Studies Cheat-Sheet (Exam Pillar #2)</span>
          </h2>
          <div className="filter-bar">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`chip ${caseFilter === cat ? 'active' : ''}`}
                onClick={() => setCaseFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="table-scroll">
          <table className="notebook-table">
            <thead>
              <tr>
                <th style={{ width: '22%' }}>Case Study</th>
                <th style={{ width: '11%' }}>Source</th>
                <th style={{ width: '30%' }}>What Happened in Class</th>
                <th style={{ width: '37%' }}>Core Scientific / Exam Takeaway</th>
              </tr>
            </thead>
            <tbody>
              {filteredCases.map((cs) => (
                <tr key={cs.id}>
                  <td>
                    <div>{cs.title}</div>
                    <span className="concept-tag" style={{ display: 'inline-block', marginTop: '4px' }}>
                      {cs.category}
                    </span>
                  </td>
                  <td>
                    <button
                      type="button"
                      className="chip"
                      style={{ fontSize: '0.73rem', padding: '3px 8px' }}
                      onClick={() => onOpenFile(cs.fileId)}
                    >
                      {cs.fileCode}
                    </button>
                  </td>
                  <td>{cs.hook}</td>
                  <td>{cs.coreTakeaway}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
