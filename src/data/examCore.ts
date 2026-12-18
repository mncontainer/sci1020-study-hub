/**
 * TIER 1 — CORE EXAM SOURCES (highest priority)
 * Every fact in this file comes directly from the five Tier 1 files in the
 * "Scithink final" Drive folder. Keep entries short and exam-focused.
 */

export type CoreTab = 'plan' | 'validity' | 'methods' | 'cases' | 'stats';

export interface CoreSource {
  id: string;
  code: string;
  shortTitle: string;
  driveFileName: string;
  tab: CoreTab;
}

export const CORE_SOURCES: CoreSource[] = [
  {
    id: 'exam-email',
    code: 'EMAIL',
    shortTitle: 'Final Exam Topics (Prof. Youssef, 15 Dec)',
    driveFileName: 'Final Exam Topics Email - Youssef Abdel Aziz.jpg',
    tab: 'plan',
  },
  {
    id: 'stats-quiz',
    code: 'STATS QUIZ',
    shortTitle: 'Official Statistics Quiz (Corrected Key)',
    driveFileName: 'Statistics Quiz Questions and Answers',
    tab: 'stats',
  },
  {
    id: 'validity-assign',
    code: 'VALIDITY HW',
    shortTitle: 'Validity Assignment + Professor Feedback',
    driveFileName: 'Validity Assignment Instructions & Professor Feedback',
    tab: 'validity',
  },
  {
    id: 'parking-case',
    code: 'PARKING CASE',
    shortTitle: 'The Great Parking Debate',
    driveFileName: 'Case Study - The Great Parking Debate.pdf',
    tab: 'cases',
  },
  {
    id: 'fady-methods',
    code: 'METHODS',
    shortTitle: 'Research Methods (Dr. Fady Michel)',
    driveFileName: 'Research Methods - Dr. Fady Michel.pdf',
    tab: 'methods',
  },
];

export const CORE_SOURCE_BY_ID: Record<string, CoreSource> = Object.fromEntries(
  CORE_SOURCES.map((s) => [s.id, s])
);

/* ------------------------------------------------------------------ */
/* 1. EXAM EMAIL — the 4 areas                                         */
/* ------------------------------------------------------------------ */

export interface ExamArea {
  number: number;
  emailWording: string;
  title: string;
  tab: CoreTab;
  sources: string[];
  mustKnow: string[];
}

export const EXAM_EMAIL_META = {
  from: 'Youssef Abdel Aziz',
  course: 'SCI102011 – Scientific Thinking (Fall 2026)',
  date: '15 Dec 2026',
  subject: 'Reiterating topics covered in final exam',
  note: 'A review of the central tendency statistics in the format of an ungraded quiz can be found on Canvas.',
};

export const EXAM_AREAS: ExamArea[] = [
  {
    number: 1,
    emailWording: 'Research validity and research methods',
    title: 'Research Validity & Methods',
    tab: 'validity',
    sources: ['validity-assign', 'fady-methods'],
    mustKnow: [
      'Rate all 4 validities (strong / moderate / weak) with a strength AND a weakness each.',
      'Identify the 5 methods instantly; only the Experimental method shows cause and effect.',
      'Nicotine: placebo-patch setup (III) is the most reliable. Correlation degree: 0–0.25 low · 0.25–0.75 moderate · 0.75–1 high.',
    ],
  },
  {
    number: 2,
    emailWording: 'Case studies seen in class',
    title: 'Case Studies Seen in Class',
    tab: 'cases',
    sources: ['parking-case'],
    mustKnow: [
      'Parking Debate method chain: Naturalistic Observation → Controlled Experiment → Self-Report Survey.',
      'Know the numbers: 39.03 s vs 32.15 s (observed); 42.75 / 30.80 / 26.45 s (experiment); car status had no significant effect.',
      'Survey twist: people think they leave faster (1.87) when someone quietly waits; they actually leave slower.',
    ],
  },
  {
    number: 3,
    emailWording: 'Central tendency statistics',
    title: 'Central Tendency Statistics',
    tab: 'stats',
    sources: ['stats-quiz'],
    mustKnow: [
      'Corrected key: Q1 = C · Q2 = A · Q3 = B (Median) · Q4 = B · Q5 = histogram with touching bars.',
      'Skewed data with outliers (millionaires) → report the Median, not the Mean.',
      'p < 0.05 = data this extreme would happen < 5% of the time if H₀ were true. Not "5% chance the hypothesis is true" and not "large effect".',
    ],
  },
  {
    number: 4,
    emailWording: 'Document study (e.g.: major assignments)',
    title: 'Document Study (Major Assignments)',
    tab: 'validity',
    sources: ['validity-assign', 'parking-case'],
    mustKnow: [
      'Expect a short study write-up or passage: outline its thesis and topic sentences (reverse outline), annotate claims vs. evidence, and spot hidden assumptions or fallacies.',
      'Evaluate any study write-up like the 4 Validity Assignment exercises using the professor’s deduction checklist below.',
      'Read graphs and tables in the document: does the data actually support the claim? (e.g., jewelweed graph contradicts the conclusion).',
    ],
  },
];

