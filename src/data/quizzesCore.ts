import type { Flashcard, QuizQuestion, SampleExam } from '../types/study';
import { QUIZZES_UNIT_3 } from './quizzesUnit3';

/* ------------------------------------------------------------------ */
/* Tier 1 question bank                                                 */
/* ------------------------------------------------------------------ */

export const QUIZZES_VALIDITY: QuizQuestion[] = [
  {
    id: 'core-val-1',
    fileId: 'validity-assign',
    unit: 'methodology',
    pillar: 'document-study',
    stimulusTitle: 'Exercise 2 — Lithium & Aggression',
    stimulusText:
      'Student answer — Internal validity: "Strong. Placebo control group and reversing the order (drug-free → medication → drug-free) rule out alternative causes."',
    prompt: 'Why did the professor deduct 0.5 points from this answer?',
    options: [
      'The rating should have been Weak.',
      'It listed strengths only — it needed weaknesses such as the prison environment and guard (observer) bias.',
      'Placebo groups are irrelevant to internal validity.',
      'It should have discussed generalizing to non-prisoners.',
    ],
    correctIndex: 1,
    explanation:
      'Internal validity answers must name weaknesses too: the prison environment is a confound, and guards reporting the violations may introduce observer bias.',
    professorNote: 'Professor’s rule: never list strengths alone on internal validity.',
  },
  {
    id: 'core-val-2',
    fileId: 'validity-assign',
    unit: 'methodology',
    pillar: 'document-study',
    stimulusTitle: 'Exercise 2 — Lithium & Aggression',
    stimulusText: 'Student answer — Conclusion validity: "Moderate. Small sample (20); violations dropped to zero on medication and rose back up without it."',
    prompt: 'What two points were missing (−0.5)?',
    options: [
      'No statistical tests were reported, and the claim that biochemistry alone causes aggression is a single-cause overclaim.',
      'The guards were not blinded, and the prison was too crowded.',
      'The study lasted only 4 months, and lithium is expensive.',
      'Inmates cannot represent the public, and the sample was random.',
    ],
    correctIndex: 0,
    explanation: 'Conclusion validity: always check whether statistical tests were reported and critique single-cause claims.',
    professorNote: 'Professor’s rule: check for statistical tests + flag single-cause claims.',
  },
  {
    id: 'core-val-3',
    fileId: 'validity-assign',
    unit: 'methodology',
    pillar: 'document-study',
    stimulusTitle: 'Exercise 3 — Ginkgo Biloba (ages 20–35) vs. Ginkgo Bimoda (ages 55–60), 10 per group',
    stimulusText: 'Student answer — External validity: "Weak. The different age groups of the two samples disallow generalizing to other humans."',
    prompt: 'What did the professor require to earn the missing 0.5?',
    options: [
      'A statement that memory tasks varied by day.',
      'Explicitly citing the small total sample size (only 20 people) alongside the age limits.',
      'Changing the rating to Moderate.',
      'Mentioning that raw leaves are not an accurate dose.',
    ],
    correctIndex: 1,
    explanation: 'External validity: always cite small total sample size next to age/demographic limits.',
    professorNote: 'Professor’s rule: sample size + demographics, together.',
  },
  {
    id: 'core-val-4',
    fileId: 'validity-assign',
    unit: 'methodology',
    pillar: 'document-study',
    stimulusTitle: 'Exercise 4 — Jewelweed & Poison Ivy',
    stimulusText:
      'Participants did not know which bottle was extract and which was water, but the researchers did. Participants applied one bottle to each arm 4× daily at home.',
    prompt: 'Which internal-validity weaknesses did the professor require?',
    options: [
      'Boiling destroyed the active ingredient; the sample was small.',
      'Only single-blind (researchers knew → bias risk) and unsupervised home application (mix-ups, missed doses).',
      'Urushiol was applied for too long; dermatologists were not trained.',
      'Participants were allergic; the graph converged on day 9.',
    ],
    correctIndex: 1,
    explanation: 'Check single- vs. double-blind design and protocol control. Unsupervised home use = compliance risk.',
    professorNote: 'Professor’s rule: single-blind vs. double-blind + home-application compliance.',
  },
  {
    id: 'core-val-5',
    fileId: 'validity-assign',
    unit: 'methodology',
    pillar: 'document-study',
    stimulusTitle: 'Exercise 4 — Jewelweed graph',
    stimulusText:
      'Treatment arm slightly less severe on days 2–3, MORE severe on day 7, converging near day 9. Researchers concluded jewelweed is an efficient treatment.',
    prompt: 'Best conclusion-validity rating and reason?',
    options: [
      'Strong — the treatment arm was better on days 2–3.',
      'Moderate — dermatologists rated the rashes.',
      'Weak — only 10 participants and the graph contradicts the claim.',
      'Strong — each participant served as their own control.',
    ],
    correctIndex: 2,
    explanation: 'A conclusion the data contradict, from n = 10, is weak conclusion validity.',
  },
  {
    id: 'core-val-6',
    fileId: 'validity-assign',
    unit: 'methodology',
    pillar: 'validity-methods',
    prompt: 'Jewelweed stems were boiled for 30 minutes and diluted. This mainly threatens which validity?',
    options: ['Construct', 'External', 'Conclusion', 'None — boiling is standard'],
    correctIndex: 0,
    explanation: 'Treatment integrity: boiling may have destroyed the active compound, so the "treatment" may not be what it claims (construct).',
  },
  {
    id: 'core-val-7',
    fileId: 'validity-assign',
    unit: 'methodology',
    pillar: 'validity-methods',
    prompt: 'Which validity asks: "Did the treatment actually cause the outcome in THIS study?"',
    options: ['External', 'Construct', 'Internal', 'Conclusion'],
    correctIndex: 2,
    explanation: 'Internal validity = causation inside the study (alternative explanations, confounds, blinding).',
  },
  {
    id: 'core-val-8',
    fileId: 'validity-assign',
    unit: 'methodology',
    pillar: 'validity-methods',
    prompt: 'Which validity asks: "Are the conclusions about relationships in the data reasonable?"',
    options: ['Conclusion', 'Internal', 'External', 'Construct'],
    correctIndex: 0,
    explanation: 'Conclusion validity: sample size/power, statistical tests, consistency, overclaiming.',
  },
  {
    id: 'core-val-9',
    fileId: 'validity-assign',
    unit: 'methodology',
    pillar: 'document-study',
    stimulusTitle: 'Exercise 3 — Ginkgo',
    stimulusText: 'Group 1 (ages 20–35) ate Ginkgo Biloba; Group 2 (ages 55–60) ate Ginkgo Bimoda.',
    prompt: 'Why is internal validity weak?',
    options: [
      'The groups had 10 people each.',
      'Age is an alternative cause — younger people may simply remember better.',
      'Leaves were eaten daily.',
      'Memory gains were reported as percentages.',
    ],
    correctIndex: 1,
    explanation: 'The age gap is a confound that could explain the memory difference on its own.',
  },
  {
    id: 'core-val-10',
    fileId: 'validity-assign',
    unit: 'methodology',
    pillar: 'document-study',
    stimulusTitle: 'Exercise 1 — Food coloring',
    stimulusText: '10 children: one group ate fruit & vegetables, the other color-coated candy & cookies. Competency tested before/after lunch.',
    prompt: 'Biggest internal-validity threat?',
    options: [
      'Children were randomly assigned.',
      'The meals differ in more than coloring (e.g., sugar), so another variable could cause the drop.',
      'A puzzle and a drawing were both used.',
      'Testing happened at lunch time.',
    ],
    correctIndex: 1,
    explanation: 'Candy vs. vegetables differ in sugar and more — a confound. Also no blinding and tiny groups.',
  },
];

