import type { UnitId } from '../types/study';

export interface FolderUnitOverview {
  id: UnitId;
  badge: string;
  title: string;
  color: 'cobalt' | 'teal' | 'amber' | 'vermilion';
  summary: string;
  fileIds: string[];
}

export interface ExamBlueprintPillar {
  number: string;
  title: string;
  sourceNote: string;
  whatToKnow: string;
  linkedFileIds: string[];
}

export interface MasterCaseStudy {
  id: string;
  title: string;
  fileId: string;
  fileCode: string;
  category: 'Bias & Blinding' | 'Pseudoscience & Logic' | 'Research Validity' | 'Bioethics' | 'Document Study';
  hook: string;
  coreTakeaway: string;
}

export const FOLDER_EXECUTIVE_SUMMARY = {
  courseCode: 'SCI 1020',
  university: 'The American University in Cairo (AUC)',
  semester: 'Fall 2026',
  headline: 'Everything in Your "Scithink final" Folder — Explained Simply',
  shortPitch:
    'Your 13 Drive files tell one connected story: how humans get fooled by intuition, biases, and bad logic (Act I), how scientists design valid & ethical studies to test hypotheses without fooling themselves (Act II), how we summarize numbers, error bars, p-values, and graphs honestly (Act III), and how to put all of those tools together to evaluate real scientific papers and health claims (Week 13 Capstone + Final Review).',
  officialCatalogAlignment:
    'Aligned directly with AUC SCI 1020 Core Curriculum outcomes: demarcation of science vs. pseudoscience, deductive/inductive/abductive reasoning, argument mapping & fallacies, experimental vs. observational study design, the 4 dimensions of research validity, bioethics, and quantitative/graphical data interpretation.',
};

export const FOLDER_UNITS: FolderUnitOverview[] = [
  {
    id: 'foundations',
    badge: 'ACT I · FILES 01–04',
    title: 'Foundations, Reasoning, Fallacies & Argument Mapping',
    color: 'cobalt',
    summary:
      'Why unguided human intuition, tenacity, and authority fail; how Empiricism + Rationalism + Skepticism form the pillars of science; distinguishing Deductive (certainty), Inductive (probability/patterns), and Abductive (plausible best-guess explanation) reasoning; spotting 14 logical fallacies and hidden assumptions ("Take It Away Test"); and mapping Independent vs. Interdependent (Linked) premises.',
    fileIds: ['lec-2', 'lec-4', 'lec-6', 'lec-7'],
  },
  {
    id: 'methodology',
    badge: 'ACT II · FILES 05–08',
    title: 'Hypotheses, Study Design, Research Validity & Bioethics',
    color: 'teal',
    summary:
      'Turning observations into falsifiable hypotheses (H₀ vs. H₁) and distinguishing Facts, Laws (describe what), Theories (explain why), and Beliefs; choosing Experimental (RCT, Quasi-experimental) vs. Observational (Cohort, Case-Control, Cross-Sectional, Case Study, Naturalistic) designs; defending the 4 Research Validities (Statistical, Internal, Construct, External) & Reliability; and applying the 5 Ethical Approaches & 10-point Nuremberg Code.',
    fileIds: ['wk-8', 'lec-9', 'wk-9', 'lec-10'],
  },
  {
    id: 'quantitative',
    badge: 'ACT III · FILES 09–11 & 13',
    title: 'Central Tendency, Error Bars, p-Values & Visual Data',
    color: 'amber',
    summary:
      'Choosing Mean vs. Median vs. Mode across symmetric and skewed distributions; measuring spread (Range, SD, IQR, 68-95-99.7 rule); interpreting p-values (probability of data ≥ extreme assuming H₀ is true—NOT practical importance!) and SD error-bar overlap; picking Histograms (touching bars, numerical intervals) vs. Bar Charts, Scatter Plots, Line Graphs, and Population Pyramids; data cleaning; plus the Verified Canvas Statistics Quiz Key.',
    fileIds: ['wk-10-ct', 'wk-10-eb', 'wk-12', 'stats-quiz'],
  },
  {
    id: 'capstone',
    badge: 'CAPSTONE · FILE 12',
    title: 'Week 13 Brain Health: Putting Scientific Thinking to the Test',
    color: 'vermilion',
    summary:
      'Full-course synthesis evaluating real empirical studies and media myths: operational definitions of cognition, generational confounding in cross-sectional aging studies, synaptic pruning & myelination ("stops at 25" myth), fMRI testing of Left/Right-brain personalities, Bilingualism & Cognitive Reserve (Alladi vs. Zahodne), MIND Diet Cohort vs. 3-Year RCT (p = 0.23, CI crossing 0), and Brain-Training transfer.',
    fileIds: ['wk-13'],
  },
];

