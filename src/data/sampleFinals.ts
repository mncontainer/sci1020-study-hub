/**
 * SAMPLE FINALS A & B — exam-realistic, written-answer format.
 *
 * Structure mirrors Dr. Youssef Abdelaziz's 4 exam areas (15 Dec email):
 *   Q1 Research Validity & Methods · Q2 Case Studies · Q3 Central Tendency & Visual Data · Q4 Document Study
 * Each exam = 4 questions × 10 points = 40 points. Only 4 of 40 points per exam are MCQ.
 *
 * Every figure is data-driven: the same numbers render the inline SVG AND the
 * Markdown table in the AI grading packet, so the grader can verify calculations.
 * Model answers are written from the Tier 1 sources (Validity Assignment feedback,
 * Statistics Quiz key, Parking Debate, Dr. Fady Michel) plus Tier 2 lecture slides.
 */

export type PartType = 'mcq' | 'short' | 'long';

export interface HistogramFigure {
  kind: 'histogram';
  id: string;
  title: string;
  caption: string;
  xLabel: string;
  yLabel: string;
  bins: { label: string; count: number }[];
}

export interface SkewFigure {
  kind: 'skew';
  id: string;
  title: string;
  caption: string;
  xLabel: string;
  xMax: number;
  /** Gamma-shaped curve f(x) ∝ x^(k−1)·e^(−x/θ). */
  shapeK: number;
  scaleTheta: number;
  markers: { key: string; x: number }[];
  /** Plain-language description of the markers, used in the Markdown packet (the key is NOT revealed). */
  dataNote: string;
}

export interface ErrorBarFigure {
  kind: 'errorbars';
  id: string;
  title: string;
  caption: string;
  yLabel: string;
  yMin: number;
  yMax: number;
  errorLabel: string;
  panels: {
    title: string;
    n: string;
    p: string;
    bars: { label: string; mean: number; low: number; high: number }[];
  }[];
}

export interface LineFigure {
  kind: 'line';
  id: string;
  title: string;
  caption: string;
  xLabel: string;
  yLabel: string;
  yMin: number;
  yMax: number;
  series: { name: string; color: string; dashed?: boolean; points: [number, number][] }[];
}

export interface TableFigure {
  kind: 'table';
  id: string;
  title: string;
  caption: string;
  headers: string[];
  rows: string[][];
}

export type ExamFigure = HistogramFigure | SkewFigure | ErrorBarFigure | LineFigure | TableFigure;

export interface ExamPart {
  id: string;
  label: string;
  type: PartType;
  points: number;
  prompt: string;
  options?: string[];
  correctIndex?: number;
  rows?: number;
  placeholder?: string;
  /** Model answer (revealed after finishing, and exported in Section 4). */
  model: string;
  /** Exact point breakdown. */
  rubric: string[];
  /** True when the professor's −0.5 validity deductions apply to this part. */
  validityDeductions?: boolean;
}

export interface ExamQuestion {
  id: string;
  number: 1 | 2 | 3 | 4;
  area: string;
  title: string;
  sources: string[];
  intro: string;
  stimulus?: { title: string; paragraphs: string[]; numbered?: boolean };
  figures: ExamFigure[];
  parts: ExamPart[];
}

export interface SampleFinal {
  id: 'final-a' | 'final-b';
  letter: 'A' | 'B';
  title: string;
  subtitle: string;
  minutes: number;
  questions: ExamQuestion[];
}

export const AREA_LABELS: Record<1 | 2 | 3 | 4, string> = {
  1: 'Research Validity & Methods',
  2: 'Case Studies',
  3: 'Central Tendency & Visual Data',
  4: 'Document Study',
};

/* ------------------------------------------------------------------ */
/* Shared marking rules (from the Scithink final folder)               */
/* ------------------------------------------------------------------ */

export const VALIDITY_DEDUCTION_RULES = [
  'Internal validity lists strengths only and names no weakness (e.g., environment confounds, observer/guard bias) → −0.5 (Validity HW, Ex 2).',
  'Conclusion validity does not check whether statistical tests were reported, or does not critique a single-cause / overbroad claim → −0.5 (Validity HW, Ex 2).',
  'External validity does not cite the small TOTAL sample size alongside age / demographic limits → −0.5 (Validity HW, Ex 3).',
  'Internal validity does not check single-blind vs. double-blind (researcher knowledge) and protocol control such as unsupervised home application → −0.5 (Validity HW, Ex 4).',
];

export const GENERAL_MARKING_RULES = [
  'Validity (official assignment prompt): every validity type must state a rating (strong / moderate / weak) AND justify it with both a relevant strength and a specific threat or weakness. A rating with no justification earns no credit for that type.',
  'Research methods (Dr. Fady Michel): only the Experimental method (researcher manipulates the IV, measures the DV, controls other variables) can establish cause-and-effect. Naturalistic observation, correlation, survey and case study cannot. Naming a method should come with a clue from the description.',
  'Nicotine setups: Setup I (no control group) is weakest, Setup II (control group) is better, Setup III (placebo patch) is the most reliable.',
  'Correlation degree: 0–0.25 low · 0.25–0.75 moderate · 0.75–1.0 high. The sign gives the direction. Correlation never proves causation.',
  'Parking Debate method chain: Naturalistic Observation (Parts II–III) → Controlled Experiment (Parts IV–V) → Self-Report Survey (Part VI). Only Parts IV–V support a causal claim.',
  'Statistics Quiz key (professor feedback overrides Canvas auto-grading): Q1 = C (p < 0.05 = data this extreme would occur < 5% of the time if H₀ were true); Q2 = A (mean = arithmetic average, median = middle value when ordered, mode = most frequent); Q3 = B Median for skewed data with outliers; Q4 = B (p = 0.02 is significant at 0.05 but practical importance is judged separately); Q5 = histogram with touching bars for continuous intervals.',
  'Central Tendency (Week 10): outliers have a substantial impact on the mean; the median is better for skewed data; in positively (right) skewed data mean > median > mode; nominal data can only use the mode.',
  'Error bars & p-values (Week 10/11): p < 0.05 → reject H₀; p > 0.05 does not mean "no difference"; statistical significance ≠ practical importance ≠ causation. Heavily overlapping error bars → the groups may not really differ; far apart → more convincing; wide bars → noisier, less consistent data.',
  'Visual data (Week 12): histograms show continuous numerical intervals in numerical order with touching bars; bar charts compare categories with gaps; pie charts show parts of a whole (ideally ≤ 5 categories); line graphs show change over a continuous sequence such as time.',
  'Document study: quote or point to the exact sentence/paragraph; use the precise course term (e.g., "post hoc / false cause", "ad populum", "linked premises"); outlining, reverse outlines and annotation (Outlining Workshop, Engy Mito) are accepted ways to show how the passage is structured.',
  'Partial credit is awarded in 0.5-point steps. Equivalent correct reasoning in different words earns full credit; vague answers with no course terms or no link to the data do not.',
];

