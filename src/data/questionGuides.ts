/**
 * Q1–Q4 QUESTION GUIDES
 * Fixed format for every guide:
 *   What You Must Know → How It Could Come → Step-by-Step Solved Example → Related Lectures
 *
 * Tier 1 sources drive "What You Must Know". Tier 2 lecture slides appear only as brief
 * expandable callouts under "Related Lectures". Tier 3 (Week 9 Bioethics, Week 13 Brain Health)
 * come from another professor's biomedical section and are de-emphasized.
 */
import type { Flashcard } from '../types/study';

export type QId = 'Q1' | 'Q2' | 'Q3' | 'Q4';

export interface RelatedSource {
  sourceId: string;
  label: string;
  tier: 1 | 2 | 3;
  /** Brief Tier 2 insights shown in an expandable callout. */
  insights?: string[];
}

export interface QuestionGuide {
  id: QId;
  number: 1 | 2 | 3 | 4;
  title: string;
  emailWording: string;
  accent: 'cobalt' | 'teal' | 'amber' | 'vermilion';
  oneLiner: string;
  mustKnow: { point: string; detail?: string }[];
  howItCouldCome: { format: 'MCQ' | 'Short answer' | 'Long answer'; prompt: string }[];
  solvedExample: {
    title: string;
    prompt: string;
    steps: { title: string; body: string }[];
    modelAnswer: string;
  };
  related: RelatedSource[];
  tier3Note?: string;
}

/** Extra (non-Tier-1) source the user assigned to Q4. */
export const OUTLINING_SOURCE = {
  id: 'outline-workshop',
  code: 'OUTLINING',
  shortTitle: 'Outlining Workshop (Engy Mito)',
  driveFileName: 'Outlining Workshop - Engy Mito.pptx',
};

/** Which exam question each source feeds. Tier 3 files map to null (only shown under "All"). */
export const SOURCE_TO_Q: Record<string, QId | null> = {
  'validity-assign': 'Q1',
  'fady-methods': 'Q1',
  'wk-8': 'Q1',
  'lec-10': 'Q1',
  'parking-case': 'Q2',
  'stats-quiz': 'Q3',
  'wk-10-ct': 'Q3',
  'wk-10-eb': 'Q3',
  'wk-12': 'Q3',
  'outline-workshop': 'Q4',
  'lec-2': 'Q4',
  'lec-4': 'Q4',
  'lec-6': 'Q4',
  'lec-7': 'Q4',
  'lec-9': 'Q4',
  'exam-email': null,
  'wk-9': null,
  'wk-13': null,
};

export const TIER3_IDS = new Set(['wk-9', 'wk-13']);