export const QUIZZES_METHODS: QuizQuestion[] = [
  {
    id: 'core-met-1',
    fileId: 'fady-methods',
    unit: 'methodology',
    pillar: 'validity-methods',
    prompt: 'Which research method is the ONLY one that can establish cause and effect?',
    options: ['Correlation', 'Survey', 'Experimental', 'Naturalistic observation'],
    correctIndex: 2,
    explanation: 'Only a controlled experiment manipulates the IV while holding everything else constant.',
  },
  {
    id: 'core-met-2',
    fileId: 'fady-methods',
    unit: 'methodology',
    pillar: 'validity-methods',
    prompt: 'Nicotine & cognition: which setup is the most reliable?',
    options: [
      'Setup I — one group tested before and after smoking.',
      'Setup II — smokers vs. a control group that refrains.',
      'Setup III — nicotine patches vs. fake (placebo) patches.',
      'All three are equally reliable.',
    ],
    correctIndex: 2,
    explanation: 'The placebo patch isolates nicotine and keeps participants from knowing which group they are in.',
  },
  {
    id: 'core-met-3',
    fileId: 'fady-methods',
    unit: 'methodology',
    pillar: 'validity-methods',
    prompt: 'What is Setup II (smoke vs. refrain) still missing compared with Setup III?',
    options: [
      'A pre-test.',
      'A placebo — smokers know they smoked, and cigarettes contain more than nicotine.',
      'A second group.',
      'A dependent variable.',
    ],
    correctIndex: 1,
    explanation: 'Setup II has a control group but no placebo, so expectation and other cigarette chemicals are confounds.',
  },
  {
    id: 'core-met-4',
    fileId: 'fady-methods',
    unit: 'methodology',
    pillar: 'validity-methods',
    prompt: 'A correlation degree of 0.5 is classified as…',
    options: ['Low', 'Moderate', 'High', 'Perfect'],
    correctIndex: 1,
    explanation: 'Handout bands: 0–0.25 low · 0.25–0.75 moderate · 0.75–1.0 high.',
  },
  {
    id: 'core-met-5',
    fileId: 'fady-methods',
    unit: 'methodology',
    pillar: 'validity-methods',
    prompt: 'A correlation degree of 0.9 means…',
    options: [
      'Low correlation, uncertain predictions.',
      'High correlation — predictions are more certain, but it still is not causation.',
      'Proof that one variable causes the other.',
      'A negative relationship.',
    ],
    correctIndex: 1,
    explanation: 'Higher degree = more certain prediction. Degree says nothing about cause.',
  },
  {
    id: 'core-met-6',
    fileId: 'fady-methods',
    unit: 'methodology',
    pillar: 'validity-methods',
    prompt: 'Education level and income are positively correlated. What can you conclude?',
    options: [
      'More education causes higher income.',
      'Higher income causes more education.',
      'They are related, but causation can’t be concluded — the direction could even run the other way.',
      'Nothing — positive correlations are meaningless.',
    ],
    correctIndex: 2,
    explanation: 'Correlation shows a pattern, not cause. Wealthier people may also afford more education.',
  },
  {
    id: 'core-met-7',
    fileId: 'fady-methods',
    unit: 'methodology',
    pillar: 'validity-methods',
    prompt: 'A survey uses a non-representative sample and leading questions. This is…',
    options: ['Subject bias', 'Experimenter bias', 'Placebo effect', 'Naturalistic bias'],
    correctIndex: 1,
    explanation: 'Experimenter bias in surveys = non-representative sample, leading questions. Subject bias = deception, preferred answers.',
  },
  {
    id: 'core-met-8',
    fileId: 'fady-methods',
    unit: 'methodology',
    pillar: 'validity-methods',
    prompt: 'Researchers want to study the effects of imprisonment on behavior. Best method and why?',
    options: [
      'Experimental — imprison volunteers at random.',
      'Naturalistic observation — manipulating imprisonment would be unethical.',
      'Case study — it always generalizes.',
      'Survey — it shows cause and effect.',
    ],
    correctIndex: 1,
    explanation: 'Naturalistic observation is used when a lab experiment is impractical or unethical.',
  },
  {
    id: 'core-met-9',
    fileId: 'fady-methods',
    unit: 'methodology',
    pillar: 'validity-methods',
    prompt: 'An in-depth record of one patient’s history. Main limitation?',
    options: [
      'Too little detail.',
      'Specific to one case → can’t generalize; retrospective data prone to memory bias.',
      'It requires manipulating an IV.',
      'It needs a huge sample.',
    ],
    correctIndex: 1,
    explanation: 'Case study: detailed but time-consuming, retrospective, not generalizable, no cause and effect.',
  },
  {
    id: 'core-met-10',
    fileId: 'fady-methods',
    unit: 'methodology',
    pillar: 'validity-methods',
    prompt: 'Which pair is a NEGATIVE correlation according to the handout?',
    options: ['Years of education & income', 'Exercise & health problems', 'Height & shoe size', 'Study time & grades'],
    correctIndex: 1,
    explanation: 'Handout: exercise vs. health problems has a negative slope (more exercise, fewer problems).',
  },
];

