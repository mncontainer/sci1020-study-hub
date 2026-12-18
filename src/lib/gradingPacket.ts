import {
  AI_GRADER_INSTRUCTIONS,
  GENERAL_MARKING_RULES,
  VALIDITY_DEDUCTION_RULES,
  examTotalPoints,
  questionPoints,
} from '../data/sampleFinals';
import type { ExamFigure, ExamPart, SampleFinal } from '../data/sampleFinals';

export type AnswerValue = string | number;
export type AnswerMap = Record<string, AnswerValue | undefined>;

export interface PacketMeta {
  generatedAt: Date;
  elapsedSeconds: number;
  timerMinutes: number;
}

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];
const NO_ANSWER = '[No answer provided]';

const cell = (s: string) => s.replace(/\|/g, '\\|').replace(/\n/g, ' ');

const mdTable = (headers: string[], rows: string[][]) =>
  [`| ${headers.map(cell).join(' | ')} |`, `| ${headers.map(() => '---').join(' | ')} |`, ...rows.map((r) => `| ${r.map(cell).join(' | ')} |`)].join('\n');

/** Clean Markdown summary of a figure's exact numbers, so a grading AI can verify calculations. */
export function figureToMarkdown(fig: ExamFigure): string {
  const head = `**${fig.title}** — ${fig.caption}`;
  switch (fig.kind) {
    case 'histogram': {
      const total = fig.bins.reduce((s, b) => s + b.count, 0);
      return [
        head,
        `Chart type: histogram (touching bars, continuous intervals in numerical order). x-axis: ${fig.xLabel}. y-axis: ${fig.yLabel}.`,
        '',
        mdTable([fig.xLabel, fig.yLabel], [...fig.bins.map((b) => [b.label, String(b.count)]), ['**Total**', `**${total}**`]]),
      ].join('\n');
    }
    case 'skew':
      return [
        head,
        `Chart type: smooth distribution curve. x-axis: ${fig.xLabel} (0–${fig.xMax}). y-axis: relative frequency.`,
        '',
        mdTable(
          ['Marked line', `Position (${fig.xLabel})`],
          fig.markers.map((m) => [m.key, String(m.x)])
        ),
        '',
        `Shape: ${fig.dataNote}`,
      ].join('\n');
    case 'errorbars':
      return [
        head,
        `Chart type: means with error bars (${fig.errorLabel}). y-axis: ${fig.yLabel} (axis shown from ${fig.yMin} to ${fig.yMax}).`,
        '',
        mdTable(
          ['Study / panel', 'Sample size', 'Group', 'Mean', `Error bar low (${fig.errorLabel})`, `Error bar high (${fig.errorLabel})`, 'Reported p-value'],
          fig.panels.flatMap((p) => p.bars.map((b) => [p.title, p.n, b.label, String(b.mean), String(b.low), String(b.high), p.p]))
        ),
      ].join('\n');
    case 'line': {
      const xs = Array.from(new Set(fig.series.flatMap((s) => s.points.map(([x]) => x)))).sort((a, b) => a - b);
      return [
        head,
        `Chart type: line graph. x-axis: ${fig.xLabel}. y-axis: ${fig.yLabel}.`,
        '',
        mdTable(
          [fig.xLabel, ...fig.series.map((s) => s.name)],
          xs.map((x) => [String(x), ...fig.series.map((s) => String(s.points.find(([px]) => px === x)?.[1] ?? '—'))])
        ),
      ].join('\n');
    }
    case 'table':
      return [head, '', mdTable(fig.headers, fig.rows)].join('\n');
    default:
      return head;
  }
}

const typeLabel = (p: ExamPart) => (p.type === 'mcq' ? 'MCQ' : p.type === 'short' ? 'Short answer' : 'Long answer');

const quote = (text: string) =>
  text
    .split('\n')
    .map((line) => `> ${line}`)
    .join('\n');

export function formatAnswer(part: ExamPart, value: AnswerValue | undefined): string {
  if (part.type === 'mcq') {
    if (typeof value !== 'number' || !part.options?.[value]) return NO_ANSWER;
    return `Selected option **${LETTERS[value]}** — ${part.options[value]}`;
  }
  const text = typeof value === 'string' ? value.trim() : '';
  return text ? text : NO_ANSWER;
}