/* ------------------------------------------------------------------ */
/* 2. STATISTICS QUIZ — corrected key                                   */
/* ------------------------------------------------------------------ */

export interface StatsKeyRow {
  q: number;
  topic: string;
  canvasDefault: string | null;
  correct: string;
  why: string;
}

export const STATS_KEY: StatsKeyRow[] = [
  {
    q: 1,
    topic: 'Meaning of p < 0.05',
    canvasDefault: 'A',
    correct: 'C',
    why: 'Data at least this extreme would occur < 5% of the time if H₀ were true → reject H₀ (statistically significant).',
  },
  {
    q: 2,
    topic: 'Mean / median / mode definitions',
    canvasDefault: null,
    correct: 'A',
    why: 'Mean = arithmetic average · Median = middle value when ordered · Mode = most frequent value.',
  },
  {
    q: 3,
    topic: 'Skewed household incomes',
    canvasDefault: 'A (Mean)',
    correct: 'B (Median)',
    why: 'Multi-million salaries are outliers that pull the mean up; the median is unaffected by outliers.',
  },
  {
    q: 4,
    topic: 'Interpreting p = 0.02',
    canvasDefault: 'A',
    correct: 'B',
    why: '0.02 < 0.05 → unlikely due to chance alone; practical importance / effect size must be judged separately.',
  },
  {
    q: 5,
    topic: 'Build the seed histogram',
    canvasDefault: null,
    correct: 'Option A (histogram, touching bars)',
    why: 'Germination time is continuous, grouped in consecutive intervals → ordered on x-axis, frequency on y-axis, bars touch.',
  },
];

export const SEED_TABLE = {
  headers: ['Germination Time (Days)', 'Number of Seeds (Frequency)'],
  rows: [
    ['1 – 3', '4'],
    ['4 – 6', '11'],
    ['7 – 9', '9'],
    ['10 – 12', '6'],
  ],
};

export const HISTOGRAM_OPTIONS = [
  { option: 'A', verdict: 'Correct', reason: 'Time on x-axis in order, frequency on y-axis, heights 4 · 11 · 9 · 6, bars touching.' },
  { option: 'B', verdict: 'Wrong', reason: 'Gaps between bars = a bar chart for categorical data, not a histogram.' },
  { option: 'C', verdict: 'Wrong', reason: 'Intervals out of numerical order (1–3, 10–12, 7–9, 4–6).' },
  { option: 'D', verdict: 'Wrong', reason: 'Axes flipped (time on y-axis, frequency on x-axis).' },
];

/* ------------------------------------------------------------------ */
/* 3. VALIDITY ASSIGNMENT — framework, deductions, 4 exercises          */
/* ------------------------------------------------------------------ */