export const QUIZZES_PARKING: QuizQuestion[] = [
  {
    id: 'core-park-1',
    fileId: 'parking-case',
    unit: 'methodology',
    pillar: 'case-studies',
    stimulusTitle: 'Parking Debate — Part II',
    stimulusText:
      'Researchers stood at a mall entrance and timed shoppers from opening the car door to leaving the space, noting passengers and whether a car was waiting.',
    prompt: 'Which method is this?',
    options: ['Controlled experiment', 'Naturalistic observation', 'Survey', 'Case study'],
    correctIndex: 1,
    explanation: 'Nothing was manipulated and drivers didn’t know they were watched.',
  },
  {
    id: 'core-park-2',
    fileId: 'parking-case',
    unit: 'methodology',
    pillar: 'case-studies',
    stimulusTitle: 'Parking Debate — Part III results (200 drivers)',
    stimulusTable: {
      headers: ['Condition', 'Avg. seconds to leave'],
      rows: [
        ['Intruded upon', '39.03'],
        ['Not intruded upon', '32.15'],
      ],
    },
    prompt: 'What do these data show?',
    options: [
      'Drivers leave faster when someone waits (Katelyn was right).',
      'Drivers take longer when someone waits — consistent with Lisa’s territorial idea.',
      'Waiting cars cause slower departures (proven).',
      'There is no difference.',
    ],
    correctIndex: 1,
    explanation: 'Consistent with Lisa — but observation alone cannot prove the waiting car caused it.',
  },
  {
    id: 'core-park-3',
    fileId: 'parking-case',
    unit: 'methodology',
    pillar: 'case-studies',
    prompt: 'Main weakness of the Part II–III observation study?',
    options: [
      'Drivers knew they were being watched.',
      'No control over the waiting car’s type or driver’s behavior → confounds; no cause-and-effect.',
      'It used a 1–7 rating scale.',
      'The sample was only 2 friends.',
    ],
    correctIndex: 1,
    explanation: 'That is exactly why the researchers designed the Part IV experiment.',
  },
  {
    id: 'core-park-4',
    fileId: 'parking-case',
    unit: 'methodology',
    pillar: 'case-studies',
    prompt: 'What made Part IV an experiment rather than an observation?',
    options: [
      'It happened at a mall.',
      'The researchers manipulated the intrusion (no / low / high) and car status with their own cars.',
      'It measured seconds.',
      'Drivers filled in questionnaires.',
    ],
    correctIndex: 1,
    explanation: 'Manipulating the independent variable is the defining feature of an experiment.',
  },
  {
    id: 'core-park-5',
    fileId: 'parking-case',
    unit: 'methodology',
    pillar: 'case-studies',
    prompt: 'In Part IV, what were the independent and dependent variables?',
    options: [
      'IV: seconds to leave · DV: intrusion level',
      'IV: intrusion level + waiting-car status · DV: seconds to leave after opening the door',
      'IV: number of passengers · DV: honking',
      'IV: shopping bags · DV: car status',
    ],
    correctIndex: 1,
    explanation: 'Researchers manipulated intrusion and status; they measured departure time.',
  },
  {
    id: 'core-park-6',
    fileId: 'parking-case',
    unit: 'methodology',
    pillar: 'case-studies',
    stimulusTitle: 'Parking Debate — Part V results',
    stimulusTable: {
      headers: ['Intrusion', 'Avg. seconds'],
      rows: [
        ['High (signal + honk)', '42.75'],
        ['Low (waits)', '30.80'],
        ['None', '26.45'],
      ],
    },
    prompt: 'Which conclusion is correct?',
    options: [
      'High-status cars made drivers leave slower.',
      'More intrusion caused slower departures; car status had no significant effect.',
      'Intrusion had no effect.',
      'Low-status cars caused the longest wait.',
    ],
    correctIndex: 1,
    explanation: 'Times rise with intrusion level. The researchers found no significant effect of car status.',
  },
  {
    id: 'core-park-7',
    fileId: 'parking-case',
    unit: 'methodology',
    pillar: 'case-studies',
    stimulusTitle: 'Parking Debate — Part VI (1 = shorter, 4 = no effect, 7 = longer)',
    stimulusTable: {
      headers: ['', 'Low intrusion', 'High intrusion'],
      rows: [
        ['Own behavior', '1.87', '4.88'],
        ['Others’ behavior', '2.83', '4.40'],
      ],
    },
    prompt: 'What does the 1.87 rating reveal?',
    options: [
      'People accurately predict their own behavior.',
      'People believe they’d leave FASTER when a car quietly waits — the opposite of what they actually did.',
      'People always admit to leaving slower.',
      'Honking has no effect on beliefs.',
    ],
    correctIndex: 1,
    explanation: 'Self-reports differ from real behavior — a key weakness of surveys.',
  },
  {
    id: 'core-park-8',
    fileId: 'parking-case',
    unit: 'methodology',
    pillar: 'case-studies',
    prompt: 'Correct order of methods in the Parking Debate case?',
    options: [
      'Survey → Experiment → Observation',
      'Naturalistic observation → Controlled experiment → Self-report survey',
      'Experiment → Case study → Correlation',
      'Case study → Survey → Experiment',
    ],
    correctIndex: 1,
    explanation: 'Parts II–III observation, Parts IV–V experiment, Part VI survey.',
  },
];