export const QUESTION_GUIDES: QuestionGuide[] = [
  {
    id: 'Q1',
    number: 1,
    title: 'Research Validity & Methods',
    emailWording: 'Research validity and research methods',
    accent: 'cobalt',
    oneLiner: 'Rate all 4 validities with a strength AND a weakness, and name the method — only experiments show cause and effect.',
    mustKnow: [
      {
        point: 'The 4 validity types and their one-line questions.',
        detail:
          'Internal: did the treatment really cause the outcome? · External: does it generalize to other people, places, times? · Construct: are we measuring the right thing? · Conclusion: is the relationship in the data real (sample size, statistical test)?',
      },
      {
        point: 'Answer formula for every validity type: Rating → Strength → Weakness.',
        detail: 'Strong / moderate / weak, then at least one strength and at least one specific weakness. A rating with no weakness loses points.',
      },
      {
        point: 'The professor’s 4 exact −0.5 deductions.',
        detail:
          'Internal: never strengths only (environment confounds, observer bias) · Conclusion: say whether statistical tests were reported + attack single-cause claims · External: cite the small TOTAL sample next to age/demographic limits · Internal: single- vs double-blind and unsupervised home application.',
      },
      {
        point: 'The 5 methods (Dr. Fady Michel) — only Experimental shows cause and effect.',
        detail: 'Experimental · Naturalistic observation · Correlation · Survey · Case study. Spot the experiment by the researcher manipulating the IV.',
      },
      {
        point: 'Nicotine setups: I no control (worst) → II control group → III placebo patch (most reliable).',
      },
      {
        point: 'Correlation: sign = direction; 0–0.25 low · 0.25–0.75 moderate · 0.75–1.0 high; never proves causation.',
      },
      {
        point: 'Threat vocabulary (Week 8): single-group threats → fix with a control group; selection bias → fix with randomization; experimenter bias → fix with double blinding.',
      },
    ],
    howItCouldCome: [
      { format: 'Long answer', prompt: 'A short study write-up → “Evaluate internal, external, construct and conclusion validity” (the biggest marks on the paper).' },
      { format: 'Short answer', prompt: '“Identify the IV and DV” or “Which research method is this? Give one clue.”' },
      { format: 'Short answer', prompt: '“Name two threats to internal validity and link each to the study” (history, maturation, testing, instrumentation, mortality, regression, selection).' },
      { format: 'MCQ', prompt: '“Which design change most improves internal validity?” or “Which nicotine setup does this match?”' },
      { format: 'Short answer', prompt: '“r = −0.62: state direction and degree; does it prove causation?”' },
    ],
    solvedExample: {
      title: 'Caffeine gum & reaction time',
      prompt:
        '16 basketball players chewed caffeine gum and 16 library volunteers chewed regular gum before a reaction-time test. The researcher timing the reactions knew which gum each person had. The caffeine group reacted 12% faster. No statistical test was reported. Conclusion: “Caffeine gum improves reaction time for everyone.” Evaluate the 4 validities.',
      steps: [
        { title: 'Identify the design', body: 'Two groups, one treatment (caffeine gum) vs. regular gum, so it is an experiment in form. But the groups were NOT randomly assigned (athletes vs. library volunteers).' },
        { title: 'Internal: rating, strength, weakness', body: 'Weak. Strength: comparison group with a placebo-like regular gum. Weakness: selection bias (athletes are probably faster anyway). The timer knew the groups, so it is not double-blind (experimenter bias).' },
        { title: 'External: always cite the total sample', body: 'Weak. Strength: a standard reaction-time task. Weakness: only 32 people in total, from one athletic team and one library, so the result cannot be generalized to “everyone”.' },
        { title: 'Construct', body: 'Moderate. Strength: reaction time is measured directly. Weakness: one test only, and the caffeine dose is not specified.' },
        { title: 'Conclusion: stats test + overclaim', body: 'Weak. Strength: a clear 12% difference. Weaknesses: no statistical test was reported, the sample is small, and “for everyone” is an overbroad claim.' },
        { title: 'Run the deduction checklist', body: 'Weakness on Internal ✓ · blinding checked ✓ · total sample on External ✓ · stats test + overclaim on Conclusion ✓.' },
      ],
      modelAnswer:
        'Internal — Weak: there is a comparison group, but no randomization (selection bias: athletes vs. library users) and the timer was not blind (experimenter bias). External — Weak: only 32 people in total from two unusual groups. Construct — Moderate: reaction time is measured directly, but the dose is unknown and only one test was used. Conclusion — Weak: no statistical test reported, small n, and “everyone” is an overclaim.',
    },
    related: [
      { sourceId: 'validity-assign', label: 'Validity Assignment + Professor Feedback', tier: 1 },
      { sourceId: 'fady-methods', label: 'Research Methods — Dr. Fady Michel', tier: 1 },
      {
        sourceId: 'wk-8',
        label: 'Week 8 · Research Validity',
        tier: 2,
        insights: [
          'Accuracy → validity; consistency → reliability. Scale example (true weight 70 kg): 72, 72, 72 = reliable but not valid.',
          'Single-group threats: history (events between tests), maturation (natural change over time), testing (pre-test affects post-test), instrumentation (measure/observer changes), mortality (drop-outs differ), regression to the mean (extreme scorers drift to average). Fix: a control group.',
          'Multiple-group threat: selection bias (groups not comparable at baseline). Fix: randomization.',
          'Experimenter bias: researchers’ expectations shape results. Fix: double blinding.',
          'Conclusion-validity errors: “missing a relationship that is there” vs. “seeing things that aren’t there”.',
        ],
      },
      {
        sourceId: 'lec-10',
        label: 'Lecture 10 · Research Methods & Study Design',
        tier: 2,
        insights: [
          'IV = manipulated (cause) · DV = measured (effect) · controlled variables kept constant · control group = baseline.',
          'Randomization removes selection bias. Single-blind: participants don’t know their group. Double-blind: participants AND outcome assessors don’t know.',
          'Confounder = a third variable affecting both IV and DV (coffee → heart disease, confounded by smoking).',
          'Observational studies: case-control = retrospective, starts with the outcome; cohort = follows a group over time, starts with the exposure; cross-sectional = a snapshot in time.',
          'Ethics limits experiments: in the 1939 “Monster Study” 22 orphans were labelled stutterers, so harmful exposures are studied by correlation instead.',
        ],
      },
    ],
  },
  {
    id: 'Q2',
    number: 2,
    title: 'Case Studies Seen in Class',
    emailWording: 'Case studies seen in class',
    accent: 'teal',
    oneLiner: 'Know the Parking Debate chain cold — method, numbers, and why each new method was needed.',
    mustKnow: [
      { point: 'Question: when another car waits for your spot, do you leave faster or slower? Lisa says slower (territorial defense); Katelyn says faster.' },
      {
        point: 'Method chain: Naturalistic Observation (Parts II–III) → Controlled Experiment (Parts IV–V) → Self-Report Survey (Part VI).',
        detail: 'Each method fixes the previous one’s weakness: real but uncontrolled → controlled and causal → beliefs.',
      },
      { point: 'Observation numbers: 39.03 s with a car waiting vs 32.15 s without (and 37.45 s with passengers vs 30.64 s alone).' },
      {
        point: 'Experiment: IV1 intrusion (none / low / high), IV2 waiting-car status (Nissan Maxima vs Infiniti / Lexus); DV = seconds to leave.',
        detail: 'Results 26.45 → 30.80 → 42.75 s; car status had no significant effect. Only this part supports cause and effect.',
      },
      { point: 'Survey twist: own rating under low intrusion = 1.87 (people believe they’d leave faster) — the opposite of what they actually did.' },
      { point: 'Other in-class cases (Dr. Abdelaziz’s slides): food coloring & ADHD (Week 8), Monster Study and Omar’s sleep case (Lecture 10), Clever Hans (Lecture 2).' },
    ],
    howItCouldCome: [
      { format: 'Short answer', prompt: '“Name the method in Parts II–III, IV–V and VI and give a clue for each.”' },
      { format: 'MCQ', prompt: '“Which conclusion can only be drawn from the experiment?”' },
      { format: 'Long answer', prompt: '“Why didn’t the researchers stop after the observation? What did the experiment add?”' },
      { format: 'Short answer', prompt: '“Identify the IVs (with levels) and the DV in Part IV.”' },
      { format: 'Long answer', prompt: '“Explain why the survey results contradict the observed behavior.” / “Evaluate the food-coloring case’s validity.”' },
    ],
    solvedExample: {
      title: 'Why the experiment was needed',
      prompt: 'Explain why the researchers ran a controlled experiment after observing 200 drivers, and what the experiment showed.',
      steps: [
        { title: 'State the observation result', body: 'Drivers took 39.03 s when a car was waiting vs 32.15 s when not, which fits Lisa.' },
        { title: 'Name the limitation', body: 'Nothing was controlled: the waiting car’s type, the waiting driver’s behavior and the number of passengers could all explain the gap (confounds), so observation cannot show cause.' },
        { title: 'Describe the fix', body: 'The researchers supplied their own waiting car and manipulated intrusion (none / low / high) and status (low / high). They measured seconds to leave.' },
        { title: 'Give the numbers', body: '26.45 → 30.80 → 42.75 s as intrusion rose; status had no significant effect.' },
        { title: 'Conclude', body: 'Intrusion causes slower departures. This supports Lisa’s territorial-defense idea, and only the experiment can claim cause.' },
      ],
      modelAnswer:
        'The observation (39.03 vs 32.15 s) suggested drivers slow down when watched, but uncontrolled confounds (car type, driver behavior, passengers) meant it could only describe. In the experiment the researchers manipulated intrusion with their own car: departure rose from 26.45 to 30.80 to 42.75 s, and status had no significant effect. Intrusion therefore causes slower departure, which supports Lisa.',
    },
    related: [
      { sourceId: 'parking-case', label: 'Case Study — The Great Parking Debate', tier: 1 },
      { sourceId: 'fady-methods', label: 'Research Methods — Dr. Fady Michel (method pros/cons)', tier: 1 },
      {
        sourceId: 'wk-8',
        label: 'Week 8 · Food coloring & ADHD case',
        tier: 2,
        insights: [
          '10 children randomly assigned: fruit & vegetables vs color-coated candies & cookies; attention span tested before and after.',
          'Statistical: only 10 participants, so results may be due to chance, and the test used is unknown.',
          'Internal: random assignment is good, but sugar is a confound and there was no blinding.',
          'Construct: only attention span was measured, not ADHD, and the conclusion says “people” though only children were studied.',
          'External: 10 children of unknown ages, one lunch on one day.',
        ],
      },
      {
        sourceId: 'lec-10',
        label: 'Lecture 10 · Monster Study, Omar & child-abuse correlation',
        tier: 2,
        insights: [
          'Monster Study (1939): 22 orphans, falsely labelled stutterers. It is why some questions can’t be tested experimentally.',
          'Child abuse → crime is studied by correlation: neglected children were 4.8× more likely to be arrested as juveniles.',
          'Case study: Omar, 18, sleeps in class despite 8 h of sleep. Interview, sleep diary, check-up, Epworth scale. Deep but can’t generalize.',
        ],
      },
      {
        sourceId: 'lec-2',
        label: 'Lecture 2 · Clever Hans',
        tier: 2,
        insights: ['Hans answered only when the questioner knew the answer, so his answers came from unconscious cues. This is the classic argument for double-blind testing.'],
      },
    ],
    tier3Note:
      'Week 9 (Bioethics: Tuskegee, Nuremberg Code) and Week 13 (Brain Health: bilingualism, MIND diet, brain training) come from another professor’s biomedical section. Don’t treat them as guaranteed in-class case studies. Skim them only if time allows.',
  },
  {
    id: 'Q3',
    number: 3,
    title: 'Central Tendency & Visual Data',
    emailWording: 'Central tendency statistics',
    accent: 'amber',
    oneLiner: 'Calculate mean / median / mode, choose the right one for skewed data, read p-values and error bars, and build a correct histogram.',
    mustKnow: [
      { point: 'Mean = arithmetic average · Median = middle value when ordered · Mode = most frequent (Stats Quiz Q2 = A).', detail: 'Median position = (n + 1) ÷ 2; for an even n, average the middle two.' },
      { point: 'Outliers pull the mean; for skewed data report the Median (Stats Quiz Q3 = B).' },
      { point: 'Positive (right) skew = long right tail → mean > median > mode. Normal → mean = median = mode.', detail: 'Negative skew has its long tail on the left, so the mean is pulled lowest.' },
      { point: 'Data type → measure: nominal → mode only · ordinal → median (or mode) · quantitative → mean, median or mode.' },
      { point: 'p < 0.05 = data at least this extreme would occur < 5% of the time if H₀ were true → reject H₀ (Q1 = C).', detail: 'p = 0.02 is significant, but practical importance is judged separately (Q4 = B). p > 0.05 ≠ “no difference”.' },
      { point: 'Error bars: heavy overlap → groups may not really differ; far apart → more convincing; wide bars → noisy, less consistent data.' },
      { point: 'Histogram (Q5): continuous intervals in numerical order, frequency on the y-axis, bars TOUCH. Gaps = bar chart (categories).' },
    ],
    howItCouldCome: [
      { format: 'Short answer', prompt: '“Calculate the mean, median and mode” from a small data set, then “what happens if one outlier is added?”' },
      { format: 'Short answer', prompt: '“Which measure best describes a typical value? Justify.”' },
      { format: 'MCQ', prompt: '“On this skewed curve, which line is the mean?” / “What does p = 0.03 mean?”' },
      { format: 'Long answer', prompt: '“Compare two studies’ error bars and p-values: which is significant, which effect is bigger?”' },
      { format: 'Long answer', prompt: '“Construct / critique the histogram”: why bars touch, modal class, what’s wrong with gaps or re-ordered intervals.' },
    ],
    solvedExample: {
      title: 'Monthly spending (Week 12 review example)',
      prompt: 'Five students spend 4,000, 5,000, 6,000, 7,000 and 78,000 LE per month. Find the mean, median and mode, say which best describes a typical student, and describe the skew.',
      steps: [
        { title: 'Order the data', body: '4,000 · 5,000 · 6,000 · 7,000 · 78,000 (n = 5).' },
        { title: 'Mean', body: 'Sum = 100,000 → 100,000 ÷ 5 = 20,000 LE.' },
        { title: 'Median', body: 'Position (5 + 1) ÷ 2 = 3rd value = 6,000 LE.' },
        { title: 'Mode', body: 'No value repeats → no mode.' },
        { title: 'Choose & justify', body: 'Median (6,000 LE). The 78,000 outlier drags the mean above 4 of the 5 students; the median is resistant to outliers.' },
        { title: 'Skew', body: 'One extreme high value gives a long right tail, so the data are positively skewed (mean > median).' },
      ],
      modelAnswer:
        'Mean = 20,000 LE, median = 6,000 LE, no mode. The median best represents a typical student because the 78,000 LE outlier pulls the mean up. The data are positively (right) skewed, so mean > median.',
    },
    related: [
      { sourceId: 'stats-quiz', label: 'Statistics Quiz — corrected key (Q1 C · Q2 A · Q3 B · Q4 B · Q5 histogram)', tier: 1 },
      {
        sourceId: 'wk-10-ct',
        label: 'Week 10 · Central Tendency',
        tier: 2,
        insights: [
          '“In right skewed (positive skewed) data, mean > median > mode.” The direction of the long tail defines the skew.',
          'Worked example: 3, 8, 12, 29, 32, 43, 50, 74, 98 → median = 32 (5th of 9).',
          'Word lengths 3 4 5 6 2 4 3 7 3 6: mean 4.3, median 4. Add an 11th word of 4 letters: the median stays the same, the mean decreases, and the mode becomes bimodal.',
          'Dispersion: range = highest − lowest; SD = spread around the mean; IQR = spread of the middle 50%.',
          'AUC sleep example: mean 6.5 h, SD 1.2 h, 95% CI 6.3–6.7 h.',
        ],
      },
      {
        sourceId: 'wk-10-eb',
        label: 'Week 10/11 · Error Bars & p-values',
        tier: 2,
        insights: [
          'H₀ = no difference/effect; H₁ = there is one. Common cut-offs: 0.05 and 0.01.',
          'p < 0.05 ≠ big effect ≠ practical importance; p > 0.05 ≠ no difference; significance ≠ causation (sugary drinks & obesity, p = 0.03).',
          'Study A: +1 mark, p = 0.01 (strong evidence, small effect) vs Study B: +12 marks, p = 0.08 (bigger effect, not significant).',
          'Error bars can show SD, standard error or confidence intervals. Small bars mean consistent data; overlapping bars mean the groups may not really differ.',
        ],
      },
      {
        sourceId: 'wk-12',
        label: 'Week 12 · Visual Data Representation',
        tier: 2,
        insights: [
          'Bar chart: categories, gaps, can be re-ordered. Histogram: numerical intervals, bars touch, must stay in numerical order.',
          'Pie chart = parts of a whole (ideally ≤ 5 categories). Line graph = change over time. Scatter plot = two numerical variables (correlation).',
          'Misleading graphs: truncated y-axis exaggerates differences; a shared upward trend can make spurious correlations.',
          'Empirical rule: ~68% within 1 SD, ~95% within 2 SD, ~99.7% within 3 SD.',
        ],
      },
    ],
  },
  {
    id: 'Q4',
    number: 4,
    title: 'Document Study',
    emailWording: 'Document study (e.g.: major assignments)',
    accent: 'vermilion',
    oneLiner: 'Dissect a passage: annotate → reverse-outline → find the claim and evidence → map the argument → check validity, stats, fallacies and assumptions.',
    mustKnow: [
      { point: 'Expect a document like the Validity Assignment exercises: a study write-up, article or passage, often with a graph or table.' },
      {
        point: 'Annotate (Outlining Workshop): circle important words · underline key ideas · arrows for related ideas · number steps/lists · “?” questions · “!” disagreements · “*” important ideas.',
      },
      {
        point: 'Reverse outline: one numbered sentence per paragraph (its topic sentence), then check every paragraph links back to the thesis.',
        detail: 'Use it to find weak areas and gaps. Formal outline levels go I, II → A, B → 1, 2, in order of importance.',
      },
      {
        point: 'Fallacy checklist (Lecture 6): hasty generalization · ad populum · appeal to authority · post hoc / false cause · false dichotomy · slippery slope · straw man · red herring · ad hominem · appeal to ignorance · circular reasoning · weak analogy.',
      },
      { point: 'Assumption = the hidden link between the evidence and the inference. Take-it-away test: if it were false, would the argument still work?' },
      { point: 'Argument map (Lecture 7): independent premises each support C alone (separate arrows); linked premises only work together (P1 & P2 → C, one arrow); mixed = both.' },
      { point: 'Always check the document’s own figure: does the data support the claim? (The jewelweed graph contradicted the conclusion.)' },
    ],
    howItCouldCome: [
      { format: 'Long answer', prompt: '“Reverse-outline the passage: thesis + one sentence per paragraph; which paragraph is weakest?”' },
      { format: 'Short answer', prompt: '“Identify two logical fallacies; quote the sentence and name each.”' },
      { format: 'Short answer', prompt: '“State one unstated assumption in ¶4.” / “Annotate ¶2 with a ? and a ! note.”' },
      { format: 'Long answer', prompt: '“Map the argument: premises, conclusion, independent or linked, plus an objection.”' },
      { format: 'Long answer', prompt: '“Evaluate the study’s internal and conclusion validity using its graph.”' },
    ],
    solvedExample: {
      title: 'Dissecting a short passage',
      prompt:
        '“Everyone at AUC is switching to FocusFuel. Dr. Sami, a famous TV chef, says it sharpens memory. Students who drank it last semester got higher grades, so the drink causes better grades. AUC must either sell it in every cafeteria or accept falling grades.” Identify the claim, the fallacies, one assumption, and map the argument.',
      steps: [
        { title: 'Annotate first', body: 'Circle “causes”, “must”, “everyone”. Put a “!” next to “either… or” and a “?” next to “higher grades” (compared with whom?).' },
        { title: 'Find the claim (thesis)', body: 'AUC should sell FocusFuel because it improves memory and grades.' },
        { title: 'Name the fallacies', body: '“Everyone is switching” = ad populum. A TV chef on memory = appeal to (irrelevant) authority. “Drank it → higher grades, so it causes them” = post hoc / false cause. “Either sell it or accept falling grades” = false dichotomy.' },
        { title: 'Find the hidden assumption', body: 'That drinkers and non-drinkers were otherwise alike (same study habits, motivation). Take it away and the causal claim collapses.' },
        { title: 'Map it', body: 'P1 popularity, P2 Dr. Sami, P3 grades → C. These are independent premises: each is offered as its own reason, with separate arrows.' },
      ],
      modelAnswer:
        'Claim: AUC should sell FocusFuel because it boosts memory and grades. Fallacies: ad populum (“everyone”), appeal to authority (TV chef), post hoc / false cause (grades), false dichotomy (sell it or grades fall). Assumption: drinkers and non-drinkers were otherwise comparable. Map: three independent premises (popularity, authority, grades) each point to C.',
    },
    related: [
      {
        sourceId: 'outline-workshop',
        label: 'Outlining Workshop — Engy Mito',
        tier: 2,
        insights: [
          'Writing process: prewriting → drafting → revising → editing.',
          'Outlining = a plan for the paper; it reveals holes in the argument before you write.',
          'Reverse outline: start from a draft, list each paragraph’s topic sentence (or a one-sentence summary), number them. Check: does every paragraph relate to the thesis? Is the order easy to follow? Is anything repetitive or purposeless?',
          'Reverse outlines also help annotate a text. Readers circle, underline, draw arrows, number, and mark ?, !, * in the margin.',
        ],
      },
      { sourceId: 'validity-assign', label: 'Validity Assignment (the model “document”)', tier: 1 },
      {
        sourceId: 'lec-6',
        label: 'Lecture 6 · Fallacies, Inferences & Assumptions',
        tier: 2,
        insights: [
          'Fallacy = an error in reasoning that sounds logical. Post hoc: “because B came after A, A caused B” (temporality ≠ causality).',
          'Good inference = supported by the evidence without going beyond it (“associated with a reduced risk”, not “proves… the only factor”).',
          'Chain: observation → assumption → inference. The assumption is the hidden link.',
          'Weaken a causal claim with an alternative explanation that directly challenges the link.',
        ],
      },
      {
        sourceId: 'lec-7',
        label: 'Lecture 7 · Argument Mapping',
        tier: 2,
        insights: [
          'Independent premises: remove one and the others still support C.',
          'Interdependent (linked): all are needed; written P1 & P2 & P3 → C with a single arrow.',
          'Mixed: (P1 & P2) → C plus P3 → C. Mark any unstated assumption.',
        ],
      },
      {
        sourceId: 'lec-4',
        label: 'Lecture 4 · Types of Reasoning',
        tier: 2,
        insights: [
          'Deduction predicts what you should see (certainty) · Induction finds a pattern (probability) · Abduction explains what you see (plausibility, best guess).',
          'Pseudoscience stops at induction or abduction and never moves to deduction and testing.',
        ],
      },
      {
        sourceId: 'lec-9',
        label: 'Lecture 9 · Hypothesis & Distinctions',
        tier: 2,
        insights: [
          'A good hypothesis is testable (falsifiable), measurable, objective and specific.',
          'H₀ = no relationship/difference; H₁ = there is one. Laws describe what happens; theories explain why.',
          'Affirming the consequent (If P then Q; Q; therefore P) is invalid.',
        ],
      },
      {
        sourceId: 'lec-2',
        label: 'Lecture 2 · Pillars of Scientific Thinking',
        tier: 2,
        insights: ['Logic (theory) and evidence (observation) are the 2 pillars. Skepticism = suspending judgment. Watch for authority, tenacity and intuition as weak “ways of knowing”.'],
      },
    ],
  },
];