export const VALIDITY_FRAMEWORK = [
  {
    type: 'Internal',
    question: 'Did the treatment actually cause the outcome in this study?',
    threats: 'Alternative explanations, confounds, environment, no blinding (researcher / observer bias), home-application compliance.',
  },
  {
    type: 'External',
    question: 'Do the conclusions generalize to other people, places, and times?',
    threats: 'Small sample, non-random sampling, unusual populations / settings, narrow age groups, pre-selected participants.',
  },
  {
    type: 'Construct',
    question: 'Do the program and measures really represent the concepts?',
    threats: 'Labeling accuracy, measure misses part of the construct, treatment integrity (raw leaves / boiled extract vs. active compound).',
  },
  {
    type: 'Conclusion',
    question: 'Are the conclusions about relationships in the data reasonable?',
    threats: 'Sample size / power, no statistical tests, inconsistent data, overclaiming (single-cause claims, claims the data contradict).',
  },
];

export interface PointSaver {
  id: string;
  validity: 'Internal' | 'External' | 'Conclusion';
  rule: string;
  detail: string;
  lostOn: string;
}

/** The professor's exact deductions (−0.5 each, −2.0 total) turned into rules. */
export const POINT_SAVERS: PointSaver[] = [
  {
    id: 'ps-internal-weakness',
    validity: 'Internal',
    rule: 'Never list strengths alone — always name the weaknesses.',
    detail: 'Name environment confounds (e.g., the prison setting) and observer bias (e.g., guards reporting the violations).',
    lostOn: 'Exercise 2 · Lithium · −0.5',
  },
  {
    id: 'ps-conclusion-stats',
    validity: 'Conclusion',
    rule: 'Check whether statistical tests were reported and attack single-cause claims.',
    detail: 'Say "no statistical tests were reported" and critique claims like "biochemistry alone causes aggression".',
    lostOn: 'Exercise 2 · Lithium · −0.5',
  },
  {
    id: 'ps-external-sample',
    validity: 'External',
    rule: 'Always cite the small total sample size alongside age / demographic limits.',
    detail: '"Only 20 people in total" must appear next to "the age groups differ".',
    lostOn: 'Exercise 3 · Ginkgo · −0.5',
  },
  {
    id: 'ps-internal-blinding',
    validity: 'Internal',
    rule: 'Check single-blind vs. double-blind, and unsupervised home application.',
    detail: 'If researchers knew who got what, it is only single-blind (bias risk). Unsupervised home use means bottles could be mixed up or not applied 4×/day.',
    lostOn: 'Exercise 4 · Jewelweed · −0.5',
  },
];

export const ANSWER_FORMULA =
  '[Validity type]: [Strong / Moderate / Weak]. Strength: … . Weakness: … (always at least one). Therefore … .';

export type Rating = 'Strong' | 'Moderate' | 'Weak';

export interface ValidityVerdict {
  type: 'Internal' | 'External' | 'Construct' | 'Conclusion';
  rating: Rating;
  submitted?: string;
  deduction?: string;
  fullMarks: string[];
}

export interface ValidityExercise {
  id: string;
  number: number;
  title: string;
  hook: string;
  facts: string[];
  graded: boolean;
  verdicts: ValidityVerdict[];
}