/**
 * Balanced answer positions: the correct option is moved to a rotating slot
 * (A, C, B, D, …) so answers aren't clustered on one letter. Official Stats
 * Quiz questions are NOT touched — their letters must match the professor's key.
 */
const SLOT_CYCLE = [0, 2, 1, 3, 2, 0, 3, 1];

function placeCorrect(q: QuizQuestion, k: number): QuizQuestion {
  const target = SLOT_CYCLE[k % SLOT_CYCLE.length] % q.options.length;
  const others = q.options.filter((_, i) => i !== q.correctIndex);
  const options = [...others.slice(0, target), q.options[q.correctIndex], ...others.slice(target)];
  return { ...q, options, correctIndex: target };
}

export const QUIZZES_CORE: QuizQuestion[] = [...QUIZZES_VALIDITY, ...QUIZZES_METHODS, ...QUIZZES_PARKING].map(
  placeCorrect
);

/* ------------------------------------------------------------------ */
/* Tier 1 flashcards                                                    */
/* ------------------------------------------------------------------ */

export const FLASHCARDS_CORE: Flashcard[] = [
  { id: 'fc-core-1', fileId: 'exam-email', unit: 'methodology', front: 'The 4 final-exam areas (Prof. Youssef, 15 Dec)?', back: '1. Research validity & research methods\n2. Case studies seen in class\n3. Central tendency statistics\n4. Document study (e.g., major assignments)' },
  { id: 'fc-core-2', fileId: 'stats-quiz', unit: 'quantitative', front: 'Corrected Stats Quiz key?', back: 'Q1 = C · Q2 = A · Q3 = B (Median) · Q4 = B · Q5 = Histogram with touching bars.\nCanvas wrongly auto-marked A on Q1, Q3, Q4.' },
  { id: 'fc-core-3', fileId: 'stats-quiz', unit: 'quantitative', front: 'What does p < 0.05 mean?', back: 'Data at least this extreme would occur < 5% of the time if H₀ were true → reject H₀.\nNOT "5% chance the hypothesis is true", NOT "large effect".' },
  { id: 'fc-core-4', fileId: 'stats-quiz', unit: 'quantitative', front: 'Skewed income data (a few millionaires): which average?', back: 'Median — outliers pull the mean up; the median is unaffected.' },
  { id: 'fc-core-5', fileId: 'stats-quiz', unit: 'quantitative', front: 'Why must histogram bars touch?', back: 'The variable is continuous and grouped into consecutive intervals. Gaps = bar chart (categorical data).' },
  { id: 'fc-core-6', fileId: 'validity-assign', unit: 'methodology', front: 'Internal validity — how not to lose points?', back: 'Never list strengths alone. Name weaknesses: environment confounds, observer bias, single- vs. double-blind, unsupervised home application.' },
  { id: 'fc-core-7', fileId: 'validity-assign', unit: 'methodology', front: 'Conclusion validity — how not to lose points?', back: 'Check whether statistical tests were reported; critique single-cause and data-contradicted claims.' },
  { id: 'fc-core-8', fileId: 'validity-assign', unit: 'methodology', front: 'External validity — how not to lose points?', back: 'Always cite the small TOTAL sample size alongside age / demographic limits.' },
  { id: 'fc-core-9', fileId: 'validity-assign', unit: 'methodology', front: 'Construct validity — core question?', back: 'Do the program and measures really represent the concepts? (e.g., guard-reported violations ≠ all aggression; boiled extract ≠ active compound)' },
  { id: 'fc-core-10', fileId: 'fady-methods', unit: 'methodology', front: 'The 5 research methods (Dr. Fady)?', back: 'Experimental · Naturalistic observation · Correlation · Survey · Case study.\nOnly Experimental shows cause & effect.' },
  { id: 'fc-core-11', fileId: 'fady-methods', unit: 'methodology', front: 'Nicotine: 3 setups ranked?', back: 'III placebo patch (best) > II control group, no placebo > I no control (worst).' },
  { id: 'fc-core-12', fileId: 'fady-methods', unit: 'methodology', front: 'Correlation degree bands?', back: '0–0.25 low · 0.25–0.75 moderate · 0.75–1.0 high.\n0 = none, 1 = perfect. Higher = more certain prediction, never causation.' },
  { id: 'fc-core-13', fileId: 'fady-methods', unit: 'methodology', front: 'Survey biases?', back: 'Subject bias: deception, preferred answers, poor memory.\nExperimenter bias: non-representative sample, leading questions.' },
  { id: 'fc-core-14', fileId: 'parking-case', unit: 'methodology', front: 'Parking Debate: method chain?', back: 'Naturalistic observation (II–III) → Controlled experiment (IV–V) → Self-report survey (VI).' },
  { id: 'fc-core-15', fileId: 'parking-case', unit: 'methodology', front: 'Parking Debate: key numbers?', back: 'Observed: 39.03 s waited-on vs 32.15 s not.\nExperiment: high 42.75 · low 30.80 · none 26.45 s; car status no effect.\nSurvey: own low 1.87 vs high 4.88.' },
  { id: 'fc-core-16', fileId: 'parking-case', unit: 'methodology', front: 'Why was Part IV an experiment?', back: 'Researchers manipulated the IV (intrusion level + car status) with their own car, then measured departure time.' },
];