export const AI_GRADER_INSTRUCTIONS = (examLabel: string, totalPoints: number) => `You are **Dr. Youssef Abdelaziz**, instructor of **SCI 1020 — Scientific Thinking** at the **American University in Cairo (AUC)**, Fall 2026. Grade the student's ${examLabel} strictly, exactly as you would grade the real final exam.

**How to grade**
1. Use **Section 4 (Marking Criteria & Model Answer Key)** as the answer key. Accept equivalent correct reasoning in different words, but never award points for content the student did not actually write.
2. Use **Section 2 (Exam Questions & Data)** to check every calculation and every claim the student makes about the figures and tables. Recompute means, medians and modes yourself.
3. Award **partial credit in 0.5-point steps** for each part, following the exact point breakdown in Section 4. A part marked \`[No answer provided]\` scores 0.
4. For MCQ parts, award full points only for the correct option.
5. **Apply a −0.5 deduction every time** a validity answer (any part marked "validity deductions apply") does one of the following. These are the professor's recorded deductions from the Validity Assignment:
   - Internal validity lists strengths only and names no weaknesses (e.g., environment confounds, observer bias).
   - Conclusion validity does not check whether statistical tests were reported, or does not critique a single-cause or overbroad claim.
   - External validity does not cite the small total sample size alongside the age / demographic limits.
   - Internal validity does not check single-blind vs. double-blind design (researcher knowledge) or protocol control (e.g., unsupervised home application).
   A part can never go below 0.
6. Reward precise course terminology (e.g., "selection bias", "history threat", "positively skewed", "post hoc fallacy", "linked premises"). Do not reward length or padding.

**Output format**
- A Markdown table with one row per part: \`Part ID | Max | Awarded | Deductions applied | Feedback (1–2 sentences)\`.
- A score breakdown per question (Q1–Q4, each out of 10) and the overall total out of **${totalPoints}** with a percentage.
- A list of every −0.5 deduction you applied and the rule that triggered it.
- **Concrete feedback:** the 3 most important fixes for this student before the real exam, each with a corrected example sentence they could have written.
- Finish with one line: \`FINAL SCORE: X / ${totalPoints}\`.`;

/* ------------------------------------------------------------------ */
/* SAMPLE FINAL A                                                       */
/* ------------------------------------------------------------------ */