export const GUIDE_BY_ID: Record<QId, QuestionGuide> = Object.fromEntries(QUESTION_GUIDES.map((g) => [g.id, g])) as Record<QId, QuestionGuide>;

/** Extra flashcards for Tier 2 insights + the Outlining Workshop (Q4). */
export const FLASHCARDS_GUIDES: Flashcard[] = [
  { id: 'fc-g-q1-1', fileId: 'wk-8', unit: 'methodology', front: 'Single-group threats to internal validity (Week 8)?', back: 'History · Maturation · Testing · Instrumentation · Mortality (attrition) · Regression to the mean.\nFix: add a control group.' },
  { id: 'fc-g-q1-2', fileId: 'wk-8', unit: 'methodology', front: 'History vs. maturation threat?', back: 'History = an outside EVENT between the two measurements.\nMaturation = natural change WITHIN participants over time.' },
  { id: 'fc-g-q1-3', fileId: 'wk-8', unit: 'methodology', front: 'Testing vs. instrumentation threat?', back: 'Testing = the participant changes because of the pre-test.\nInstrumentation = the measuring tool or observer changes during the study.' },
  { id: 'fc-g-q1-4', fileId: 'wk-8', unit: 'methodology', front: 'Selection bias: what is it and what fixes it?', back: 'Groups are not comparable at baseline (multiple-group threat). Fix: randomization.' },
  { id: 'fc-g-q1-5', fileId: 'wk-8', unit: 'methodology', front: 'Reliability vs. validity (scale example)?', back: 'Reliability = consistency; validity = accuracy.\nTrue weight 70 kg: 72, 72, 72 → reliable but NOT valid.' },
  { id: 'fc-g-q1-6', fileId: 'lec-10', unit: 'methodology', front: 'Single-blind vs. double-blind?', back: 'Single: participants don’t know their group.\nDouble: participants AND the researchers measuring outcomes don’t know.' },
  { id: 'fc-g-q3-1', fileId: 'wk-10-ct', unit: 'quantitative', front: 'Positive skew: order of mean, median, mode?', back: 'Long right tail → mean > median > mode (outliers pull the mean toward the tail).' },
  { id: 'fc-g-q3-2', fileId: 'wk-10-ct', unit: 'quantitative', front: 'Which measure for nominal / ordinal / quantitative data?', back: 'Nominal → mode only. Ordinal → median (or mode). Quantitative → mean, median or mode (median if skewed).' },
  { id: 'fc-g-q3-3', fileId: 'wk-10-eb', unit: 'quantitative', front: 'Study A: +1 mark, p = 0.01. Study B: +12 marks, p = 0.08. Which is “better”?', back: 'A is statistically significant but tiny; B is a bigger effect but not significant (likely too small a sample). Significance ≠ importance; p > 0.05 ≠ no difference.' },
  { id: 'fc-g-q3-4', fileId: 'wk-10-eb', unit: 'quantitative', front: 'What do overlapping error bars suggest?', back: 'Heavy overlap → the groups may not really differ. Far apart with little overlap → more convincing. Wide bars → noisy, less consistent data.' },
  { id: 'fc-g-q4-1', fileId: 'outline-workshop', unit: 'capstone', front: 'What is a reverse outline?', back: 'An outline built FROM a draft: one numbered sentence (topic sentence) per paragraph, used to check structure and find weak areas.' },
  { id: 'fc-g-q4-2', fileId: 'outline-workshop', unit: 'capstone', front: 'Reverse-outline checklist?', back: 'Every paragraph relates to the thesis · ideas are easy to follow · not repetitive · paragraphs are an appropriate length and all have a purpose.' },
  { id: 'fc-g-q4-3', fileId: 'outline-workshop', unit: 'capstone', front: 'Annotation marks (Readers Annotate)?', back: 'Circle important words · underline key ideas · arrows for related ideas · number steps/lists · ? questions · ! disagreements · * important ideas.' },
  { id: 'fc-g-q4-4', fileId: 'outline-workshop', unit: 'capstone', front: 'The 4 steps of the writing process?', back: 'Prewriting → Drafting → Revising → Editing.' },
  { id: 'fc-g-q4-5', fileId: 'outline-workshop', unit: 'capstone', front: 'Formal outline numbering order?', back: 'I, II, III → A, B, C → 1, 2, 3 (indented in order of importance).' },
  { id: 'fc-g-q4-6', fileId: 'lec-6', unit: 'foundations', front: 'The take-it-away test?', back: 'To check a required assumption: if it were false, would the argument still make sense? If not, it is a required assumption.' },
  { id: 'fc-g-q4-7', fileId: 'lec-7', unit: 'foundations', front: 'Independent vs. linked premises?', back: 'Independent: each supports C alone (separate arrows).\nLinked: only together (P1 & P2 → C, one arrow).' },
];