/* ------------------------------------------------------------------ */
/* Tier 1 "Core Final" — sample exam built only from Tier 1 sources      */
/* ------------------------------------------------------------------ */

const STATS_QUIZ_QS = QUIZZES_UNIT_3.filter((q) => q.fileId === 'stats-quiz');

const pick = (ids: string[]) => {
  const all = [...QUIZZES_CORE, ...STATS_QUIZ_QS];
  return ids.map((id) => {
    const q = all.find((x) => x.id === id);
    if (!q) throw new Error(`Missing core question ${id}`);
    return q;
  });
};

export const CORE_FINAL: SampleExam = {
  id: 'exam-core-tier1',
  title: 'Core Final — Tier 1 Sources Only',
  subtitle: 'The 4 email areas, nothing else',
  recommendedMinutes: 35,
  focusBadge: 'START HERE',
  description:
    'Built only from the exam email, the corrected Stats Quiz, the Validity Assignment feedback, the Parking Debate case, and Dr. Fady’s Research Methods handout.',
  questions: pick([
    'core-val-1',
    'core-met-1',
    'core-park-1',
    'q-rev-1',
    'core-val-2',
    'core-met-2',
    'core-park-4',
    'q-rev-3',
    'core-val-3',
    'core-met-4',
    'core-park-6',
    'q-rev-4',
    'core-val-4',
    'core-met-6',
    'core-park-7',
    'q-rev-5',
    'core-val-5',
    'core-met-7',
    'core-park-8',
    'q-rev-2',
  ]),
};