const FINAL_A: SampleFinal = {
  id: 'final-a',
  letter: 'A',
  title: 'Sample Final Exam A',
  subtitle: 'Blue-light glasses · Parking Debate · Clinic wait times · “FocusMax” article',
  minutes: 120,
  questions: [
    {
      id: 'A-Q1',
      number: 1,
      area: AREA_LABELS[1],
      title: 'Blue-Light Glasses and Sleep',
      sources: ['Validity Assignment + Professor Feedback', 'Research Methods (Dr. Fady Michel)', 'Week 8 Research Validity'],
      intro: 'Read the study summary, then answer parts (a)–(d).',
      stimulus: {
        title: 'Study summary',
        paragraphs: [
          'A sleep researcher wanted to know whether blue-light-blocking glasses improve sleep. She recruited 24 volunteers from her own evening gaming club (all men aged 19–23).',
          'The 12 students who said they “had trouble sleeping” chose to wear amber blue-light glasses for 3 hours before bed for two weeks; the other 12 wore no glasses. The glasses were worn at home and nobody checked whether students actually wore them.',
          'Each morning, students rated their own sleep quality on a 1–10 scale in a phone app. The researcher, who knew which students wore glasses, also interviewed each student at the end of the study.',
          'The glasses group’s average rating rose from 4.1 to 6.9, while the no-glasses group stayed at 6.5. No statistical test was reported. The researcher concluded: “Blue-light glasses cure insomnia for all adults.”',
        ],
      },
      figures: [],
      parts: [
        {
          id: 'A-Q1a',
          label: '(a)',
          type: 'short',
          points: 1,
          rows: 2,
          prompt: 'Identify the independent variable (IV) and the dependent variable (DV) in this study.',
          model: 'IV: wearing amber blue-light glasses for 3 h before bed (glasses vs. no glasses). DV: self-rated sleep quality on the 1–10 scale.',
          rubric: ['0.5 — IV correctly identified (glasses vs. no glasses).', '0.5 — DV correctly identified (self-rated sleep quality, 1–10).'],
        },
        {
          id: 'A-Q1b',
          label: '(b)',
          type: 'mcq',
          points: 1,
          prompt: 'Which single change would most strengthen the internal validity of this study?',
          options: [
            'Recruit 24 more members of the same gaming club.',
            'Randomly assign participants to amber glasses or identical clear-lens (placebo) glasses, with neither the participants nor the researcher knowing who got which.',
            'Ask participants to rate their sleep twice a day instead of once.',
            'Report the results as percentages instead of averages.',
          ],
          correctIndex: 1,
          model: 'B — Random assignment removes selection bias, the clear-lens glasses act as a placebo, and double-blinding removes experimenter bias (like Setup III in the nicotine example).',
          rubric: ['1 — Option B only.'],
        },
        {
          id: 'A-Q1c',
          label: '(c)',
          type: 'long',
          points: 6,
          rows: 12,
          validityDeductions: true,
          prompt:
            'Evaluate the study’s internal, external, construct and conclusion validity. For EACH type, give a rating (strong / moderate / weak) and justify it with at least one strength AND at least one weakness.',
          placeholder: 'Internal validity: [rating]. Strength: … Weakness: …\nExternal validity: …\nConstruct validity: …\nConclusion validity: …',
          model: [
            'Internal — Weak. Strength: there is a comparison group and a before/after measure. Weaknesses: participants chose their own group (selection bias — the “trouble sleeping” group started lower, 4.1 vs 6.5); no placebo glasses; the researcher knew who wore glasses and ran the interviews (not blind → experimenter bias); glasses were worn at home unsupervised, so compliance is unknown.',
            'External — Weak. Strength: real-life home setting. Weakness: only 24 participants in total, all men aged 19–23 from one gaming club → cannot generalize to “all adults”.',
            'Construct — Weak (moderate accepted with justification). Strength: sleep quality is what the claim is about. Weakness: one self-rated 1–10 score; “insomnia” is never actually measured (no sleep duration or clinical measure), and expectations can bias self-report.',
            'Conclusion — Weak. Strength: the glasses group’s mean clearly rose (4.1 → 6.9). Weaknesses: no statistical test was reported; only 12 per group; the groups did not start equal and end almost the same (6.9 vs 6.5); “cure insomnia for all adults” is an overbroad, single-cause claim the data cannot support.',
          ].join('\n'),
          rubric: [
            '1.5 — Internal: rating + strength (0.5) + weakness such as selection bias / no placebo (0.5) + blinding or home-compliance check (0.5).',
            '1.5 — External: rating + strength (0.5) + small TOTAL sample of 24 (0.5) + narrow demographic: men 19–23, one club (0.5).',
            '1.5 — Construct: rating + strength (0.5) + weakness: single self-report score / insomnia not measured (1.0).',
            '1.5 — Conclusion: rating + strength (0.5) + “no statistical test reported” (0.5) + critique of the overbroad / single-cause claim (0.5).',
            'Apply the −0.5 validity deductions (see Section 4 rules) on top of missing rubric items.',
          ],
        },
        {
          id: 'A-Q1d',
          label: '(d)',
          type: 'short',
          points: 2,
          rows: 3,
          prompt: 'The “trouble sleeping” students chose to be in the glasses group. Name this multiple-group threat to internal validity and explain how the researcher should have prevented it.',
          model: 'Selection bias — the groups were not comparable at baseline (one group already slept badly), so differences may come from who was in each group, not the glasses. Fix: randomization (randomly assign participants to conditions by chance, not choice).',
          rubric: ['1 — Names selection bias and explains non-comparable groups at baseline.', '1 — Fix: random assignment / randomization.'],
        },
      ],
    },
    {
      id: 'A-Q2',
      number: 2,
      area: AREA_LABELS[2],
      title: 'The Great Parking Debate',
      sources: ['Case Study — The Great Parking Debate', 'Research Methods (Dr. Fady Michel)'],
      intro:
        'Lisa thinks drivers leave a parking space more slowly when another car is waiting (“we defend our territory”). Katelyn thinks they hurry. Use Table A1 to answer parts (a)–(d).',
      figures: [
        {
          kind: 'table',
          id: 'A-T1',
          title: 'Table A1 — What the researchers did in each part of the case',
          caption: 'Times are mean seconds from opening the car door to fully leaving the space.',
          headers: ['Part', 'What the researchers did', 'Result'],
          rows: [
            ['II–III', 'Stood at a mall entrance and timed 200 departing drivers; noted passengers and whether another car was waiting. Drivers did not know they were watched.', 'Car waiting 39.03 s vs. no car waiting 32.15 s; with passengers 37.45 s vs. alone 30.64 s'],
            ['IV–V', 'Drove their own car into the lot: no waiting car, low intrusion (waits 4 spaces away) or high intrusion (waits, signals, honks once); waiting car was low status (1985 Nissan Maxima) or high status (Infiniti Q45 / Lexus SC400).', 'No intrusion 26.45 s · low 30.80 s · high 42.75 s; car status: no significant effect'],
            ['VI', 'Asked people how another driver waiting would change their leaving time (1 = shorter · 4 = no effect · 7 = longer), for themselves and for others.', 'Own: low intrusion 1.87, high 4.88 · Others: low 2.83, high 4.40'],
          ],
        },
      ],
      parts: [
        {
          id: 'A-Q2a',
          label: '(a)',
          type: 'short',
          points: 3,
          rows: 4,
          prompt: 'Name the research method used in Parts II–III, Parts IV–V and Part VI. For each, give one clue from Table A1 that identifies the method.',
          model: 'Parts II–III: naturalistic observation — real drivers in a real setting, nothing manipulated, drivers unaware. Parts IV–V: controlled experiment — the researchers manipulated the IV (intrusion level and car status) with their own car and measured departure time. Part VI: self-report survey — people rated their own and others’ behavior on a 1–7 scale.',
          rubric: ['1 — Naturalistic observation + clue (0.5 + 0.5).', '1 — Controlled experiment + clue: researchers manipulated intrusion (0.5 + 0.5).', '1 — Self-report survey + clue: rating scale / opinions (0.5 + 0.5).'],
        },
        {
          id: 'A-Q2b',
          label: '(b)',
          type: 'mcq',
          points: 1,
          prompt: 'Which conclusion can ONLY be drawn from Parts IV–V?',
          options: [
            'Drivers traveling with passengers leave more slowly.',
            'Intrusion by a waiting car causes drivers to take longer to leave.',
            'People believe they leave faster when someone quietly waits.',
            'High-status waiting cars cause drivers to leave faster.',
          ],
          correctIndex: 1,
          model: 'B — Only the controlled experiment can support cause-and-effect. A is observational, C is a survey belief, D is false (no significant effect of status).',
          rubric: ['1 — Option B only.'],
        },
        {
          id: 'A-Q2c',
          label: '(c)',
          type: 'long',
          points: 4,
          rows: 9,
          prompt:
            'Explain why the researchers did not stop after the observation in Parts II–III, what Parts IV–V fixed, and whose hypothesis (Lisa’s or Katelyn’s) the evidence supports.',
          model: [
            'The observation showed drivers took ~7 s longer when a car was waiting (39.03 vs 32.15 s), which fits Lisa — but nothing was controlled. The waiting car’s type, the waiting driver’s behavior and passengers (37.45 vs 30.64 s) are confounds, so observation can only describe, not show cause.',
            'In Parts IV–V the researchers supplied and controlled the waiting car, manipulated intrusion (none / low / high) and status (low / high), and measured seconds to leave. Departure slowed as intrusion increased (26.45 → 30.80 → 42.75 s); car status had no significant effect.',
            'Because only the experiment can establish cause-and-effect, the evidence supports Lisa: intrusion causes drivers to leave more slowly (territorial defense).',
          ].join('\n'),
          rubric: [
            '1 — Observation result (39.03 vs 32.15 s) and why it cannot show cause (no control / confounds named).',
            '1 — What the experiment did: researchers controlled the waiting car and manipulated intrusion (IV) and measured departure time (DV).',
            '1 — Correct experimental results (26.45 / 30.80 / 42.75 s; status not significant).',
            '1 — Supports Lisa, with the causal link attributed to the experiment.',
          ],
        },
        {
          id: 'A-Q2d',
          label: '(d)',
          type: 'short',
          points: 2,
          rows: 3,
          prompt: 'In Part VI, people rated their own leaving time 1.87 under low intrusion. What does this reveal, and which weakness of surveys does it illustrate?',
          model: 'A rating of 1.87 (below 4) means people believe they would leave faster when someone quietly waits — the opposite of what drivers actually did. It shows the self-report weakness of surveys: people lack insight or want to look good, so surveys reveal beliefs, not behavior, and cannot show cause-and-effect.',
          rubric: ['1 — Correct reading: people believe they leave faster, contradicting the observed/experimental behavior.', '1 — Names the self-report weakness (poor self-insight / social desirability / beliefs ≠ behavior).'],
        },
      ],
    },
    {
      id: 'A-Q3',
      number: 3,
      area: AREA_LABELS[3],
      title: 'Central Tendency & Visual Data',
      sources: ['Statistics Quiz (corrected key)', 'Week 10 Central Tendency', 'Week 12 Visual data representation'],
      intro: 'Answer parts (a)–(d). Use Figures A1 and A2 where indicated.',
      figures: [
        {
          kind: 'histogram',
          id: 'A-F1',
          title: 'Figure A1 — Time taken to finish a lab quiz (30 students)',
          caption: 'Continuous intervals; each interval includes its lower bound.',
          xLabel: 'Completion time (minutes)',
          yLabel: 'Number of students (frequency)',
          bins: [
            { label: '10–20', count: 3 },
            { label: '20–30', count: 8 },
            { label: '30–40', count: 11 },
            { label: '40–50', count: 6 },
            { label: '50–60', count: 2 },
          ],
        },
        {
          kind: 'skew',
          id: 'A-F2',
          title: 'Figure A2 — Monthly mobile data used by AUC students',
          caption: 'Three vertical lines X, Y and Z mark the mean, the median and the mode (not in that order).',
          xLabel: 'Mobile data per month (GB)',
          xMax: 20,
          shapeK: 3,
          scaleTheta: 2,
          markers: [
            { key: 'X', x: 4 },
            { key: 'Y', x: 5.35 },
            { key: 'Z', x: 6 },
          ],
          dataNote:
            'Smooth distribution curve, peak at 4 GB, long tail extending to the right up to 20 GB (positively skewed). Line X is at 4 GB (at the peak), line Y at 5.35 GB, line Z at 6.0 GB (furthest toward the long right tail).',
        },
      ],
      parts: [
        {
          id: 'A-Q3a',
          label: '(a)',
          type: 'short',
          points: 3,
          rows: 4,
          prompt: 'The AUC clinic recorded these wait times (minutes) for 9 students: 4, 6, 5, 7, 5, 48, 6, 5, 8. Calculate the mean, the median and the mode. Show your working.',
          model: 'Sum = 94, n = 9 → mean = 94 ÷ 9 ≈ 10.4 min. Ordered: 4, 5, 5, 5, 6, 6, 7, 8, 48 → median = (9 + 1) ÷ 2 = 5th value = 6 min. Mode = 5 min (appears 3 times).',
          rubric: ['1 — Mean ≈ 10.4 min with working (sum 94 ÷ 9).', '1 — Median = 6 min (data ordered first).', '1 — Mode = 5 min.'],
        },
        {
          id: 'A-Q3b',
          label: '(b)',
          type: 'short',
          points: 2,
          rows: 3,
          prompt: 'Which measure of central tendency best describes a typical wait at the clinic? Justify your choice using the data.',
          model: 'The median (6 min). The 48-minute wait is an outlier that pulls the mean up to ~10.4 min — higher than 8 of the 9 waits — while the median is unaffected by outliers (same logic as Stats Quiz Q3).',
          rubric: ['1 — Chooses the median.', '1 — Justifies with the 48-min outlier pulling the mean up / median resistant to outliers.'],
        },
        {
          id: 'A-Q3c',
          label: '(c)',
          type: 'mcq',
          points: 1,
          prompt: 'Figure A2 is positively skewed. Which line marks the MEAN?',
          options: [
            'Line X (at the peak of the curve).',
            'Line Y (between the other two lines).',
            'Line Z (furthest toward the long right tail).',
            'All three lines are the same point in a skewed distribution.',
          ],
          correctIndex: 2,
          model: 'C — In positively (right) skewed data, mean > median > mode: the outliers in the long right tail pull the mean furthest right (Z). X = mode (peak), Y = median.',
          rubric: ['1 — Option C only.'],
        },
        {
          id: 'A-Q3d',
          label: '(d)',
          type: 'long',
          points: 4,
          rows: 8,
          prompt:
            'Look at Figure A1. (i) Why do the bars touch, and what type of variable is plotted? (ii) What is the modal class? (iii) A classmate redraws the graph with gaps between the bars and sorts the intervals from tallest to shortest. Explain BOTH errors.',
          model: [
            '(i) Completion time is a continuous quantitative variable grouped into consecutive intervals with no gaps between them, so the bars touch (a histogram).',
            '(ii) Modal class = 30–40 minutes (11 students, the tallest bar).',
            '(iii) Gaps between bars turn it into a bar chart, which is for categorical data, not continuous intervals. Sorting by height breaks the numerical scale: histogram intervals must stay in numerical order on the x-axis (10–20, 20–30, …), otherwise the shape of the distribution is lost (Stats Quiz Q5 options B and C).',
          ].join('\n'),
          rubric: [
            '1 — Bars touch because the variable is continuous and the intervals are consecutive.',
            '1 — Modal class 30–40 min.',
            '1 — Gaps = bar chart for categorical data.',
            '1 — Intervals must stay in numerical order (sorting by height is wrong).',
          ],
        },
      ],
    },
    {
      id: 'A-Q4',
      number: 4,
      area: AREA_LABELS[4],
      title: 'Document Study — “FocusMax Proves Energy Drinks Boost Grades”',
      sources: ['Outlining Workshop (Engy Mito)', 'Lecture 6 Fallacies, Inferences & Assumptions', 'Lecture 7 Argument mapping', 'Week 10 Error bars & p-values'],
      intro: 'Read the campus-bulletin article (paragraphs are numbered), Table A2 and Figure A3, then answer parts (a)–(e).',
      stimulus: {
        title: 'Campus Bulletin — “FocusMax Proves Energy Drinks Boost Grades”',
        numbered: true,
        paragraphs: [
          'Every student should drink FocusMax before exams. Millions of students worldwide already start their day with it, so it clearly works.',
          'In a new study funded by FocusMax Ltd., 40 volunteers recruited at the campus gym took a 20-question memory quiz. Twenty drank a can of FocusMax; twenty drank water. Everyone knew what they were drinking, and the researchers who scored the quizzes knew too.',
          'The FocusMax group scored an average of 78%, compared with 72% for the water group (Table A2, Figure A3). The researchers reported p = 0.21. “This proves FocusMax boosts memory for every student,” said lead author Dr. Hany, a former Olympic swimmer.',
          'Last semester, students who bought FocusMax at the campus shop earned higher GPAs than students who did not, which shows the drink causes better grades.',
          'The university has only two choices: sell FocusMax in every cafeteria, or watch grades collapse.',
        ],
      },
      figures: [
        {
          kind: 'table',
          id: 'A-T2',
          title: 'Table A2 — Memory quiz results reported in the article',
          caption: 'Two-group comparison reported by the researchers: p = 0.21.',
          headers: ['Group', 'n', 'Mean score (%)', 'Standard deviation (SD)'],
          rows: [
            ['FocusMax', '20', '78', '14'],
            ['Water', '20', '72', '15'],
          ],
        },
        {
          kind: 'errorbars',
          id: 'A-F3',
          title: 'Figure A3 — Mean memory score ± 1 SD',
          caption: 'Error bars show ±1 standard deviation. Reported p = 0.21.',
          yLabel: 'Memory quiz score (%)',
          yMin: 0,
          yMax: 100,
          errorLabel: '±1 SD',
          panels: [
            {
              title: 'FocusMax study',
              n: 'n = 20 per group',
              p: 'p = 0.21',
              bars: [
                { label: 'FocusMax', mean: 78, low: 64, high: 92 },
                { label: 'Water', mean: 72, low: 57, high: 87 },
              ],
            },
          ],
        },
      ],
      parts: [
        {
          id: 'A-Q4a',
          label: '(a)',
          type: 'long',
          points: 3,
          rows: 8,
          prompt:
            'Make a reverse outline of the article: write its thesis (main claim), then one numbered sentence summarizing each of ¶1–¶5. Finish by naming the paragraph whose evidence is weakest or does not actually support the thesis, and say why.',
          placeholder: 'Thesis: …\n1. …\n2. …\n3. …\n4. …\n5. …\nWeakest paragraph: ¶… because …',
          model: [
            'Thesis: every student should drink FocusMax before exams because it boosts memory and grades.',
            '1. Popularity: millions drink it, so it must work.',
            '2. Method: 40 gym volunteers, FocusMax vs. water, nobody blinded, study funded by the company.',
            '3. Results: 78% vs 72%, p = 0.21, presented by the lead author as “proof” for every student.',
            '4. Students who bought FocusMax had higher GPAs, so the drink “causes” better grades.',
            '5. Either sell FocusMax everywhere or grades will collapse.',
            'Weakest: ¶3 — the article’s own data are not statistically significant (p = 0.21 > 0.05), so the key evidence does not support the thesis (¶4 is only correlational; ¶1 and ¶5 give no evidence at all — any one of these with a reason is accepted).',
          ].join('\n'),
          rubric: [
            '1 — Thesis stated accurately.',
            '1 — At least 4 of the 5 paragraph summaries correct and numbered.',
            '1 — Identifies a weak / non-supporting paragraph with a valid reason (p = 0.21, correlation only, or no evidence).',
          ],
        },
        {
          id: 'A-Q4b',
          label: '(b)',
          type: 'short',
          points: 2,
          rows: 4,
          prompt: 'Identify TWO different logical fallacies in the article. For each, quote (or point to) the sentence and name the fallacy.',
          model: 'Any two: ¶1 “Millions … so it clearly works” = ad populum (bandwagon). ¶3 a former Olympic swimmer as the authority on memory = appeal to (irrelevant) authority. ¶4 buyers had higher GPAs so the drink causes better grades = post hoc / false cause (correlation treated as causation). ¶5 “only two choices” = false dichotomy (either-or). ¶3 “every student” from 40 gym volunteers = hasty generalization.',
          rubric: ['1 — First fallacy: correct name + matching sentence (0.5 + 0.5).', '1 — Second, different fallacy: correct name + matching sentence (0.5 + 0.5).'],
        },
        {
          id: 'A-Q4c',
          label: '(c)',
          type: 'short',
          points: 1,
          rows: 2,
          prompt: 'State one unstated assumption the author relies on in ¶4.',
          model: 'That students who bought FocusMax were otherwise similar to those who did not (same study habits, motivation, money, course load) — i.e., nothing else explains the GPA difference. Take-it-away test: if this were false, the causal conclusion collapses.',
          rubric: ['1 — A genuine hidden assumption linking the GPA evidence to the causal conclusion (no other cause / groups comparable).'],
        },
        {
          id: 'A-Q4d',
          label: '(d)',
          type: 'mcq',
          points: 1,
          prompt: 'Using Table A2 and Figure A3, which conclusion is justified?',
          options: [
            'FocusMax significantly improves memory because 78 is higher than 72.',
            'The difference is not statistically significant (p = 0.21 > 0.05) and the ±1 SD error bars overlap heavily, so the data do not support the claim.',
            'p = 0.21 means there is a 21% chance that FocusMax works.',
            'The study proves that drinking water lowers memory scores.',
          ],
          correctIndex: 1,
          model: 'B — p > 0.05 means we fail to reject H₀, and heavily overlapping SD bars suggest the groups may not really differ. (C is the classic p-value misreading.)',
          rubric: ['1 — Option B only.'],
        },
        {
          id: 'A-Q4e',
          label: '(e)',
          type: 'long',
          points: 3,
          rows: 8,
          prompt:
            'Map the article’s argument for its main conclusion: list the premises (P1, P2, …) and the conclusion (C), state whether the premises are independent or linked and why, then add one objection based on the study’s data or design.',
          placeholder: 'C: …\nP1: …\nP2: …\nP3: …\nIndependent or linked? …\nObjection: …',
          model: [
            'C: Every student should drink FocusMax before exams.',
            'P1: Millions of students already drink it (¶1). P2: The study group scored 78% vs 72% (¶3). P3: Dr. Hany says it proves FocusMax boosts memory (¶3). P4: Buyers earned higher GPAs (¶4).',
            'Independent premises — each is offered as a separate reason that supports C on its own (removing one leaves the others standing), so each gets its own arrow to C.',
            'Objection: p = 0.21 is not significant; nobody was blinded; volunteers came only from the gym; the company funded the study (conflict of interest); the GPA link is only correlational.',
          ].join('\n'),
          rubric: [
            '1 — Conclusion + at least 3 correct premises.',
            '1 — Correctly classifies the premises as independent, with the remove-one-premise reason.',
            '1 — A relevant objection grounded in the data or design.',
          ],
        },
      ],
    },
  ],
};