export const PROF_EXAM_BLUEPRINT: ExamBlueprintPillar[] = [
  {
    number: '01',
    title: 'Research Validity & Research Methods',
    sourceNote: 'Reiterated by Prof. Youssef Abdel Aziz (15 Dec email)',
    whatToKnow:
      'Distinguish Logical Validity vs. Research Validity; audit studies across Statistical Conclusion, Internal (6 single-group threats + selection/experimenter bias), Construct, and External validity; Reliability vs. Validity (scale & dartboard); RCTs, Cohort (exposure → outcome) vs. Case-Control (outcome → past exposure), Cross-Sectional, Confounders vs. Control Variables, Randomization, Placebo, and Double-Blinding.',
    linkedFileIds: ['wk-8', 'lec-9', 'lec-10'],
  },
  {
    number: '02',
    title: 'Case Studies Seen in Class',
    sourceNote: 'High-yield scenarios woven through Lectures 2–13',
    whatToKnow:
      'Know the design flaw, bias, or ethical violation in every class case: Clever Hans (visual cues → double blinding), Helene Hadsell / Law of Attraction (pseudoscience, no falsifiable deduction), ADHD & Food Coloring (10 kids — all 4 validities), Tuskegee Syphilis Study, Nazi Experiments & Nuremberg Code, Monster Study (22 Iowa orphans), Omar Sleep Case Study, and Week 13 Brain Health studies.',
    linkedFileIds: ['lec-2', 'lec-4', 'wk-8', 'wk-9', 'lec-10', 'wk-13'],
  },
  {
    number: '03',
    title: 'Central Tendency & Quantitative Reasoning',
    sourceNote: 'Reviewed via Verified Canvas Statistics Quiz + Weeks 10–12',
    whatToKnow:
      'Mean vs. Median vs. Mode (especially why Median wins on skewed income/spending data); Positive (Mean > Median > Mode) vs. Negative skew; recalculating averages when adding a data point; interpreting p < 0.05 and p = 0.02 accurately without claiming big effect size; error-bar spread & overlap; and constructing Histograms (sequential intervals on x-axis, frequency on y-axis, touching bars).',
    linkedFileIds: ['wk-10-ct', 'wk-10-eb', 'wk-12', 'stats-quiz'],
  },
  {
    number: '04',
    title: 'Document Study & Scientific Claim Evaluation',
    sourceNote: 'Evaluating abstracts, data tables, graphs & ads',
    whatToKnow:
      'Read a short research summary, advertisement ("NeuroBoost"), or chart/table and identify: the hypothesis/variables, study design, justified conclusion vs. causal overclaim, hidden assumptions, confounding factors, why two studies (e.g., Alladi 2013 vs. Zahodne 2014, or Morris 2015 vs. Barnes 2023 RCT) don’t actually contradict, and interpreting confidence intervals & population pyramids.',
    linkedFileIds: ['lec-6', 'lec-7', 'wk-12', 'wk-13'],
  },
];

