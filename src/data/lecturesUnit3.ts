import type { CourseFile } from '../types/study';

export const LECTURES_UNIT_3: CourseFile[] = [
  {
    id: 'wk-10-ct',
    order: 9,
    code: 'WK 10A',
    shortTitle: 'Measures of Central Tendency & Dispersion',
    driveFileName: 'Week 10_Central Tendency_Fall 2026.pdf',
    slideCount: 46,
    unit: 'quantitative',
    unitLabel: 'Act III · Stats & Visual Data',
    accentColor: 'amber',
    tldr:
      'Separates Descriptive Statistics (summarizing sample data via Central Tendency & Dispersion) from Inferential Statistics (generalizing to populations), classifies Quantitative vs. Qualitative variables, and shows why Median beats Mean whenever outliers skew a distribution.',
    bigTakeaways: [
      'Symmetric / Normal distribution: Mean = Median = Mode (use Mean because it incorporates every value).',
      'Skewed distribution: Extreme outliers pull the Mean toward the long tail! In Right / Positive skew (e.g., household income, social media followers), Mean > Median > Mode → ALWAYS use the Median to describe a typical value.',
      'Dispersion matters: Two classes can share the exact same Mean (70) while Class A (68–72) has low SD/range and Class B (40–100) has high SD/range.',
      'Match average to variable type: Nominal (colors/majors) → Mode ONLY; Ordinal (ranked education/Likert) → Mode & Median; Quantitative (Discrete/Continuous) → Mean, Median & Mode.',
    ],
    concepts: [
      {
        term: 'Descriptive vs. Inferential Statistics',
        tag: 'Core Split',
        definition: 'Descriptive: summarizes the immediate dataset (Mean, Median, Mode, SD, graphs). Inferential: uses sample data to estimate population parameters (95% CI) or test hypotheses about chance vs. real effects.',
      },
      {
        term: 'Quantitative vs. Qualitative Variables',
        tag: 'Variable Types',
        definition: 'Quantitative (Numerical): Continuous (any value in range: height, time, income) vs. Discrete (whole counts: number of children/students). Qualitative (Categorical): Nominal (unordered: occupation, blood type) vs. Ordinal (ordered ranks: education level).',
      },
      {
        term: 'Mean, Median & Mode',
        tag: 'Central Tendency',
        definition: 'Mean = sum ÷ count (sensitive to outliers). Median = middle value after sorting (if n is odd, position (n+1)/2; if n is even, average the two middle values—resistant to outliers). Mode = most frequent value (highest bar; can be no mode, bimodal, or multimodal).',
      },
      {
        term: 'Range, Standard Deviation (SD) & IQR',
        tag: 'Dispersion',
        definition: 'Range = Max − Min. SD = typical distance of individual observations around the mean. Interquartile Range (IQR) = spread of the middle 50% of values.',
      },
      {
        term: 'Positive (Right) vs. Negative (Left) Skew',
        tag: 'Distributions',
        definition: 'Direction of the LONG TAIL names the skew! Right/Positive skew = tail stretches right toward high outliers (income, NBA points/game, ER wait times) → Mean > Median > Mode. Left/Negative skew = tail stretches left toward low outliers (age at natural death) → Mean < Median < Mode.',
      },
      {
        term: 'SD vs. 95% Confidence Interval (AUC Sleep Slide)',
        tag: 'Sample → Population',
        definition: 'For 100 AUC students with Mean sleep = 6.5h, SD = 1.2h, 95% CI = 6.3–6.7h: SD (1.2h) describes how much individual students vary around 6.5h; 95% CI (6.3–6.7h) describes how precisely we estimated the true population mean of ALL AUC students.',
      },
    ],
    comparisons: [
      {
        title: 'Which Measure of Central Tendency Can You Use?',
        headers: ['Variable Type', 'Mode', 'Median', 'Mean', 'Best Choice'],
        rows: [
          ['Qualitative — Nominal (brand, blood type)', 'Yes', 'No', 'No', 'Mode ONLY'],
          ['Qualitative — Ordinal (Freshman→Senior)', 'Yes', 'Yes', 'No', 'Median or Mode'],
          ['Quantitative — Symmetric / Normal', 'Yes', 'Yes', 'Yes', 'Mean (uses all values; Mean = Median = Mode)'],
          ['Quantitative — Skewed / With Outliers', 'Yes', 'Yes', 'Distorted!', 'Median (resists extreme tail outliers)'],
        ],
      },
    ],
    caseStudies: [
      {
        name: 'Khaled’s 10-Word Length Recalculation Drill',
        yearOrContext: 'Slide 37 Interactive Math Check',
        whatHappened:
          'First 10 words: 3, 4, 5, 6, 2, 4, 3, 7, 3, 6 (Sorted: 2, 3, 3, 3, 4, 4, 5, 6, 6, 7 → Mean = 4.3, Median = 4, Mode = 3). Then an 11th word of length 4 is added.',
        scientificLesson:
          'Adding 4 (which is below 4.3): Mean DECREASES (47/11 ≈ 4.27), Median STAYS 4 (6th sorted item is still 4), and Mode CHANGES to BIMODAL (both 3 and 4 now appear three times!).',
      },
    ],
    examTraps: [
      'Trap: Naming skew by where the "hump/peak" sits → WRONG! Skew is always named after the LONG TAIL (hump on left + long tail on right = Positively / Right skewed).',
      'Trap: Forgetting to sort the numbers first when calculating the Median!',
    ],
    diagram: {
      kind: 'skewness-curves',
      caption: 'How Normal, Positively Skewed (Right Tail), and Negatively Skewed (Left Tail) distributions shift the Mean, Median, and Mode',
    },
  },
  {
    id: 'wk-10-eb',
    order: 10,
    code: 'WK 11',
    shortTitle: 'Error Bars, Hypothesis Testing & p-Values',
    driveFileName: 'Week 10_Error bars and p values_FALL 26.pdf',
    slideCount: 27,
    unit: 'quantitative',
    unitLabel: 'Act III · Stats & Visual Data',
    accentColor: 'amber',
    tldr:
      'Teaches you to ask three separate questions whenever comparing two groups—(1) Is there a difference? (2) How large/meaningful is it? (3) Could it be random chance?—using p-values (probability of results ≥ extreme assuming H₀ is true) and visual Error Bars (variability and overlap).',
    bigTakeaways: [
      'Exact definition of p-value: Assuming the Null Hypothesis (H₀: no real effect) is TRUE, the p-value is the probability of observing results at least as extreme as yours by random variation alone.',
      'If p < 0.05 (e.g., p = 0.03), the result is "statistically significant" and we reject H₀—meaning if we ran 1,000 studies where H₀ were truly zero effect, only ~30 (3%) would look this extreme by luck.',
      '4 Things p < 0.05 NEVER Means: ≠ big effect, ≠ practical/clinical importance (+1 exam point can have p = 0.01!), ≠ H₀ is 100% impossible, and p > 0.05 ≠ proof of zero difference.',
      'Error bars show spread/uncertainty visually: Small error bars = tight, consistent data around the mean; Large error bars = noisy, spread-out data. Heavy overlap between SD error bars suggests the group difference is likely NOT statistically significant.',
    ],
    concepts: [
      {
        term: 'The 3 Group-Comparison Questions',
        tag: 'Critical Framework',
        definition: '(1) What difference was observed? (2) Effect Size: Is a +1 pt vs. +15 pt gain practically meaningful? (3) Statistical Significance: Is it unlikely under random chance if H₀ holds?',
      },
      {
        term: 'p-Value (0 to 1, Never Exactly 0)',
        tag: 'Inferential Stats',
        definition: 'Measures strength of evidence against H₀. Smaller p-value = stronger evidence against H₀. Conventional thresholds: α = 0.05 (5%) or 0.01 (1%). Never reaches 0 because a tiny chance of random variation always exists.',
      },
      {
        term: 'Statistical Significance ≠ Causation',
        tag: 'Exam Classic',
        definition: 'Finding that daily sugary-drink consumers have higher obesity with p = 0.03 means the association is unlikely due to random sampling chance—it still does NOT prove causation if the study was observational (confounders!).',
      },
      {
        term: 'Error Bars (SD, SE, or CI)',
        tag: 'Visual Uncertainty',
        definition: 'Graphical whiskers extending from a bar/point showing variability or measurement uncertainty. Small bars = trustworthy, consistent average; wide bars = noisy, less representative average.',
      },
    ],
    comparisons: [
      {
        title: 'Effect Size vs. Statistical Significance (Study A vs. Study B)',
        headers: ['Metric', 'Study A (+1 Mark, p = 0.01)', 'Study B (+12 Marks, p = 0.08)'],
        rows: [
          ['Statistical Evidence', 'Stronger (p = 0.01 < 0.05 → statistically significant)', 'Weaker (p = 0.08 > 0.05 → not statistically significant, could be noise)'],
          ['Observed Improvement', 'Tiny (+1 mark — probably not worth changing study habits!)', 'Large (+12 marks — potentially meaningful, needs larger replication)'],
          ['Verdict', 'Statistically significant ≠ practically important!', 'Large observed difference ≠ automatically statistically significant!'],
        ],
      },
    ],
    caseStudies: [
      {
        name: '1,000 Imaginary Studies Simulation (p = 0.05)',
        yearOrContext: 'Slide 16 Intuition Builder',
        whatHappened:
          'Suppose a study method truly has ZERO effect (H₀ is true), and 1,000 labs repeat the experiment.',
        scientificLesson:
          'About 50 studies (5%) will still get a difference at least as extreme as the threshold purely by random sampling variation, while ~950 (95%) will see smaller differences.',
      },
    ],
    examTraps: [
      'Trap: "p = 0.03 means there is a 3% chance the null hypothesis is true (or a 97% chance the new drug works)." → DEAD WRONG! Always look for the option starting with "Assuming the null hypothesis is true (or if there were no real effect), results this extreme would occur 3% of the time."',
      'Trap: Trusting two studies equally just because both report Mean = 80 → The study with smaller error bars (smaller SD) is much more consistent and trustworthy.',
    ],
    diagram: {
      kind: 'error-bars-overlap',
      caption: 'Reading Error Bars: Tight vs. Noisy Spread and Overlapping vs. Separated Group Bars',
    },
  },
  {
    id: 'wk-12',
    order: 11,
    code: 'WK 12',
    shortTitle: 'Visual Data Representation, Pyramids & Data Cleaning',
    driveFileName: 'Week 12_Visual data representation_Fall 2026.pdf',
    slideCount: 73,
    unit: 'quantitative',
    unitLabel: 'Act III · Stats & Visual Data',
    accentColor: 'amber',
    tldr:
      'Covers the 68–95–99.7 Empirical Rule, matching data types to the right chart (especially Bar Charts vs. Histograms, Line Graphs, Pie Charts, Scatter Plots), reading Population Pyramids (Expansive, Constrictive, Stationary), spotting Misleading Graphs & Spurious Correlations, and the 4 steps of Data Cleaning.',
    bigTakeaways: [
      'Empirical Rule (Normal Distribution): ~68% of data fall within ±1 SD of the mean, ~95% within ±2 SD, and ~99.7% within ±3 SD.',
      'Bar Chart vs. Histogram: Bar charts compare discrete categories with GAPS between bars (reorderable). Histograms show the distribution of continuous numerical intervals in strict order with TOUCHING bars.',
      'Misleading Graph Red Flags: Truncated vertical y-axis (not starting at 0 exaggerates tiny differences, e.g., CNN Schiavo poll or team wins), using a Line Graph across unrelated categories instead of time, and Spurious Correlations (two unrelated variables both trending up over time).',
      '3 Population Pyramid Shapes: Expansive = sharp triangle (high fertility + high mortality, e.g., Cameroon); Constrictive = narrow base, wider middle (low/dropping fertility + low mortality, e.g., Japan); Stationary = rectangular pillar (stable low fertility + low mortality).',
    ],
    concepts: [
      {
        term: 'Empirical Rule (68 – 95 – 99.7%)',
        tag: 'Normal Curve',
        definition: 'Example from slide: SAT Mean = 1150, SD = 150 → 68% score 1000–1300 (±1 SD); 95% score 850–1450 (±2 SD); 99.7% score 700–1600 (±3 SD). Smaller SD = taller, narrower, more consistent curve.',
      },
      {
        term: 'Choosing the Right Chart',
        tag: 'Visualization',
        definition: 'Bar chart: independent categories. Pie chart: parts of a 100% whole (best for ≤5 slices). Line graph: continuous trends over time. Scatter plot / Cartesian graph: relationship/correlation between 2 numerical variables (e.g., 50 AUC trees’ trunk diameter vs. height).',
      },
      {
        term: '5 AUC Students Spending Outlier (LE 20,000 vs. LE 6,000)',
        tag: 'Slide Warmup',
        definition: 'Students spend 4k, 5k, 6k, 7k, and 78k EGP → Mean = 20,000 EGP (distorted by one big spender), whereas Median = 6,000 EGP accurately describes a typical student.',
      },
      {
        term: 'Population Pyramids (Age × Sex)',
        tag: 'Demographics',
        definition: 'Males on left, females on right; youngest cohorts at bottom, oldest at top. Shapes reflect fertility, mortality, and migration—crucial for planning healthcare, schools, and labor.',
      },
      {
        term: 'Data Cleaning (4 Steps — "Garbage In, Garbage Out")',
        tag: 'Data Prep',
        definition: 'Data scientists spend 60–80% of time cleaning! Step 1: Understand structure/codebook. Step 2: Handle missing data (blank cells, coded -999/NULL, impossible values like Age = 999). Step 3: Remove duplicate rows. Step 4: Check outliers — KEEP legitimate outliers (CEO salary) vs. FIX/REMOVE data-entry errors (human height = 250 cm).',
      },
    ],
    comparisons: [
      {
        title: 'Bar Chart vs. Histogram (Tested Directly on Stats Quiz & Exam!)',
        headers: ['Feature', 'Bar Chart', 'Histogram'],
        rows: [
          ['Data Type', 'Categorical (nominal/ordinal) or distinct counts', 'Continuous numerical data grouped into consecutive intervals'],
          ['Horizontal X-Axis', 'Separate category labels', 'Ordered numerical interval scale (e.g., 1–3, 4–6, 7–9, 10–12)'],
          ['Bar Spacing', 'GAPS (separated bars)', 'TOUCHING bars (no gaps between consecutive ranges)'],
          ['Can You Reorder Bars?', 'Yes (for nominal categories)', 'NO — intervals must stay in strict numerical sequence'],
          ['Main Goal', 'Compare quantities across groups', 'Reveal the shape/skew of a distribution'],
        ],
      },
      {
        title: 'The 3 Population Pyramid Shapes',
        headers: ['Pyramid Type', 'Visual Shape', 'Fertility & Mortality', 'Slide Country / Meaning'],
        rows: [
          ['Expansive', 'Classic sharp triangle (very wide base, narrow top)', 'High fertility + High mortality (lower life expectancy)', 'Cameroon — young, rapidly growing population'],
          ['Constrictive', 'Narrow base, wider middle & upper cohorts', 'Dropping/low fertility + Low mortality (long life)', 'Japan — aging population, shrinking youth cohort'],
          ['Stationary', 'Square / rectangular "pillar" (similar width up to old age)', 'Low & stable fertility + Low & stable mortality', 'Stable population size with balanced cohorts'],
        ],
      },
    ],
    caseStudies: [
      {
        name: 'Graph Arithmetic Drills (Aldeburgh Beach Swimmers & 2007 Two-Trial Exam)',
        yearOrContext: 'Slides 32–43 Multi-Step Chart Reading',
        whatHappened:
          'Swimmers stacked/grouped totals (2004 highest at 40+80+60 = 180; 2006 males = 60 men + half of 30 kids = 75 vs. 2005 = 50 + 20 = 70 → +5 males). Exam pass rate: 40% passed in 2007; 1/4 of passers (10%) passed Trial 1 → remaining 30% of ALL test-takers passed on Trial 2.',
        scientificLesson:
          'Read axis units (% of total vs. subgroup fraction) carefully before subtracting or multiplying!',
      },
    ],
    examTraps: [
      'Trap: Automatically deleting every outlier during data cleaning → NEVER delete legitimate real-world outliers (like a billionaire/CEO salary); only remove/fix impossible data-entry errors (like Age = 999 or Height = 250 cm)!',
      'Trap: Judging bar height ratios without checking if the y-axis starts at 0 → A truncated y-axis starting at 50 makes 62 look triple 53!',
    ],
    diagram: {
      kind: 'population-pyramids',
      caption: 'Expansive (Cameroon), Constrictive (Japan), and Stationary Population Pyramids from Week 12',
    },
  },
  {
    id: 'wk-13',
    order: 12,
    code: 'WK 13',
    shortTitle: 'Brain Health Capstone: Applying Scientific Thinking',
    driveFileName: 'Week 13.pdf',
    slideCount: 66,
    unit: 'capstone',
    unitLabel: 'Week 13 · Full-Course Synthesis',
    accentColor: 'vermilion',
    tldr:
      'Puts every skill in SCI 1020 to work evaluating real brain-health claims and scientific papers: operational definitions of cognition, cross-sectional generational confounders, neuroplasticity/pruning/myelination vs. the "brain stops at 25" & "10% brain" & "left/right brain" myths, Bilingualism & Cognitive Reserve, MIND Diet Cohort vs. RCT, and Brain-Training transfer.',
    bigTakeaways: [
      'Operational Definitions turn abstract constructs ("memory", "attention") into concrete measurements (e.g., words recalled after 20 min)—and improving one test does NOT prove "overall cognitive function" improved!',
      'How science gets distorted into pop myths: "Some structural changes continue into young adulthood" → simplified to "matures ~25" → distorted into false myth "Brain stops developing at 25" (ignoring neuroplasticity, regional differences, and individual variation).',
      'Two studies with different answers don’t necessarily contradict if they ask different questions: Alladi et al. (2013) found bilinguals show dementia symptoms 4.5 yrs later (Cognitive Reserve delaying symptom onset), while Zahodne et al. (2014) found bilingualism doesn’t reduce whether dementia develops in the first place.',
      'Confidence Intervals + p-values in RCTs: In Barnes et al. (2023) MIND Diet RCT, difference = +0.035, p = 0.23, 95% CI [−0.022, +0.092]. Because the CI crosses 0 (includes negative, zero, and positive values) and p > 0.05, the RCT did not show a statistically significant extra benefit over 3 years—yet that still does NOT prove "nutrition never affects the brain".',
    ],
    concepts: [
      {
        term: 'Cognition & Operational Definitions',
        tag: 'Construct Validity',
        definition: 'Cognition is NOT one skill—it spans memory, working memory (reverse digit span), attention, processing speed (digit-symbol coding), language (vocabulary), and executive function. Operational definitions specify exactly how a study measures one ability.',
      },
      {
        term: 'Neuroplasticity, Synaptic Pruning & Myelination',
        tag: 'Brain Development',
        definition: 'Neuroplasticity = lifelong brain adaptation to learning/experience. Synaptic pruning = eliminating unused neural connections to boost efficiency (gray matter thinning on MRI ≠ brain damage!). Myelination = fatty insulation speeding neural signals into adulthood.',
      },
      {
        term: 'Debunking the "10% of Our Brain" & "Left/Right-Brained" Myths',
        tag: 'Myth-Busting',
        definition: '10% Myth refuted by: fMRI activity across tasks/rest, small strokes causing major deficits, and brain using ~20% of resting body energy. Left/Right Myth: Cerebral lateralization is real for tasks (left = language, right = spatial attention, linked via corpus callosum), NOT personality types (Nielsen et al., 2013, n=1,011 fMRI).',
      },
      {
        term: 'Normal Cognitive Aging vs. Dementia / Alzheimer’s',
        tag: 'Clinical Distinction',
        definition: 'Normal aging: slightly slower processing, occasional word-retrieval pause, independence maintained. Dementia: disease-driven decline interfering with daily independence (not inevitable!). Alzheimer’s hallmarks: extracellular Amyloid-beta plaques + intracellular Tau tangles starting years before symptoms.',
      },
      {
        term: 'Modifiable Risk Factors (2024 Lancet Commission) & Probability vs. Certainty',
        tag: 'Risk vs. Guarantee',
        definition: 'Addressing 14 modifiable factors (hypertension, smoking, hearing loss, inactivity, isolation, lower education, etc.) could potentially prevent/delay ~45% of dementia cases—reducing probability, NEVER guaranteeing 0% risk (due to nonmodifiable age/genetics).',
      },
      {
        term: 'Cognitive Reserve',
        tag: 'Mechanism',
        definition: 'Brain’s functional adaptability (built via education, complex work, social/mental engagement, bilingualism) allowing Person B to show fewer clinical symptoms than Person A despite identical physical brain pathology. Delays symptoms ≠ prevents underlying disease!',
      },
      {
        term: 'Task-Specific Improvement vs. Near Transfer vs. Far Transfer',
        tag: 'Brain Training',
        definition: 'Task-specific: getting better at the exact game practiced. Near transfer: better at very similar memory tasks. Far transfer: higher general intelligence, academic grades, or real-life reasoning (NOT supported in Owen et al., 2010 RCT of 11,430 users).',
      },
      {
        term: 'Scientific Jargon Ads ("NeuroBoost") & Online Review Bias',
        tag: 'Skepticism',
        definition: 'Buzzwords ("enhances neural communication", "trusted by thousands") lack operational definitions, control groups, and independent RCTs. Voluntary online reviews ("85% of 100 reviewers loved it" out of 1,000 downloads) suffer severe selection bias, placebo/subjective measurement, and zero control group.',
      },
    ],
    comparisons: [
      {
        title: 'Bilingualism Studies: Why Alladi (2013) & Zahodne (2014) Don’t Contradict',
        headers: ['Study', 'Participants & Design', 'Outcome Measured', 'Finding & Scope'],
        rows: [
          ['Alladi et al. (2013) · India', '648 patients ALREADY diagnosed with dementia (clinical records)', 'Age when symptoms first became noticeable', 'Bilinguals showed symptoms ~4.5 yrs later (association, NOT proof of prevention)'],
          ['Zahodne et al. (2014) · USA', '1,067 older adults initially FREE of dementia followed up to 23 yrs (Cohort)', 'Rate of cognitive decline & new dementia incidence', 'No lower likelihood of developing dementia after controlling confounders'],
          ['2020 Meta-Analysis', 'Pooled systematic evidence across studies', 'Onset age vs. incidence risk', 'Confirms later symptom onset/diagnosis (Cognitive Reserve), but NO lower risk of developing dementia'],
        ],
      },
      {
        title: 'MIND Diet: Observational Cohort (2015) vs. 3-Year RCT (2023)',
        headers: ['Feature', 'Morris et al. (2015) Observational Cohort', 'Barnes et al. (2023) Randomized Controlled Trial'],
        rows: [
          ['Sample & Method', '923 older adults; food questionnaires; ~4.5 yr follow-up', '604 older adults randomized to MIND diet (301) vs. calorie-cut control diet (303) for 3 yrs'],
          ['Key Result', 'High adherence associated with 53% lower Alzheimer’s risk', 'MIND +0.205 vs. Control +0.170 (diff = +0.035, p = 0.23, 95% CI: −0.022 to +0.092)'],
          ['Critical Nuance', 'Confounded by exercise, education, non-smoking habits', 'Both groups improved (counseling, weight loss, test practice effect); no statistically significant extra gain in 3 yrs'],
        ],
      },
    ],
    caseStudies: [
      {
        name: 'Hartshorne & Germine (2015) — When Does Cognition Peak?',
        yearOrContext: 'Lifespan Cognitive Trajectories',
        whatHappened:
          'Processing speed peaks early in adulthood, whereas vocabulary and accumulated knowledge remain strong or rise into the 50s–60s.',
        scientificLesson:
          'No single age where "the brain peaks"! Also, comparing 20-year-olds vs. 60-year-olds in a cross-sectional table risks generational/cohort confounding (education, reading habits, tech) rather than pure aging within one person.',
      },
    ],
    examTraps: [
      'Trap: Concluding from Alladi et al. (2013) that "Bilingual people are less likely to develop dementia." → WRONG! Every single patient in Alladi’s clinic sample ALREADY had dementia—so the study cannot compare risk of developing it!',
      'Trap: Concluding from Barnes et al. (2023) (p = 0.23) that "The RCT proved the MIND diet has zero effect on brain health." → Overclaim! Failure to reject H₀ over 3 years in 65+ adults with an active calorie-reduced control group does not prove zero effect across longer timeframes or populations.',
    ],
  },
  {
    id: 'stats-quiz',
    order: 13,
    code: 'REVIEW',
    shortTitle: 'Final Exam Blueprint & Verified Statistics Quiz Key',
    driveFileName: 'Statistics Quiz Questions and Answers',
    slideCount: 3,
    unit: 'quantitative',
    unitLabel: 'Act III · Official Exam Review',
    accentColor: 'vermilion',
    tldr:
      'Your second core pillar file: summarizes Professor Youssef Abdel Aziz’s December 15 Final Exam Blueprint (the 4 exam areas) and provides the verified 5-question Canvas Statistics Quiz answer key—complete with the professor’s written feedback correcting Canvas’s default Option-A auto-grade bug!',
    bigTakeaways: [
      'Official 4 Final Exam Topics (Prof. Youssef Abdel Aziz, 15 Dec): (1) Research validity & research methods, (2) Case studies seen in class, (3) Central tendency statistics, and (4) Document study.',
      'Important Canvas Alert: Canvas mistakenly auto-marked Option A on Q1, Q3, and Q4—Prof. Youssef’s written feedback explicitly confirms Q1 = Option C, Q3 = Option B (Median), and Q4 = Option B!',
      'p < 0.05 (Q1) and p = 0.02 (Q4) both test two halves of the rule: (a) observed data would occur <5% (or 2%) of the time assuming H₀ is true, AND (b) practical/clinical importance (effect size) MUST still be evaluated separately.',
      'Histogram Construction Rules (Q5 — 30 Seeds Germination): Continuous variable intervals (1–3, 4–6, 7–9, 10–12 days) in strict order on horizontal x-axis, Frequency (4, 11, 9, 6 seeds) on vertical y-axis, and TOUCHING bars with zero gaps.',
    ],
    concepts: [
      {
        term: 'Verified Q1: Meaning of p < 0.05',
        tag: 'Canvas Key · Option C',
        definition: '"The observed data would occur less than 5% of the time if the null hypothesis were true, providing evidence of statistical significance." (NOT "<5% chance the hypothesis is true" and NOT "major practical importance").',
      },
      {
        term: 'Verified Q2: Mean, Median & Mode Definitions',
        tag: 'Canvas Key · Option A',
        definition: 'Mean = arithmetic average (sum ÷ count); Median = middle value when ordered; Mode = most frequently occurring value.',
      },
      {
        term: 'Verified Q3: Skewed Town Household Incomes',
        tag: 'Canvas Key · Option B (Median)',
        definition: 'Most families earn $45k–$75k while a few tech executives earn millions → Use MEDIAN because multimillion-dollar outliers pull the mean artificially upward.',
      },
      {
        term: 'Verified Q4: Chemistry Catalyst p = 0.02',
        tag: 'Canvas Key · Option B',
        definition: '"The result is unlikely to be due to chance alone at the 0.05 level (0.02 < 0.05), though practical importance still requires separate evaluation."',
      },
      {
        term: 'Verified Q5: Seed Germination Histogram (n = 30)',
        tag: 'Canvas Key · Option A',
        definition: 'x-axis = Germination Time (Days) ordered 1–3, 4–6, 7–9, 10–12; y-axis = Number of Seeds (4, 11, 9, 6); bars MUST TOUCH. Gaps = bar chart error (Option B); scrambled intervals = Option C error; swapped axes = Option D error.',
      },
    ],
    comparisons: [
      {
        title: 'Canvas Auto-Grader Trap vs. Professor Youssef’s Verified Key',
        headers: ['Quiz Question', 'Canvas Default Bug', 'Verified Correct Answer (Use This on the Final!)'],
        rows: [
          ['Q1: What does p < 0.05 indicate?', 'Auto-marked A ("<5% chance hypothesis is true")', 'Option C: Data would occur <5% of the time if H₀ were true'],
          ['Q2: Mean, Median, Mode definitions', 'Option A', 'Option A: Arithmetic average; middle sorted value; most frequent'],
          ['Q3: Typical income with billionaire outliers', 'Auto-marked A ("Mean")', 'Option B: Median (resistant to extreme high-income outliers)'],
          ['Q4: Catalyst test with p = 0.02', 'Auto-marked A ("large practically important rate")', 'Option B: Unlikely due to chance at 0.05 level; practical importance separate'],
          ['Q5: 30-Seed Germination Histogram', 'Option A', 'Option A: Ordered x-axis intervals, frequency y-axis, touching bars'],
        ],
      },
    ],
    caseStudies: [],
    examTraps: [
      'Trap: Memorizing a screenshot of Canvas’s raw "Option A" checkmark on Q1, Q3, or Q4 without reading Prof. Youssef’s feedback text! Follow the verified professor feedback above.',
      'Trap: Drawing gaps between bars on a histogram of continuous intervals (1–3, 4–6, 7–9, 10–12) → Gaps turn it into a categorical bar chart and cost points!',
    ],
    diagram: {
      kind: 'seed-histogram-options',
      caption: 'Visualizing Question 5: Correct Touching-Bar Seed Germination Histogram (Option A) vs. Common Graph Errors',
    },
  },
];