/* ------------------------------------------------------------------ */
/* SAMPLE FINAL B                                                       */
/* ------------------------------------------------------------------ */

const FINAL_B: SampleFinal = {
  id: 'final-b',
  letter: 'B',
  title: 'Sample Final Exam B',
  subtitle: 'Mindfulness app · Parking experiment + food coloring case · Commute times & error bars · Green-tea cream report',
  minutes: 120,
  questions: [
    {
      id: 'B-Q1',
      number: 1,
      area: AREA_LABELS[1],
      title: 'A Mindfulness App and Exam Anxiety',
      sources: ['Validity Assignment + Professor Feedback', 'Research Methods (Dr. Fady Michel)', 'Week 8 Research Validity'],
      intro: 'Read the study summary, then answer parts (a)–(d).',
      stimulus: {
        title: 'Study summary',
        paragraphs: [
          'A psychology lecturer developed a mindfulness app and tested it on 18 volunteers from her own Thursday class (all women aged 18–20).',
          'In Week 5, before midterms, students completed a 10-item anxiety questionnaire (scored 0–40). They then used the app at home for 10 minutes a day for three weeks; no one checked whether they actually used it.',
          'Four students who found the app “boring” stopped attending and were removed from the results. The post-test was given in Week 9, right after the midterm break. The lecturer scored all the questionnaires herself.',
          'Average anxiety fell from 28 to 21 (a 25% drop). No statistical test was reported. The lecturer concluded: “The app eliminates exam anxiety in university students.” In a separate data set, minutes of app use and anxiety score had a correlation of r = −0.62.',
        ],
      },
      figures: [],
      parts: [
        {
          id: 'B-Q1a',
          label: '(a)',
          type: 'mcq',
          points: 1,
          prompt: 'This design most closely matches which of Dr. Fady Michel’s three nicotine setups?',
          options: [
            'Setup I — one group is tested, treated and retested, with no control group.',
            'Setup II — an experimental group plus a control group that refrains.',
            'Setup III — a placebo-controlled design (nicotine vs. fake patch).',
            'None — it is a correlational study.',
          ],
          correctIndex: 0,
          model: 'A — one group, pre-test → app → post-test, no comparison group: the weakest setup, because any change could be due to time, practice or expectation.',
          rubric: ['1 — Option A only.'],
        },
        {
          id: 'B-Q1b',
          label: '(b)',
          type: 'short',
          points: 2,
          rows: 4,
          prompt: 'Name TWO single-group threats to internal validity that could explain the drop in anxiety. Link each one to a specific detail of the study.',
          model: 'Any two: History — the midterm break (exams over) happened between the pre- and post-test. Mortality / attrition — 4 bored students dropped out and were removed; those who stayed may differ. Testing — taking the questionnaire in Week 5 may change how students answer in Week 9. Maturation — students naturally settle into the semester over 4 weeks. Instrumentation — the lecturer scored every questionnaire herself, so her scoring could shift during the study.',
          rubric: ['1 — First threat named correctly + linked to a study detail (0.5 + 0.5).', '1 — Second, different threat named correctly + linked (0.5 + 0.5).'],
        },
        {
          id: 'B-Q1c',
          label: '(c)',
          type: 'long',
          points: 6,
          rows: 12,
          validityDeductions: true,
          prompt:
            'Evaluate the study’s internal, external, construct and conclusion validity. For EACH type, give a rating (strong / moderate / weak) and justify it with at least one strength AND at least one weakness.',
          placeholder: 'Internal validity: [rating]. Strength: … Weakness: …\nExternal validity: …\nConstruct validity: …\nConclusion validity: …',
          model: [
            'Internal — Weak. Strength: the same people are measured before and after. Weaknesses: no control group (history: midterm break; attrition: 4 dropped out); the lecturer who built the app scored the questionnaires (nobody blind → experimenter bias); the app was used at home unsupervised, so we do not know whether it was used.',
            'External — Weak. Strength: real students during a real semester. Weakness: only 18 volunteers in total (14 analysed), all women aged 18–20 from one class → cannot generalize to “university students”.',
            'Construct — Moderate. Strength: a structured 10-item anxiety questionnaire. Weakness: one self-report measure of general anxiety, not specifically exam anxiety; app use was never verified, so the “treatment” is unclear.',
            'Conclusion — Weak. Strength: a sizeable mean drop (28 → 21). Weaknesses: no statistical test was reported; tiny sample with attrition; “eliminates” overclaims a 25% drop and is a single-cause claim that ignores the midterm break.',
          ].join('\n'),
          rubric: [
            '1.5 — Internal: rating + strength (0.5) + weakness such as no control group / history / attrition (0.5) + blinding or unsupervised home-use check (0.5).',
            '1.5 — External: rating + strength (0.5) + small TOTAL sample (18 / 14) (0.5) + narrow demographic: women 18–20, one class (0.5).',
            '1.5 — Construct: rating + strength (0.5) + weakness: single self-report / exam anxiety not specifically measured / use unverified (1.0).',
            '1.5 — Conclusion: rating + strength (0.5) + “no statistical test reported” (0.5) + critique of “eliminates” / single-cause claim (0.5).',
            'Apply the −0.5 validity deductions (see Section 4 rules) on top of missing rubric items.',
          ],
        },
        {
          id: 'B-Q1d',
          label: '(d)',
          type: 'short',
          points: 1,
          rows: 2,
          prompt: 'State the direction and degree of the correlation r = −0.62, and say whether it proves that the app reduces anxiety.',
          model: 'Negative direction, moderate degree (0.25–0.75): more app use goes with lower anxiety. It does not prove causation — correlation cannot show which variable affects which, and a third variable (e.g., motivation) could explain both.',
          rubric: ['0.5 — Negative + moderate.', '0.5 — Correlation does not prove causation (with a reason).'],
        },
      ],
    },
    {
      id: 'B-Q2',
      number: 2,
      area: AREA_LABELS[2],
      title: 'Parking Experiment & the Food-Coloring Case',
      sources: ['Case Study — The Great Parking Debate', 'Week 8 Research Validity (food coloring & ADHD case)'],
      intro: 'Use Table B1 and the in-class case below to answer parts (a)–(d).',
      stimulus: {
        title: 'In-class case (Week 8): food coloring & ADHD',
        paragraphs: [
          '10 children were randomly assigned to two groups. One group ate fruits and vegetables for lunch; the other ate color-coated candies and cookies. Attention span was tested before and after lunch. The colored-food group showed a significant drop in attention, and the researchers concluded: “Food coloring consumption by people provokes symptoms of ADHD.”',
        ],
      },
      figures: [
        {
          kind: 'table',
          id: 'B-T1',
          title: 'Table B1 — The Great Parking Debate, Parts IV–VI',
          caption: 'Times are mean seconds from opening the car door to leaving the space. Survey scale: 1 = leave sooner · 4 = no effect · 7 = leave later.',
          headers: ['Part', 'Condition', 'Result'],
          rows: [
            ['IV–V (experiment)', 'No intrusion (no waiting car)', '26.45 s'],
            ['IV–V (experiment)', 'Low intrusion (researchers’ car waits 4 spaces away)', '30.80 s'],
            ['IV–V (experiment)', 'High intrusion (waits, signals, honks once)', '42.75 s'],
            ['IV–V (experiment)', 'Waiting car status: 1985 Nissan Maxima (low) vs. Infiniti Q45 / Lexus SC400 (high)', 'No significant effect'],
            ['VI (survey)', 'Own behavior · low intrusion / high intrusion', '1.87 / 4.88'],
            ['VI (survey)', 'Others’ behavior · low intrusion / high intrusion', '2.83 / 4.40'],
          ],
        },
      ],
      parts: [
        {
          id: 'B-Q2a',
          label: '(a)',
          type: 'short',
          points: 2,
          rows: 3,
          prompt: 'In the Parts IV–V experiment, identify the TWO independent variables (with their levels) and the dependent variable.',
          model: 'IV 1: intrusion — none / low (waits 4 spaces away) / high (waits, signals, honks). IV 2: status of the waiting car — low (1985 Nissan Maxima) vs. high (Infiniti Q45 / Lexus SC400). DV: seconds taken to leave the space after opening the car door.',
          rubric: ['0.75 — Intrusion with its three levels.', '0.75 — Car status with its two levels.', '0.5 — DV: departure time in seconds.'],
        },
        {
          id: 'B-Q2b',
          label: '(b)',
          type: 'mcq',
          points: 1,
          prompt: 'Car status had “no significant effect”. Which is the best interpretation?',
          options: [
            'It proves that a car’s status never affects drivers.',
            'The study found no statistically reliable evidence that status changed departure time — not finding significance is not proof of no difference.',
            'Status had a large effect that the researchers ignored.',
            'Drivers leave faster when an expensive car is waiting.',
          ],
          correctIndex: 1,
          model: 'B — p > 0.05 means we fail to reject H₀; it does not prove H₀ (Week 10: “p > 0.05 ≠ no difference”).',
          rubric: ['1 — Option B only.'],
        },
        {
          id: 'B-Q2c',
          label: '(c)',
          type: 'long',
          points: 4,
          rows: 9,
          prompt:
            'Lisa predicted drivers leave more slowly when someone waits (territorial defense); Katelyn predicted they hurry. Explain which prediction each method in the case supports (observation, experiment, survey), and why the survey results do not match what drivers actually did.',
          model: [
            'Observation (Parts II–III): drivers took 39.03 s with a car waiting vs 32.15 s without → slower → supports Lisa, but only as a description.',
            'Experiment (Parts IV–V): 26.45 → 30.80 → 42.75 s as intrusion rose → intrusion causes slower departure → supports Lisa, and it is the only causal evidence.',
            'Survey (Part VI): own low-intrusion rating 1.87 → people believe they would leave faster (Katelyn’s view); with a honk 4.88; and they rate others as slower than themselves.',
            'Mismatch: surveys capture beliefs and self-image, not behavior — people have poor insight into territorial behavior and want to appear considerate (self-report / subject bias), and surveys cannot show cause.',
          ].join('\n'),
          rubric: [
            '1 — Observation result + supports Lisa.',
            '1 — Experiment results + supports Lisa causally.',
            '1 — Survey result read correctly (1.87 → believe they leave faster).',
            '1 — Explains the mismatch via self-report weakness.',
          ],
        },
        {
          id: 'B-Q2d',
          label: '(d)',
          type: 'long',
          points: 3,
          rows: 7,
          prompt: 'For the food-coloring case, give TWO problems with the researchers’ conclusion, naming the type of validity each time, and propose ONE design fix.',
          model: [
            'Any two: Construct — only attention span was measured, not ADHD as a whole, and the conclusion says “people” but only children were studied. Internal — the candy lunch differs in sugar, not just coloring (confound), and there was no blinding. Conclusion (statistical) — only 10 children, so results could be due to chance; we do not know which statistical test was used. External — 10 children of unknown ages/backgrounds, one lunch on one day.',
            'Fix: give the control group identical colorless candies (placebo), keep children and testers blind (double-blind), and use a much larger sample.',
          ].join('\n'),
          rubric: ['1 — First problem with the correct validity type.', '1 — Second problem with a different, correct validity type.', '1 — A fix that addresses one of the problems (placebo candy / double-blind / larger sample).'],
        },
      ],
    },
    {
      id: 'B-Q3',
      number: 3,
      area: AREA_LABELS[3],
      title: 'Central Tendency, Skew & Error Bars',
      sources: ['Statistics Quiz (corrected key)', 'Week 10 Central Tendency', 'Week 10 Error bars & p-values', 'Week 12 Visual data representation'],
      intro: 'Answer parts (a)–(d). Use Figures B1 and B2 where indicated.',
      figures: [
        {
          kind: 'histogram',
          id: 'B-F1',
          title: 'Figure B1 — Daily commute time to AUC (60 students)',
          caption: 'Continuous intervals; each interval includes its lower bound.',
          xLabel: 'Commute time (minutes)',
          yLabel: 'Number of students (frequency)',
          bins: [
            { label: '0–15', count: 6 },
            { label: '15–30', count: 21 },
            { label: '30–45', count: 15 },
            { label: '45–60', count: 9 },
            { label: '60–75', count: 5 },
            { label: '75–90', count: 3 },
            { label: '90–105', count: 1 },
          ],
        },
        {
          kind: 'errorbars',
          id: 'B-F2',
          title: 'Figure B2 — Memory supplement vs. placebo in two studies',
          caption: 'Dots = mean score; error bars = 95% confidence interval. Note the y-axis starts at 50.',
          yLabel: 'Memory test score',
          yMin: 50,
          yMax: 100,
          errorLabel: '95% CI',
          panels: [
            {
              title: 'Study 1',
              n: 'n = 400 per group',
              p: 'p = 0.01',
              bars: [
                { label: 'Placebo', mean: 70, low: 69.5, high: 70.5 },
                { label: 'Supplement', mean: 71, low: 70.5, high: 71.5 },
              ],
            },
            {
              title: 'Study 2',
              n: 'n = 12 per group',
              p: 'p = 0.08',
              bars: [
                { label: 'Placebo', mean: 70, low: 60, high: 80 },
                { label: 'Supplement', mean: 82, low: 72, high: 92 },
              ],
            },
          ],
        },
      ],
      parts: [
        {
          id: 'B-Q3a',
          label: '(a)',
          type: 'short',
          points: 3,
          rows: 4,
          prompt: 'Using Figure B1: (i) describe the shape of the distribution and justify it; (ii) put the mean, median and mode in order from largest to smallest; (iii) name the modal class.',
          model: '(i) Positively (right) skewed — most students commute 15–45 min, with a long tail to the right out to 90–105 min. (ii) Mean > median > mode (the long right tail pulls the mean up). (iii) Modal class = 15–30 minutes (21 students).',
          rubric: ['1 — Positively / right skewed with the long right tail as justification.', '1 — Mean > median > mode.', '1 — Modal class 15–30 min.'],
        },
        {
          id: 'B-Q3b',
          label: '(b)',
          type: 'short',
          points: 3,
          rows: 5,
          prompt: 'Seven students scored 62, 75, 75, 80, 81, 84 and 90 on a quiz. (i) Find the mean, median and mode. (ii) An eighth student scores 20. Recalculate and explain what happens to each measure.',
          model: '(i) Sum = 547 → mean = 547 ÷ 7 ≈ 78.1; median = 4th value = 80; mode = 75. (ii) New data: 20, 62, 75, 75, 80, 81, 84, 90. Mean = 567 ÷ 8 ≈ 70.9 (drops sharply); median = (75 + 80) ÷ 2 = 77.5 (drops only slightly); mode stays 75. The outlier pulls the mean much more than the median.',
          rubric: ['1.5 — Mean ≈ 78.1, median 80, mode 75 (0.5 each).', '1.5 — New mean ≈ 70.9, new median 77.5, mode unchanged + the outlier explanation (0.5 each).'],
        },
        {
          id: 'B-Q3c',
          label: '(c)',
          type: 'mcq',
          points: 1,
          prompt: 'Study 1 in Figure B2 reports p = 0.01. Which interpretation is correct?',
          options: [
            'There is a 1% chance that the supplement works.',
            'If the supplement had no real effect, results at least this extreme would occur about 1% of the time, so H₀ is rejected at the 0.05 level.',
            'The supplement improves scores by a large, practically important amount.',
            'The null hypothesis has been proven completely false.',
          ],
          correctIndex: 1,
          model: 'B — the p-value is the probability of data at least this extreme if H₀ were true (Stats Quiz Q1 = C logic). It says nothing about effect size (C) and never proves anything (D).',
          rubric: ['1 — Option B only.'],
        },
        {
          id: 'B-Q3d',
          label: '(d)',
          type: 'long',
          points: 3,
          rows: 8,
          prompt:
            'Compare Study 1 and Study 2 in Figure B2. Which result is statistically significant? Which shows the bigger effect? What do the error bars tell you about each study, and what would you recommend?',
          model: [
            'Study 1 is statistically significant (p = 0.01 < 0.05), but the effect is tiny (+1 point, 70 → 71): statistical significance ≠ practical importance.',
            'Study 2 shows a much bigger difference (+12 points, 70 → 82) but is not significant (p = 0.08 > 0.05); this does not mean “no difference”. Its error bars are wide and overlap a lot → only 12 per group, noisy and less consistent data. Study 1’s narrow bars show very consistent data from a large sample.',
            'Recommendation: repeat Study 2 with a much larger sample; judge effect size separately from the p-value; even a significant result alone does not prove causation.',
          ].join('\n'),
          rubric: [
            '1 — Study 1 significant but small effect → statistical ≠ practical significance.',
            '1 — Study 2 bigger effect but not significant; wide/overlapping bars = small n / noisy data (p > 0.05 ≠ no difference).',
            '1 — Sensible recommendation (larger sample / judge effect size separately).',
          ],
        },
      ],
    },
    {
      id: 'B-Q4',
      number: 4,
      area: AREA_LABELS[4],
      title: 'Document Study — Green-Tea Cream Report',
      sources: ['Outlining Workshop (Engy Mito)', 'Validity Assignment (Ex 4 jewelweed model)', 'Lecture 9 Hypothesis'],
      intro: 'Read the short study report (paragraphs are numbered) and Figure B3, then answer parts (a)–(d).',
      stimulus: {
        title: 'Study report — “Green-Tea Cream Cures Acne”',
        numbered: true,
        paragraphs: [
          'Acne affects many university students. A popular dermatology blog claims that green-tea extract clears skin, so our team tested a green-tea cream.',
          'We boiled green-tea leaves for 40 minutes and mixed the liquid into a plain cream. We recruited 12 students from a campus skincare club, all of whom already had moderate acne. Each student took home two unlabelled jars — green-tea cream and plain cream — and applied one jar to the left cheek and the other to the right cheek, twice a day for 8 weeks. Students did not know which jar was which, but the researchers who counted the spots did.',
          'Figure B3 shows the average number of spots per cheek. The treated cheek had fewer spots in weeks 2–4, but by week 8 both cheeks were the same. No statistical test was reported.',
          'Conclusion: green-tea cream permanently cures acne and should be recommended to every student.',
        ],
      },
      figures: [
        {
          kind: 'line',
          id: 'B-F3',
          title: 'Figure B3 — Average acne spots per cheek over 8 weeks (n = 12)',
          caption: 'Solid line = green-tea cheek; dashed line = plain-cream cheek.',
          xLabel: 'Week',
          yLabel: 'Average spots per cheek',
          yMin: 0,
          yMax: 25,
          series: [
            { name: 'Green-tea cream', color: '#0f766e', points: [[0, 20], [2, 15], [4, 13], [6, 16], [8, 17]] },
            { name: 'Plain cream', color: '#b45309', dashed: true, points: [[0, 20], [2, 18], [4, 17], [6, 17], [8, 17]] },
          ],
        },
      ],
      parts: [
        {
          id: 'B-Q4a',
          label: '(a)',
          type: 'short',
          points: 2,
          rows: 4,
          prompt: 'Annotate the report: quote its main claim, then write the two margin notes you would put next to ¶2 — one “?” note (a question or confusion) and one “!” note (something you disagree with).',
          model: 'Main claim (¶4): “green-tea cream permanently cures acne and should be recommended to every student.” “?” note: Did boiling the leaves for 40 minutes destroy the active ingredient? / How do we know students used the right jar on the right cheek? “!” note: The researchers who counted spots knew which cheek was treated — not double-blind, so their counts could be biased.',
          rubric: ['1 — Main claim quoted accurately (from ¶4).', '0.5 — A relevant “?” note tied to ¶2.', '0.5 — A relevant “!” note tied to ¶2.'],
        },
        {
          id: 'B-Q4b',
          label: '(b)',
          type: 'long',
          points: 4,
          rows: 9,
          validityDeductions: true,
          prompt: 'Evaluate the study’s internal validity and conclusion validity. For each, give a rating (strong / moderate / weak), at least one strength and at least one weakness.',
          model: [
            'Internal — Weak to moderate. Strength: each student is their own control (one cheek each) and students did not know which jar was which. Weaknesses: only single-blind — the researchers counting spots knew which cheek was treated (bias); application was at home and unsupervised, so jars could be mixed up or skipped; boiling may have changed the treatment.',
            'Conclusion — Weak. Strength: a consistent within-person comparison over 8 weeks. Weaknesses: only 12 students; no statistical test was reported; the graph contradicts “permanently” (both cheeks equal by week 8); “cures” and “every student” are overbroad claims.',
          ].join('\n'),
          rubric: [
            '2 — Internal: rating + strength (0.5) + single-blind / researchers knew (0.75) + unsupervised home application (0.75).',
            '2 — Conclusion: rating + strength (0.5) + “no statistical test reported” (0.5) + small n (0.5) + claim contradicted by the graph / overclaim (0.5).',
            'Apply the −0.5 validity deductions (see Section 4 rules) on top of missing rubric items.',
          ],
        },
        {
          id: 'B-Q4c',
          label: '(c)',
          type: 'mcq',
          points: 1,
          prompt: 'What should the researchers’ null hypothesis (H₀) have been?',
          options: [
            'Green-tea cream reduces the number of acne spots.',
            'Green-tea cream makes no difference to the number of acne spots compared with plain cream.',
            'Acne affects many university students.',
            'Green-tea cream permanently cures acne.',
          ],
          correctIndex: 1,
          model: 'B — H₀ states no difference / no effect; A is the alternative hypothesis (H₁); C is background; D is the overclaimed conclusion.',
          rubric: ['1 — Option B only.'],
        },
        {
          id: 'B-Q4d',
          label: '(d)',
          type: 'short',
          points: 3,
          rows: 4,
          prompt: 'Read Figure B3. (i) In which week is the gap between the two cheeks largest, and how big is it? (ii) What happens by week 8? (iii) Does the figure support the word “permanently”? Explain.',
          model: '(i) Week 4: 13 vs 17 spots — a gap of 4 spots. (ii) The lines converge: both cheeks have 17 spots, so there is no difference. (iii) No — the benefit was temporary and disappeared by week 8, so the data contradict the “permanently cures” claim (just like the jewelweed graph in the Validity Assignment).',
          rubric: ['1 — Week 4, gap of 4 spots.', '1 — Converge / equal (17 vs 17) by week 8.', '1 — Does not support “permanently”, with reference to the data.'],
        },
      ],
    },
  ],
};

export const SAMPLE_FINALS: SampleFinal[] = [FINAL_A, FINAL_B];

export const examTotalPoints = (exam: SampleFinal) =>
  exam.questions.reduce((sum, q) => sum + q.parts.reduce((s, p) => s + p.points, 0), 0);

export const questionPoints = (q: ExamQuestion) => q.parts.reduce((s, p) => s + p.points, 0);

export const allParts = (exam: SampleFinal) => exam.questions.flatMap((q) => q.parts);
