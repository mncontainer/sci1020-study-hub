import type { QuizQuestion } from '../types/study';

export const QUIZZES_UNIT_2: QuizQuestion[] = [
  // WK 08 — Research Validity & Reliability (6 Qs)
  {
    id: 'q-wk8-1',
    fileId: 'wk-8',
    unit: 'methodology',
    pillar: 'validity-methods',
    prompt:
      'A chemical balance in a lab weighs a standard 70.0 g calibration block three times and outputs 72.0 g, 72.0 g, and 72.0 g. How does Week 8 classify this instrument?',
    options: [
      'Low reliability and low validity',
      'High reliability (consistent) and low validity (inaccurate)',
      'Low reliability and high validity',
      'High reliability and high validity',
    ],
    correctIndex: 1,
    explanation:
      'Slide 40 uses the exact 70 kg vs. 72, 72, 72 kg example: reproducing the exact same reading shows high reliability (consistency), while missing the true value by +2 units every time means low validity (accuracy).',
  },
  {
    id: 'q-wk8-2',
    fileId: 'wk-8',
    unit: 'methodology',
    pillar: 'validity-methods',
    prompt:
      'A researcher observes classroom engagement before and after introducing a new teaching style. In Week 1 she counts only raised hands; in Week 6 she counts raised hands, nodding, and eye contact, then concludes engagement doubled. Which internal-validity threat occurred?',
    options: ['Testing threat', 'Instrumentation threat', 'Mortality (attrition) threat', 'Regression to the mean'],
    correctIndex: 1,
    explanation:
      'Slides 28–30 contrast Testing vs. Instrumentation directly: here the observer’s scoring criteria (the measurement process) changed between pre and post, which is an Instrumentation threat!',
  },
  {
    id: 'q-wk8-3',
    fileId: 'wk-8',
    unit: 'methodology',
    pillar: 'validity-methods',
    prompt:
      'To evaluate remedial math tutoring, a school enrolls ONLY students who scored in the bottom 10% on the first quiz. On the posttest, their average rises slightly closer to the class mean even without a control group. Which single-group threat best explains this?',
    options: [
      'Construct validity',
      'Regression threat (regression to the mean)',
      'External validity',
      'Double-blinding',
    ],
    correctIndex: 1,
    explanation:
      'Slide 32: Selecting participants based on extreme low (bottom 10%) or high pretest scores triggers Regression to the Mean ("you can only go up from here") because extreme chance fluctuations gravitate back toward average.',
  },
  {
    id: 'q-wk8-4',
    fileId: 'wk-8',
    unit: 'methodology',
    pillar: 'validity-methods',
    prompt:
      'An instructor tests a new Scientific Thinking module in her own 9:00 AM Section 1 while using another professor’s 2:00 PM Section 2 as the "control group." Why does this fail proper randomization?',
    options: [
      'Because a control group is never allowed in educational research.',
      'Because intact sections were not randomly assigned at the individual level—differences in instructor style or student schedules create selection/confounding bias ("am I testing my module, or testing myself?").',
      'Because two groups are too many for internal validity.',
      'Because logical validity forbids comparing classes.',
    ],
    correctIndex: 1,
    explanation:
      'Slide 36 highlights this exact scenario: using intact classrooms taught by different professors introduces baseline selection bias and instructor confounding rather than true random assignment.',
  },
  {
    id: 'q-wk8-5',
    fileId: 'wk-8',
    unit: 'methodology',
    pillar: 'case-studies',
    prompt:
      'In the Week 8 case study where 10 children ate either fruits/vegetables or color-coated candies/cookies for lunch and took an attention-span test, why was CONSTRUCT validity threatened when the authors concluded "food coloring provokes ADHD in people"?',
    options: [
      'Because 10 participants is a small sample size.',
      'Because they measured brief "attention span" (only one narrow piece of clinical ADHD) and generalized from children to "all people."',
      'Because candies also contain much more sugar than vegetables.',
      'Because children dropped out before lunch ended.',
    ],
    correctIndex: 1,
    explanation:
      'Slide 56: Small n=10 is Statistical Conclusion validity; sugar in candies is Internal validity; mismatching the measured indicator ("attention span" in kids) with the claimed construct ("ADHD symptoms in people") is Construct validity!',
  },
  {
    id: 'q-wk8-6',
    fileId: 'wk-8',
    unit: 'methodology',
    pillar: 'validity-methods',
    prompt:
      'How does Logical Validity differ from Research Validity?',
    options: [
      'Logical validity applies only to inductive surveys, while research validity applies only to math proofs.',
      'Logical validity checks whether a conclusion follows from premises by structure (even if premises are false), whereas research validity checks whether empirical study findings accurately reflect real-world reality.',
      'They mean the exact same thing.',
      'Logical validity requires a sample size over 100.',
    ],
    correctIndex: 1,
    explanation:
      'Slides 9–10 & 48–50: "All coffee drinkers fail; Sara drinks coffee → Sara fails" is logically valid in form, whereas a real study linking coffee to GPA must battle stress confounders and measurement accuracy (research validity).',
  },

  // LEC 09 — Hypotheses & Distinctions (6 Qs)
  {
    id: 'q-lec9-1',
    fileId: 'lec-9',
    unit: 'methodology',
    pillar: 'validity-methods',
    prompt:
      'Which of the following statements satisfies all four criteria of a GOOD scientific hypothesis from Lecture 9?',
    options: [
      '"Chocolate ice cream is better than vanilla ice cream."',
      '"Our universe is surrounded by a second universe with which we can never have any physical contact."',
      '"Garlic repels invisible vampires."',
      '"If a bucket of water is left uncovered, it will evaporate faster than an identical covered bucket."',
    ],
    correctIndex: 3,
    explanation:
      'Slides 38–40: Good hypotheses are testable/falsifiable, measurable, objective, and specific. Options A (value judgment), B (untestable/no contact), and C (unmeasurable supernatural entity) all fail.',
  },
  {
    id: 'q-lec9-2',
    fileId: 'lec-9',
    unit: 'methodology',
    pillar: 'validity-methods',
    prompt:
      'Classify these three statements in order using Lecture 9’s taxonomy:\n(1) "Momentum equals the product of a body’s mass and velocity (p = mv)."\n(2) "Living organisms evolve over generations via natural selection."\n(3) "Some numbers are luckier than others."',
    options: [
      '(1) Theory, (2) Hypothesis, (3) Fact',
      '(1) Law, (2) Theory, (3) Belief',
      '(1) Fact, (2) Law, (3) Hypothesis',
      '(1) Hypothesis, (2) Law, (3) Belief',
    ],
    correctIndex: 1,
    explanation:
      'Slides 43–44 & 48–49: p = mv is a Scientific Law (describes what happens mathematically); Natural Selection is a Scientific Theory (explains how and why species change); lucky numbers is an untestable Belief.',
  },
  {
    id: 'q-lec9-3',
    fileId: 'lec-9',
    unit: 'methodology',
    pillar: 'validity-methods',
    prompt:
      'Which statement best captures the relationship between Scientific Theories and Scientific Laws?',
    options: [
      'A hypothesis becomes a theory, and once proven 100% true it upgrades into a law.',
      'Laws describe consistent patterns of WHAT happens in nature, whereas Theories explain WHY and HOW those phenomena happen.',
      'Laws are tentative guesses, whereas theories are untestable beliefs.',
      'Theories exist only in biology, while laws exist only in physics.',
    ],
    correctIndex: 1,
    explanation:
      'Slides 48–49 ("basketball analogy"): Gravity accelerating falling objects at 9.8 m/s² is a Law describing the pattern; Einstein’s General Relativity is the Theory explaining why mass curves spacetime.',
  },
  {
    id: 'q-lec9-4',
    fileId: 'lec-9',
    unit: 'methodology',
    pillar: 'validity-methods',
    prompt:
      'A botanist tests whether fertilizer mass (0 g, 5 g, 10 g) changes tomato plant height while keeping pot size, soil type, water volume, and sunlight identical. Identify the Independent Variable (IV) and Dependent Variable (DV):',
    options: [
      'IV: Plant height; DV: Fertilizer mass',
      'IV: Fertilizer mass (manipulated cause); DV: Tomato plant height (measured effect)',
      'IV: Sunlight and water; DV: Pot size',
      'IV: The 0 g control plant; DV: Soil type',
    ],
    correctIndex: 1,
    explanation:
      'Slide 58: The scientist intentionally changes the Independent Variable (grams of fertilizer) and measures the responding Dependent Variable (plant growth/height), while holding controlled variables constant.',
  },
  {
    id: 'q-lec9-5',
    fileId: 'lec-9',
    unit: 'methodology',
    pillar: 'validity-methods',
    prompt:
      'In the 1950s debate over "Smoking causes premature death," which observation—had it occurred—would have FALSIFIED that hypothesis?',
    options: [
      'Higher lung-cancer mortality among heavy smokers than non-smokers',
      'Equal mortality rates between smokers and non-smokers, zero dose-response relationship, and no health gain after quitting',
      'Discovering carcinogenic tar inside cigarette smoke',
      'Running a cohort study following smokers over 20 years',
    ],
    correctIndex: 1,
    explanation:
      'Slide 33 specifically lists the three falsifying conditions: equal mortality in smokers & non-smokers, no dose-response, and no improvement after quitting.',
  },
  {
    id: 'q-lec9-6',
    fileId: 'lec-9',
    unit: 'methodology',
    pillar: 'validity-methods',
    prompt:
      'When testing whether a new study technique improves final exam grades, what is the Null Hypothesis (H₀)?',
    options: [
      'The new study technique doubles exam grades.',
      'The new study technique has NO effect on final exam grades (no difference from standard studying).',
      'Students dislike the new study technique.',
      'Only honors students use the new study technique.',
    ],
    correctIndex: 1,
    explanation:
      'Slide 61: H₀ states there is no effect, no difference, or no relationship—scientists test whether empirical evidence is strong enough to reject H₀ in favor of H₁.',
  },

  // WK 09 — Bioethics (6 Qs)
  {
    id: 'q-wk9-1',
    fileId: 'wk-9',
    unit: 'methodology',
    pillar: 'validity-methods',
    prompt:
      'A defense attorney discovers her client is actually guilty. Out of a personal conviction to see justice served, she announces her client’s guilt to the judge. According to Week 9, her action is:',
    options: [
      'Both ethical and legal',
      'Potentially aligned with her personal MORALS, yet deeply UNETHICAL because it violates professional attorney-client privilege codes',
      'Ethical but immoral, like Mafia Omertà',
      'An example of scientific empiricism',
    ],
    correctIndex: 1,
    explanation:
      'Slide 15 uses this exact lawyer example to illustrate "possibly moral, yet unethical"—personal moral compass vs. binding external professional code of ethics.',
  },
  {
    id: 'q-wk9-2',
    fileId: 'wk-9',
    unit: 'methodology',
    pillar: 'validity-methods',
    prompt:
      'Which statement best explains why "Ethics is NOT simply following the law or cultural norms"?',
    options: [
      'Laws and cultural traditions can themselves be unjust or ethically blind—for example, slavery was once legal and child marriage or "wasta" may be culturally normalized while violating fairness and autonomy.',
      'Laws never overlap with ethical rules.',
      'Science automatically writes every country’s laws.',
      'Ethics is based purely on individual feelings of guilt.',
    ],
    correctIndex: 0,
    explanation:
      'Slides 18–27 stress that ethics is NOT feelings, religion, law (slavery was legal), cultural norms (child marriage/wasta), or science (knowing how to clone a human doesn’t tell us whether we ought to).',
  },
  {
    id: 'q-wk9-3',
    fileId: 'wk-9',
    unit: 'methodology',
    pillar: 'validity-methods',
    prompt:
      'A public policy delivers huge economic gains to 90% of citizens while imposing severe hardship on 10%. Which two ethical frameworks clash most directly over this trade-off according to Slide 38?',
    options: [
      'Utilitarian Approach (maximizes net total benefit for the majority) vs. Common Good / Rights Approaches (society’s shared systems & dignity must protect everyone, not sacrifice a minority as mere means)',
      'Tenacity vs. Intuition',
      'Construct Validity vs. External Validity',
      'Descriptive vs. Inferential ethics',
    ],
    correctIndex: 0,
    explanation:
      'Slide 38 directly contrasts Utilitarianism (accepts harming 10% if 90% gain maximum net utility) against the Common Good Approach (shared conditions that work for everyone in the community) and Rights (humans are ends, never mere means).',
  },
  {
    id: 'q-wk9-4',
    fileId: 'wk-9',
    unit: 'methodology',
    pillar: 'validity-methods',
    prompt:
      'Late at night with zero security cameras around, a student finds a classmate’s lost smartphone and returns it to campus security because "I want to be an honest, trustworthy person." Which ethical framework is guiding this choice?',
    options: ['The Utilitarian Approach', 'The Virtue Approach', 'The Legal Positivist Approach', 'Quasi-Experimental Ethics'],
    correctIndex: 1,
    explanation:
      'Slides 39–40 use this exact lost-phone example for the Virtue Approach: acting out of habits of ideal character ("What kind of person will I become if I do this?").',
  },
  {
    id: 'q-wk9-5',
    fileId: 'wk-9',
    unit: 'methodology',
    pillar: 'case-studies',
    prompt:
      'Which combination of facts accurately describes the Tuskegee Syphilis Study (1932–1972)?',
    options: [
      'Researchers randomly injected 600 prisoners with syphilis bacteria and halted the trial as soon as penicillin arrived in 1943.',
      'It was a 40-year naturalistic observation of 600 Black men (399 with syphilis, 201 without) in Alabama where informed consent was never collected, men were told they had "bad blood," and curative penicillin was withheld even after 1943.',
      'It was a double-blind RCT testing penicillin dosages with full written consent.',
      'It took place in 1947 in Nuremberg and drafted the 10-point ethical code.',
    ],
    correctIndex: 1,
    explanation:
      'Slide 43: The Tuskegee study did NOT infect the men—it was an unethical naturalistic observation of untreated syphilis that deceived participants ("bad blood"), lacked informed consent, and denied penicillin long after 1943.',
  },
  {
    id: 'q-wk9-6',
    fileId: 'wk-9',
    unit: 'methodology',
    pillar: 'case-studies',
    prompt:
      'Under the 10-point Nuremberg Code (1947), what is Principle #1, and who holds the right or duty to stop an experiment once it has started?',
    options: [
      'Principle #1 is government approval; once consent is signed, neither party can stop until data collection ends.',
      'Principle #1 is that voluntary consent of the human subject is absolutely essential; BOTH the human subject (#9) can withdraw anytime AND the scientist in charge (#10) must terminate if injury, disability, or death becomes likely.',
      'Principle #1 is paying participants burial insurance; only a court judge may stop a trial.',
      'Principle #1 is double-blinding; only the sponsor company can halt the study.',
    ],
    correctIndex: 1,
    explanation:
      'Slides 48–50 detail the 10 points of the 1947 Nuremberg Code: voluntary consent (#1), participant freedom to end participation (#9), and investigator obligation to terminate if continuation risks injury/death (#10).',
  },

  // LEC 10 — Research Methods & Study Design (6 Qs)
  {
    id: 'q-lec10-1',
    fileId: 'lec-10',
    unit: 'methodology',
    pillar: 'validity-methods',
    prompt:
      'Epidemiologists want to investigate whether heavy use of a specific toxic nail-polish solvent is linked to a rare liver cancer. They recruit 120 patients already diagnosed with liver cancer and 120 healthy matched adults, then review past occupational and cosmetic exposure histories. What study design is this?',
    options: [
      'Randomized Controlled Trial (RCT)',
      'Prospective Cohort Study',
      'Case-Control Study (Retrospective analytical observational study)',
      'Naturalistic Observation',
    ],
    correctIndex: 2,
    explanation:
      'Slides 18 & 26–27: Starting with the OUTCOME (cases with cancer vs. healthy controls) and looking backward in time for past exposure is a Case-Control study—ideal and ethical when an RCT would be harmful and the disease is rare.',
  },
  {
    id: 'q-lec10-2',
    fileId: 'lec-10',
    unit: 'methodology',
    pillar: 'validity-methods',
    prompt:
      'How does a Cohort Study differ from a Cross-Sectional Study?',
    options: [
      'A cohort study randomly assigns harmful exposures, whereas a cross-sectional study uses placebos.',
      'A cohort study groups participants by exposure status (exposed vs. unexposed) and follows them over time to track outcomes, whereas a cross-sectional study measures exposure and outcome simultaneously at a single snapshot in time.',
      'A cross-sectional study takes 20 years, whereas a cohort study takes one afternoon.',
      'Cohort studies only examine one single patient in a clinic.',
    ],
    correctIndex: 1,
    explanation:
      'Slides 25–27: Cross-sectional = one-time snapshot (e.g., screen time & stress questionnaire today). Cohort = longitudinal tracking from exposure (smokers vs. non-smokers) forward over years to outcome.',
  },
  {
    id: 'q-lec10-3',
    fileId: 'lec-10',
    unit: 'methodology',
    pillar: 'case-studies',
    prompt:
      'What key ethical and methodological lesson does Lecture 10 draw from the 1939 "Monster Study" (where Iowa orphans were belittled for stuttering) and the question "Does child abuse lead to adult crime?"',
    options: [
      'Experimental RCTs must always be used, even when treatments cause psychological trauma.',
      'When manipulating an independent variable would harm human subjects, researchers MUST NOT run an experiment—they investigate correlations and observational designs instead.',
      'Children under age 10 are immune to verbal conditioning.',
      'Placebo sugar pills cure speech disorders.',
    ],
    correctIndex: 1,
    explanation:
      'Slides 12–17 connect the Monster Study (> $1M lawsuit for harming orphans) directly to child-abuse research: you cannot randomly assign children to be abused or traumatized, so science uses observational/correlational analysis.',
  },
  {
    id: 'q-lec10-4',
    fileId: 'lec-10',
    unit: 'methodology',
    pillar: 'validity-methods',
    prompt:
      'A study finds a strong positive correlation between sleeping with your shoes on and waking up with a headache. According to Slide 36, why is concluding "shoes cause headaches" wrong?',
    options: [
      'Because correlation coefficients are always negative.',
      'Because a Confounding Variable—going to bed drunk the night before—affects BOTH sleeping with shoes on AND waking up with a headache.',
      'Because shoes act as a double-blind placebo.',
      'Because headaches cannot be operationally defined.',
    ],
    correctIndex: 1,
    explanation:
      'Slide 36 & 46: A confounder is a third variable linked to BOTH the supposed cause (shoes on) and the outcome (headache), creating a spurious association.',
  },
  {
    id: 'q-lec10-5',
    fileId: 'lec-10',
    unit: 'methodology',
    pillar: 'validity-methods',
    prompt:
      'Which statement accurately distinguishes Control Variables from Confounders (Slide 47)?',
    options: [
      'They are identical; every control variable is a confounder.',
      'Not all control variables are confounders (some, like pot size, are simply held constant preventatively), whereas confounders are actually associated with BOTH the independent and dependent variables and must be controlled by design or statistics.',
      'Confounders exist only in lab RCTs, while control variables exist only in surveys.',
      'Researchers try to maximize confounders and eliminate control variables.',
    ],
    correctIndex: 1,
    explanation:
      'Slide 47 states verbatim: "Not all control variables are confounders, but all recognized confounders should be controlled for" (via randomization, matching, or statistical adjustment).',
  },
  {
    id: 'q-lec10-6',
    fileId: 'lec-10',
    unit: 'methodology',
    pillar: 'validity-methods',
    prompt:
      'Look at this survey item: "Are you against not banning disgusting cigarette smoking in public campus spaces?" Which survey design principles from Slide 39 does it violate?',
    options: [
      'Only small sample size',
      'Both emotionally loaded wording ("disgusting") AND a confusing double negative ("against not banning")',
      'Lack of a placebo control group',
      'Excessive naturalistic observation',
    ],
    correctIndex: 1,
    explanation:
      'Slide 39 warns survey writers to avoid leading questions, emotionally loaded phrases ("disgusting habit"), unexplained technical jargon, and double negatives ("against not having...").',
  },
];