export const MASTER_CASE_STUDIES: MasterCaseStudy[] = [
  {
    id: 'cs-clever-hans',
    title: 'Clever Hans ("Berlin’s Wonderful Horse")',
    fileId: 'lec-2',
    fileCode: 'LEC 02',
    category: 'Bias & Blinding',
    hook: '1900–1907: Wilhelm von Osten claimed his horse Hans could calculate and read colors; Oscar Pfungst tested him with blinkers, distance, and ignorant questioners.',
    coreTakeaway:
      'Hans failed whenever he couldn’t see the questioner or when the questioner didn’t know the answer—proving involuntary human body-language cues ("Clever Hans Effect") and why clinical trials require double-blinding.',
  },
  {
    id: 'cs-wtc-logger',
    title: 'WTC Viral Tourist Photo & Police vs. Logger Risk',
    fileId: 'lec-2',
    fileCode: 'LEC 02',
    category: 'Bias & Blinding',
    hook: 'Viral 9/11 rooftop photo hoax + judging whether police work or logging is deadlier.',
    coreTakeaway:
      'Pure rationalism ("would he hear the plane?") isn’t enough—empirical checks (time of day, plane model, direction) falsify the hoax. People guess police over logger due to Availability Heuristic (media vividness).',
  },
  {
    id: 'cs-helene-hadsell',
    title: 'The Texas Woman — Helene Hadsell ("Contest Queen")',
    fileId: 'lec-4',
    fileCode: 'LEC 04',
    category: 'Pseudoscience & Logic',
    hook: 'Won 5,000+ contests and credited manifestation / the "Law of Attraction".',
    coreTakeaway:
      'Classic pseudoscience: relies on anecdotal induction/abduction ("this explains my wins"), ignores selection/survivorship bias and high entry volume, and makes no falsifiable deductive predictions.',
  },
  {
    id: 'cs-bill-monica',
    title: 'Bill & Monica in the Mansion (Goldfish Riddle)',
    fileId: 'lec-6',
    fileCode: 'LEC 06',
    category: 'Pseudoscience & Logic',
    hook: 'Bodies of Bill and Monica on the floor surrounded by water and broken glass after a storm.',
    coreTakeaway:
      'Exposes hidden assumptions: our brains automatically add the unverified assumption that Bill and Monica are humans rather than goldfish in a shattered bowl.',
  },
  {
    id: 'cs-adhd-food-coloring',
    title: 'Artificial Food Coloring & ADHD (10 Children Lunch Study)',
    fileId: 'wk-8',
    fileCode: 'WK 08',
    category: 'Research Validity',
    hook: '10 children randomized to fruits/veggies vs. colored candies/cookies; attention span pre/post tested; authors claimed food coloring provokes ADHD in people.',
    coreTakeaway:
      'Fails all 4 validities: Statistical (n=10 tiny sample, no stats test reported), Internal (sugar confounder between meals, no blinding, unknown baseline equivalence), Construct (measured attention span only, not full ADHD; tested kids but claimed "people"), External (10 kids, artificial 1-lunch lab setting).',
  },
  {
    id: 'cs-tuskegee',
    title: 'Tuskegee Study of Untreated Syphilis (1932–1972)',
    fileId: 'wk-9',
    fileCode: 'WK 09',
    category: 'Bioethics',
    hook: 'Macon County, Alabama: 600 Black men (399 with syphilis, 201 without) observed for 40 years under the guise of treating "bad blood".',
    coreTakeaway:
      'Naturalistic observation gone gravely unethical: no informed consent, deception ("bad blood"), and active withholding of penicillin even after it became standard cure in 1943.',
  },
  {
    id: 'cs-nuremberg',
    title: 'Nazi Medical Experiments & The Nuremberg Code (1947)',
    fileId: 'wk-9',
    fileCode: 'WK 09',
    category: 'Bioethics',
    hook: '1942–1945 concentration camp experiments (freezing water, unanesthetized bone/nerve grafts, sulfonamide wound infections) prosecuted in the Doctors’ Trial.',
    coreTakeaway:
      'Led directly to the 10-point Nuremberg Code (1947): voluntary informed consent is absolutely essential (#1), minimize suffering, risk ≤ humanitarian importance, subject right to withdraw (#9), scientist duty to stop (#10).',
  },
  {
    id: 'cs-monster-study',
    title: 'The "Monster Study" (1939 Iowa Orphanage Stuttering)',
    fileId: 'lec-10',
    fileCode: 'LEC 10',
    category: 'Bioethics',
    hook: 'Wendell Johnson & Mary Tudor split 22 orphans into praised "normal" vs. harshly criticized "stutterer" groups—including fluent 5-year-olds.',
    coreTakeaway:
      'Experimental manipulation caused lasting psychological and speech harm (settled for >$1M in early 2000s). Demonstrates why researchers must use observational/correlational designs when manipulating an independent variable is unethical.',
  },
  {
    id: 'cs-omar-sleep',
    title: 'Omar’s Daytime Sleepiness (AUC Freshman Clinical Case)',
    fileId: 'lec-10',
    fileCode: 'LEC 10',
    category: 'Research Validity',
    hook: '18-year-old freshman keeps falling asleep in class despite claiming 8 hours of sleep.',
    coreTakeaway:
      'Illustrates the Case Study method: combines interview, classroom observation, sleep diary, medical check-up (anemia/thyroid), and Epworth Sleepiness Scale for deep qualitative/clinical insight—without proving population-wide causation.',
  },
  {
    id: 'cs-nielsen-hemispheres',
    title: 'Nielsen et al. (2013) — Left-Brain vs. Right-Brain fMRI Test',
    fileId: 'wk-13',
    fileCode: 'WK 13',
    category: 'Document Study',
    hook: 'Cross-sectional resting-state fMRI of 1,011 individuals (ages 7–29) testing global hemisphere dominance.',
    coreTakeaway:
      'Deductive testing of a popular myth: while specific tasks are lateralized (left = language, right = spatial attention), individuals do NOT show global left- or right-hemisphere dominance. No RCT needed because no intervention was tested.',
  },
  {
    id: 'cs-bilingualism-dementia',
    title: 'Alladi et al. (2013) vs. Zahodne et al. (2014) — Bilingualism & Dementia',
    fileId: 'wk-13',
    fileCode: 'WK 13',
    category: 'Document Study',
    hook: 'Alladi (648 dementia clinic records in India: 4.5-yr later symptom onset) vs. Zahodne (1,067 initially healthy immigrants followed 23 yrs: no lower dementia incidence).',
    coreTakeaway:
      'They answer different questions, not contradictory ones! Bilingualism builds Cognitive Reserve that delays noticeable symptoms (Alladi & 2020 meta-analysis), without preventing underlying Alzheimer’s pathology or lowering dementia incidence (Zahodne).',
  },
  {
    id: 'cs-mind-diet',
    title: 'MIND Diet: Morris et al. (2015) Cohort vs. Barnes et al. (2023) RCT',
    fileId: 'wk-13',
    fileCode: 'WK 13',
    category: 'Document Study',
    hook: '2015 observational cohort showed 53% lower Alzheimer’s risk; 2023 3-year RCT (n=604) found +0.205 vs. +0.170 cognitive score (diff = +0.035, p = 0.23, 95% CI [−0.022, +0.092]).',
    coreTakeaway:
      'Observational diet studies suffer lifestyle confounding; in the RCT, both groups improved (counseling, calorie cut, practice effect) and p = 0.23 / CI crossing zero means no statistically significant extra benefit over 3 years—without proving diet "never matters".',
  },
  {
    id: 'cs-owen-brain-training',
    title: 'Owen et al. (2010) — Brain-Training Games (11,430 Participants)',
    fileId: 'wk-13',
    fileCode: 'WK 13',
    category: 'Document Study',
    hook: '6-week online RCT comparing reasoning games, memory/attention games, and general internet trivia.',
    coreTakeaway:
      'Players got better at the practiced games (task-specific improvement), with no evidence of Far Transfer to general intelligence or broader cognitive abilities.',
  },
];