const fmtDuration = (s: number) => {
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m} min ${String(sec).padStart(2, '0')} s`;
};

/** Build the 4-section Markdown AI grading packet from the LIVE answer state. */
export function buildGradingPacket(exam: SampleFinal, answers: AnswerMap, meta: PacketMeta): string {
  const total = examTotalPoints(exam);
  const parts = exam.questions.flatMap((q) => q.parts);
  const answered = parts.filter((p) => formatAnswer(p, answers[p.id]) !== NO_ANSWER).length;
  const examLabel = `SCI 1020 ${exam.title}`;
  const out: string[] = [];

  out.push(`# SCI 1020 — ${exam.title} — AI Grading Packet`);
  out.push('');
  out.push(`- **Course:** SCI 1020 Scientific Thinking · American University in Cairo · Fall 2026 · Dr. Youssef Abdelaziz`);
  out.push(`- **Exam:** ${exam.title} (${exam.subtitle}) — 4 questions, ${total} points, ${exam.minutes} minutes`);
  out.push(`- **Generated:** ${meta.generatedAt.toLocaleString()}`);
  out.push(`- **Time used on the ${meta.timerMinutes}-minute timer:** ${fmtDuration(meta.elapsedSeconds)}`);
  out.push(`- **Parts answered:** ${answered} / ${parts.length}`);
  out.push('');
  out.push('Sections: 1. AI Grader Instructions · 2. Exam Questions & Data · 3. Student’s Answers · 4. Marking Criteria & Model Answer Key');
  out.push('');
  out.push('---');
  out.push('');

  // 1. Instructions
  out.push('## 1. AI Grader Instructions');
  out.push('');
  out.push(AI_GRADER_INSTRUCTIONS(examLabel, total));
  out.push('');
  out.push('---');
  out.push('');

  // 2. Questions & data
  out.push('## 2. Exam Questions & Data');
  out.push('');
  for (const q of exam.questions) {
    out.push(`### Question ${q.number} — ${q.area}: ${q.title} (${questionPoints(q)} points)`);
    out.push('');
    out.push(`_${q.intro}_`);
    out.push('');
    if (q.stimulus) {
      out.push(`**${q.stimulus.title}**`);
      out.push('');
      q.stimulus.paragraphs.forEach((para, i) => {
        out.push(q.stimulus?.numbered ? `¶${i + 1}. ${para}` : para);
        out.push('');
      });
    }
    for (const fig of q.figures) {
      out.push(figureToMarkdown(fig));
      out.push('');
    }
    for (const p of q.parts) {
      out.push(`**[${p.id}] ${p.label} ${typeLabel(p)} · ${p.points} pt${p.points === 1 ? '' : 's'}${p.validityDeductions ? ' · validity deductions apply' : ''}**`);
      out.push('');
      out.push(p.prompt);
      if (p.options) {
        out.push('');
        p.options.forEach((o, i) => out.push(`- ${LETTERS[i]}. ${o}`));
      }
      out.push('');
    }
  }
  out.push('---');
  out.push('');

  // 3. Student answers
  out.push('## 3. Student’s Answers');
  out.push('');
  for (const q of exam.questions) {
    out.push(`### Question ${q.number} — ${q.title}`);
    out.push('');
    for (const p of q.parts) {
      out.push(`**[${p.id}] ${p.label} ${typeLabel(p)} · ${p.points} pt${p.points === 1 ? '' : 's'}**`);
      out.push('');
      out.push(quote(formatAnswer(p, answers[p.id])));
      out.push('');
    }
  }
  out.push('---');
  out.push('');

  // 4. Marking criteria & key
  out.push('## 4. Marking Criteria & Model Answer Key');
  out.push('');
  out.push('### Point breakdown');
  out.push('');
  out.push(
    mdTable(
      ['Part ID', 'Question area', 'Type', 'Points'],
      [
        ...exam.questions.flatMap((q) => q.parts.map((p) => [p.id, `Q${q.number} ${q.area}`, typeLabel(p), String(p.points)])),
        ['**Total**', '', '', `**${total}**`],
      ]
    )
  );
  out.push('');
  out.push('### Professor’s −0.5 validity deductions (from the graded Validity Assignment)');
  out.push('');
  VALIDITY_DEDUCTION_RULES.forEach((r) => out.push(`- ${r}`));
  out.push('');
  out.push('### Model answers and rubric');
  out.push('');
  for (const q of exam.questions) {
    out.push(`#### Question ${q.number} — ${q.title} (${questionPoints(q)} points)`);
    out.push('');
    for (const p of q.parts) {
      out.push(`**[${p.id}] ${p.label} — ${p.points} pt${p.points === 1 ? '' : 's'}**`);
      out.push('');
      if (p.type === 'mcq' && typeof p.correctIndex === 'number') {
        out.push(`Correct option: **${LETTERS[p.correctIndex]}**`);
        out.push('');
      }
      out.push('Model answer:');
      out.push('');
      out.push(quote(p.model));
      out.push('');
      out.push('Marking:');
      p.rubric.forEach((r) => out.push(`- ${r}`));
      out.push('');
    }
  }
  out.push('### General course marking rules (Scithink final folder)');
  out.push('');
  GENERAL_MARKING_RULES.forEach((r) => out.push(`- ${r}`));
  out.push('');
  out.push('_Model answers are study-hub answers written from the course sources; the professor’s recorded deductions and the corrected Statistics Quiz key are reproduced exactly._');
  out.push('');
  return out.join('\n');
}

export const packetFileName = (exam: SampleFinal) => `SCI1020_Exam${exam.letter}_Grading_Packet.md`;