export const VALIDITY_EXERCISES: ValidityExercise[] = [
  {
    id: 'ex-1',
    number: 1,
    title: 'Food Coloring & Competency',
    hook: '10 children, colored candy vs. fruit & vegetables',
    graded: false,
    facts: [
      '10 children randomly assigned to 2 lunch groups.',
      'Group A: fruits & vegetables. Group B: color-coated candies & cookies.',
      'Drawing + puzzle before and after lunch.',
      'Colored-food group showed a "marked decrease" → "food coloring decreases human competency".',
    ],
    verdicts: [
      {
        type: 'Internal',
        rating: 'Weak',
        fullMarks: [
          'Strength: random assignment and a before/after test.',
          'Weakness: the lunches differ in far more than coloring (sugar, candy vs. vegetables), so sugar is a confound.',
          'Weakness: no blinding or placebo (no colorless candy); groups of 5 are too small for randomization to balance them.',
        ],
      },
      {
        type: 'External',
        rating: 'Weak',
        fullMarks: ['Only 10 children in total, one age group, one lunch — cannot generalize to "humans" or adults.'],
      },
      {
        type: 'Construct',
        rating: 'Weak',
        fullMarks: [
          '"Competency" measured by one drawing and one puzzle only — misses most of the construct.',
          'The treatment is "candy", not isolated food coloring.',
        ],
      },
      {
        type: 'Conclusion',
        rating: 'Weak',
        fullMarks: [
          'n = 10, no statistical tests reported, "marked decrease" is not quantified.',
          'Overclaims: from 10 kids to all "human competency".',
        ],
      },
    ],
  },
  {
    id: 'ex-2',
    number: 2,
    title: 'Aggression & Lithium Carbonate',
    hook: '20 inmates, lithium vs. placebo, guards report violations',
    graded: true,
    facts: [
      'Yale biologist Michael Sheard: does serotonin activity drive aggression?',
      '20 prison inmates injected with lithium carbonate; similar-sized group got a placebo; 4 months.',
      'Prison guards reported violations per prisoner per month.',
      'Lithium group: violations dropped to zero on medication, rose again when drug-free.',
    ],
    verdicts: [
      {
        type: 'Internal',
        rating: 'Strong',
        submitted: 'Strong. Placebo control group and reversing the order (drug-free → medication → drug-free) rule out alternative causes.',
        deduction: '−0.5 · Listed strengths only, no weaknesses.',
        fullMarks: [
          'Strength: placebo group + reversal design (drug-free → drug → drug-free).',
          'Weakness: the prison environment can confound behavior.',
          'Weakness: guard bias — the guards reporting violations may introduce observer bias.',
        ],
      },
      {
        type: 'External',
        rating: 'Weak',
        submitted: 'Weak. Prison inmates cannot easily generalize to other people.',
        fullMarks: ['Prison inmates are an unusual population, and ~20 per group is a small sample.'],
      },
      {
        type: 'Construct',
        rating: 'Moderate',
        submitted: 'Moderate. Guard-reported violations do not account for all aggressive behavior.',
        fullMarks: ['Guard-reported rule violations capture only part of "aggressive behavior".'],
      },
      {
        type: 'Conclusion',
        rating: 'Moderate',
        submitted: 'Moderate. Small sample (20); violations dropped to zero on medication and rose back up without it.',
        deduction: '−0.5 · Missed: no statistical tests reported + single-cause claim.',
        fullMarks: [
          'Small sample (20); the drop-to-zero and rebound pattern is consistent.',
          'Weakness: no statistical tests were reported.',
          'Weakness: single-cause overclaim — biochemistry alone is not shown to be responsible for aggression.',
        ],
      },
    ],
  },
  {
    id: 'ex-3',
    number: 3,
    title: 'Ginkgo Biloba vs. Ginkgo Bimoda',
    hook: '2 × 10 people, different ages, different memory tasks',
    graded: true,
    facts: [
      'Question: does vivantus memorilene in Ginkgo Biloba enhance memory in young healthy brains?',
      'Group 1 (ages 20–35) ate Ginkgo Biloba leaves daily for 4 weeks; Group 2 (ages 55–60) ate Ginkgo Bimoda (no chemical).',
      '10 per group, 20 in total.',
      'Memory tested daily with varying tasks; Biloba group outperformed by 30%, 65%, 20% on different days.',
    ],
    verdicts: [
      {
        type: 'Internal',
        rating: 'Weak',
        submitted: 'Weak. Age is a major unaccounted-for alternative cause (20–35 vs. 55–60).',
        fullMarks: ['Age (20–35 vs. 55–60) is a confound that could explain the memory gap on its own.'],
      },
      {
        type: 'External',
        rating: 'Weak',
        submitted: 'Weak. The different age groups of the two samples disallow generalizing to other humans.',
        deduction: '−0.5 · Must also state the small total sample size (20 people).',
        fullMarks: ['Only 20 people in total (small sample) AND the two groups are different age bands → cannot generalize.'],
      },
      {
        type: 'Construct',
        rating: 'Weak',
        submitted: 'Weak. Memory was tested using different tasks, and raw leaves are not an accurate chemical dose.',
        fullMarks: ['Memory measured with different tasks each day; raw leaves are not a controlled dose of the chemical.'],
      },
      {
        type: 'Conclusion',
        rating: 'Weak',
        submitted: 'Weak. Small sample (10 per group) and inconsistent percentage changes across days do not provide solid evidence.',
        fullMarks: ['10 per group; inconsistent gains (30% / 65% / 20%) are not solid evidence.'],
      },
    ],
  },
  {
    id: 'ex-4',
    number: 4,
    title: 'Poison Ivy & Jewelweed Extract',
    hook: '10 allergic people, one arm each, researchers not blind',
    graded: true,
    facts: [
      'Fresh jewelweed stems boiled 30 min, then diluted.',
      '10 participants, all pre-screened as allergic to urushiol; 2 take-home bottles (extract + water).',
      'Participants did not know which bottle was which — researchers did.',
      'Urushiol on both forearms 4 h; one bottle per arm, 4× daily at home; dermatologists rated rashes over 10 days.',
      'Graph: treatment arm slightly better days 2–3, worse on day 7, converging ~day 9 — yet "jewelweed is an efficient treatment".',
    ],
    verdicts: [
      {
        type: 'Internal',
        rating: 'Strong',
        submitted: 'Strong. Alternative causes ruled out by testing both solutions on both arms of blinded participants.',
        deduction: '−0.5 · Listed no weaknesses.',
        fullMarks: [
          'Strength: each person is their own control (one arm each); participants are blind.',
          'Weakness: single-blind only — researchers knew which bottle was which (bias risk).',
          'Weakness: home application was unsupervised — bottles could be mixed up or not applied 4×/day.',
        ],
      },
      {
        type: 'External',
        rating: 'Weak',
        submitted: 'Weak. Difficult to generalize findings based on 10 pre-selected people.',
        fullMarks: ['Only 10 people, all pre-selected as allergic.'],
      },
      {
        type: 'Construct',
        rating: 'Weak',
        submitted: 'Weak. Boiling the solution might have ruined the active chemical ingredient being tested.',
        fullMarks: ['Boiling for 30 min (and diluting) may have destroyed the active ingredient.'],
      },
      {
        type: 'Conclusion',
        rating: 'Weak',
        submitted: "Weak. Small sample (10), and the researchers' claim is contradicted by the graph.",
        fullMarks: ['n = 10, and the graph contradicts the claim (worse on day 7, no difference by day 9).'],
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* 4. THE GREAT PARKING DEBATE                                          */
/* ------------------------------------------------------------------ */

export const PARKING_SETUP = {
  question: 'When another car is waiting for your parking spot, do you leave faster or slower?',
  lisa: 'Lisa: slower — "we’re defending our territory" (instinct).',
  katelyn: 'Katelyn: faster — most people are nice and hurry.',
  reference: 'Ruback & Juieng (1997), "Territorial defense in parking lots", J. Applied Social Psychology.',
};

export interface ParkingStage {
  id: string;
  parts: string;
  method: string;
  color: 'teal' | 'cobalt' | 'amber';
  design: string[];
  results: { label: string; value: number; unit: string }[];
  resultsNote: string;
  takeaway: string;
  weakness: string;
}

export const PARKING_STAGES: ParkingStage[] = [
  {
    id: 'stage-observation',
    parts: 'Parts II–III',
    method: 'Naturalistic Observation',
    color: 'teal',
    design: [
      'Researchers stood at a mall entrance and watched departing shoppers.',
      'Timed from opening the car door to fully leaving the space (200 drivers).',
      'Noted number of people in the car and whether another car was waiting.',
      'Nothing manipulated; drivers didn’t know they were watched.',
    ],
    results: [
      { label: 'Intruded upon (car waiting)', value: 39.03, unit: 's' },
      { label: 'Not intruded upon', value: 32.15, unit: 's' },
      { label: 'Traveling with others', value: 37.45, unit: 's' },
      { label: 'Traveling alone', value: 30.64, unit: 's' },
    ],
    resultsNote: 'Drivers took ~7 s longer when someone was waiting → supports Lisa.',
    takeaway: 'Real behavior in a real setting — but only describes, cannot prove cause.',
    weakness: 'No control over the waiting car (its type, the driver’s behavior) → confounds, so no cause-and-effect.',
  },
  {
    id: 'stage-experiment',
    parts: 'Parts IV–V',
    method: 'Controlled Experiment',
    color: 'cobalt',
    design: [
      'IV 1 — Intrusion: none · low (waits 4 spaces away) · high (waits, signals, honks once).',
      'IV 2 — Waiting car status: low (1985 Nissan Maxima) vs. high (Infiniti Q45 / Lexus SC400).',
      'DV — seconds to leave after the driver opened the door.',
      'Researchers supplied and controlled the waiting car → that manipulation makes it an experiment.',
    ],
    results: [
      { label: 'High intrusion', value: 42.75, unit: 's' },
      { label: 'Low intrusion', value: 30.8, unit: 's' },
      { label: 'No intrusion', value: 26.45, unit: 's' },
    ],
    resultsNote: 'More intrusion → slower departure. Car status: no significant effect.',
    takeaway: 'Only this stage can claim cause-and-effect: intrusion causes drivers to take longer.',
    weakness: 'Still a single setting; tests only the factors the researchers chose to manipulate.',
  },
  {
    id: 'stage-survey',
    parts: 'Part VI',
    method: 'Self-Report Survey',
    color: 'amber',
    design: [
      'Asked people whether another driver would change their leaving time.',
      'Scale 1 = "shorter" · 4 = "no effect" · 7 = "longer".',
      'Judged own vs. others’ behavior, for low (no honk) vs. high (honk) intrusion.',
    ],
    results: [
      { label: 'Own · low intrusion', value: 1.87, unit: '/7' },
      { label: 'Own · high intrusion', value: 4.88, unit: '/7' },
      { label: 'Others · low intrusion', value: 2.83, unit: '/7' },
      { label: 'Others · high intrusion', value: 4.4, unit: '/7' },
    ],
    resultsNote:
      'With a quiet waiting car, people say they’d leave faster (1.87) — the opposite of what they actually did. They rate others as slower than themselves.',
    takeaway: 'Shows what people believe, not what they do — the classic self-report weakness.',
    weakness: 'Self-report: poor self-insight, wanting to look good (subject bias); no cause-and-effect.',
  },
];

export const PARKING_EXAM_LINES = [
  'Each new method fixes the previous one’s weakness: observation (real but uncontrolled) → experiment (controlled → causal) → survey (beliefs).',
  'What made Part IV an experiment? The researchers manipulated the intrusion with their own car.',
  'Why not stop at Part III? Observation cannot rule out confounds like the waiting car’s type or behavior.',
  'Bigger lesson: territorial behavior — people defend a space even when leaving it.',
];

/* ------------------------------------------------------------------ */
/* 5. RESEARCH METHODS — Dr. Fady Michel                                */
/* ------------------------------------------------------------------ */

export interface ResearchMethod {
  id: string;
  name: string;
  causal: boolean;
  spotIt: string;
  pros: string[];
  cons: string[];
  example: string;
}

export const RESEARCH_METHODS: ResearchMethod[] = [
  {
    id: 'experimental',
    name: 'Experimental',
    causal: true,
    spotIt: 'Researcher manipulates the IV, measures the DV, under tight control.',
    pros: ['The ONLY method that shows cause & effect.', 'Control ensures the DV change comes from the IV alone.'],
    cons: [
      'Only when manipulating the IV is practical and ethical.',
      'Artificial lab may not reflect the complex real world.',
      'Studies only small bits of a question at a time.',
    ],
    example: 'Nicotine patch vs. fake patch → cognitive performance.',
  },
  {
    id: 'naturalistic',
    name: 'Naturalistic Observation',
    causal: false,
    spotIt: 'Watch and record in the natural setting; nothing manipulated; subjects unaware.',
    pros: [
      'Real-life setting, not an artificial lab.',
      'Works when a lab study is impractical or unethical (e.g., effects of imprisonment).',
      'Subjects unaware → no subject bias.',
    ],
    cons: ['Descriptive, not explanatory.', 'No control → no cause & effect.'],
    example: 'Hunting habits of falcons; Parking Debate Parts II–III.',
  },
  {
    id: 'correlation',
    name: 'Correlation',
    causal: false,
    spotIt: 'Measures variables that already exist and finds the direction + degree of their relationship.',
    pros: [
      'Finds relationships without manipulating anything.',
      'Usable when experiments are impractical or unethical.',
      'Basis for prediction (e.g., regular exercisers = lower insurance risk).',
    ],
    cons: ['Cannot prove or disprove causation.', 'Direction is unclear: education → income, or income → education?'],
    example: 'Years of education vs. income level.',
  },
  {
    id: 'survey',
    name: 'Survey',
    causal: false,
    spotIt: 'Questionnaires / interviews about thoughts, opinions, views; sample → population.',
    pros: [
      'Gets data that can’t be observed (opinions, political views).',
      'Large samples possible.',
      'Generalizable — only IF the sample represents the population.',
    ],
    cons: [
      'Self-report: deception, poor memory, misunderstanding.',
      'Experimenter bias: non-representative sample, leading questions.',
      'No cause & effect.',
    ],
    example: 'Parking Debate Part VI (1–7 rating scale).',
  },
  {
    id: 'case-study',
    name: 'Case Study',
    causal: false,
    spotIt: 'In-depth record of ONE individual, animal, or phenomenon (the "case").',
    pros: ['Very detailed view of one case.', 'Suggests questions for larger future studies.'],
    cons: ['Time consuming; retrospective data (bias, memory).', 'Specific to the case → cannot generalize; no cause & effect.'],
    example: 'A single patient’s history; one historical event.',
  },
];

export interface NicotineSetup {
  id: string;
  label: string;
  tag: string;
  design: string;
  verdict: string;
  rank: 1 | 2 | 3;
}

export const NICOTINE_SETUPS: NicotineSetup[] = [
  {
    id: 'setup-1',
    label: 'Setup I',
    tag: 'No control group',
    design: 'One group: test → smoke set number of cigarettes → retest.',
    verdict: 'Weakest. No comparison group — any change could be practice, time, or expectation.',
    rank: 3,
  },
  {
    id: 'setup-2',
    label: 'Setup II',
    tag: 'Control group',
    design: 'Two groups tested; one smokes (experimental), one refrains (control); both retested.',
    verdict: 'Better, but no placebo: smokers know they smoked, and cigarettes contain more than nicotine.',
    rank: 2,
  },
  {
    id: 'setup-3',
    label: 'Setup III',
    tag: 'Placebo control',
    design: 'Two groups tested; one gets nicotine patches, the other fake patches; both retested.',
    verdict: 'Most reliable. Isolates nicotine and participants can’t tell which patch they have.',
    rank: 1,
  },
];

export const CORRELATION_BANDS = [
  { label: 'Low', range: '0 – 0.25', min: 0, max: 0.25, color: '#fca5a5' },
  { label: 'Moderate', range: '0.25 – 0.75', min: 0.25, max: 0.75, color: '#fcd34d' },
  { label: 'High', range: '0.75 – 1.0', min: 0.75, max: 1, color: '#5eead4' },
];

export const CORRELATION_PAIRS = [
  { pair: 'Years of education & income', direction: 'Positive', note: 'Stated in handout' },
  { pair: 'Exercise & health problems', direction: 'Negative', note: 'Stated in handout' },
  { pair: 'Hours of TV & GPA', direction: 'Negative', note: 'Likely direction' },
  { pair: 'Happiness & helpfulness', direction: 'Positive', note: 'Likely direction' },
  { pair: 'Years of education & years in jail', direction: 'Negative', note: 'Likely direction' },
];
