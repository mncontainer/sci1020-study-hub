import type { QuizQuestion } from '../types/study';

export const QUIZZES_UNIT_3: QuizQuestion[] = [
  // WK 10A — Central Tendency (6 Qs)
  {
    id: 'q-wk10ct-1',
    fileId: 'wk-10-ct',
    unit: 'quantitative',
    pillar: 'central-tendency-stats',
    diagram: 'skewness-curves',
    prompt:
      'In a positively (right) skewed distribution—such as annual income or social media follower counts—how do the Mean, Median, and Mode line up?',
    options: [
      'Mean = Median = Mode',
      'Mean > Median > Mode (the long right tail pulls the Mean highest)',
      'Mode > Median > Mean',
      'Median > Mean > Mode',
    ],
    correctIndex: 1,
    explanation:
      'Slides 19 & 24: Positive/right skew has a long tail extending to the right (high outliers), pulling the Mean above the Median, which sits above the peak (Mode): Mean > Median > Mode.',
  },
  {
    id: 'q-wk10ct-2',
    fileId: 'wk-10-ct',
    unit: 'quantitative',
    pillar: 'central-tendency-stats',
    prompt:
      'Khaled records the letter counts of 10 words: 3, 4, 5, 6, 2, 4, 3, 7, 3, 6 (Mean = 4.3, Median = 4, Mode = 3). If an 11th word with 4 letters is added, what happens to the Median, Mean, and Mode?',
    options: [
      'Median increases, Mean increases, Mode stays 3.',
      'Median stays 4, Mean decreases (to ~4.27), and Mode changes to bimodal (both 3 and 4 appear three times).',
      'All three remain completely unchanged.',
      'Median drops to 3, Mean stays 4.3, and Mode disappears.',
    ],
    correctIndex: 1,
    explanation:
      'Slide 37 works through this exact exercise: sorted 11 values = 2, 3, 3, 3, 4, [4], 4, 5, 6, 6, 7 → 6th value (Median) is still 4; adding 4 (< 4.3) pulls Mean down to 47/11 ≈ 4.27; and both 3 and 4 occur 3 times (bimodal)!',
  },
  {
    id: 'q-wk10ct-3',
    fileId: 'wk-10-ct',
    unit: 'quantitative',
    pillar: 'central-tendency-stats',
    prompt:
      'A campus survey records students’ blood type (A, B, AB, O) and academic year (Freshman, Sophomore, Junior, Senior). Which central tendency measures are valid for each?',
    options: [
      'Mean for blood type; Standard deviation for academic year',
      'Mode ONLY for blood type (nominal); Mode and Median for academic year (ordinal)',
      'Median for blood type; Mean for academic year',
      'No measure of central tendency can ever be used on qualitative variables',
    ],
    correctIndex: 1,
    explanation:
      'Slides 38–39: Blood type is qualitative Nominal (no order → Mode only). Academic year is qualitative Ordinal (ordered ranks → Mode and Median, never Mean).',
  },
  {
    id: 'q-wk10ct-4',
    fileId: 'wk-10-ct',
    unit: 'quantitative',
    pillar: 'central-tendency-stats',
    prompt:
      'Class A has quiz scores {68, 69, 70, 71, 72} and Class B has quiz scores {40, 55, 70, 85, 100}. Which statement is true?',
    options: [
      'Class B has a much higher Mean than Class A.',
      'Both classes have the exact same Mean (70) and Median (70), but Class B has much higher dispersion (Range and Standard Deviation).',
      'Class A has higher dispersion than Class B.',
      'Class B has zero standard deviation.',
    ],
    correctIndex: 1,
    explanation:
      'Slide 9 uses this exact comparison to prove why central tendency alone isn’t enough: both have Mean = 70, yet Class A clusters tightly (low dispersion) while Class B spans 40–100 (high dispersion).',
  },
  {
    id: 'q-wk10ct-5',
    fileId: 'wk-10-ct',
    unit: 'quantitative',
    pillar: 'central-tendency-stats',
    prompt:
      'Researchers measure sleep in 100 AUC students: Mean = 6.5 hours, SD = 1.2 hours, 95% Confidence Interval = 6.3–6.7 hours. What does the 95% CI (6.3–6.7 h) represent compared to the SD (1.2 h)?',
    options: [
      '95% of individual AUC students sleep between 6.3 and 6.7 hours every night.',
      'SD (1.2 h) measures how much individual students vary around 6.5 h, whereas the 95% CI (6.3–6.7 h) estimates the precision of the true population average sleep of ALL AUC students.',
      'SD and 95% CI are two names for the range.',
      'It proves sleep causes higher GPA.',
    ],
    correctIndex: 1,
    explanation:
      'Slide 44 highlights this distinction: SD describes individual student-to-student spread around the sample mean; 95% CI estimates where the true population mean of all AUC students lies.',
  },
  {
    id: 'q-wk10ct-6',
    fileId: 'wk-10-ct',
    unit: 'quantitative',
    pillar: 'central-tendency-stats',
    prompt:
      'Find the Median of this unsorted 9-value dataset from Slide 29: {12, 43, 3, 8, 98, 50, 32, 29, 74}.',
    options: ['98', '32', '38.8', '50'],
    correctIndex: 1,
    explanation:
      'First sort ascending: {3, 8, 12, 29, 32, 43, 50, 74, 98}. With n = 9 (odd), position (9 + 1)/2 = 5th value = 32!',
  },

  // WK 11 — Error Bars & p-Values (6 Qs)
  {
    id: 'q-wk10eb-1',
    fileId: 'wk-10-eb',
    unit: 'quantitative',
    pillar: 'central-tendency-stats',
    prompt:
      'Researchers test whether a new study technique raises exam scores and obtain p = 0.03. What does p = 0.03 actually mean?',
    options: [
      'There is a 3% probability that the null hypothesis is true.',
      'There is a 97% probability that the study technique raises scores by a large, practically important amount.',
      'Assuming the study technique actually has NO effect (H₀ is true), there is a 3% probability of observing a difference at least this extreme due to random variation alone.',
      '3% of students in the class improved their grades.',
    ],
    correctIndex: 2,
    explanation:
      'Slides 11 & 17–18: p-values ALWAYS condition on H₀ being true ("under the assumption of no effect"). Because 3% < 5% (0.05), we call it statistically significant and reject H₀.',
  },
  {
    id: 'q-wk10eb-2',
    fileId: 'wk-10-eb',
    unit: 'quantitative',
    pillar: 'central-tendency-stats',
    prompt:
      'Study A tests Method X on 5,000 students and finds a +1 point gain (p = 0.01). Study B tests Method Y on 18 students and finds a +12 point gain (p = 0.08). Which interpretation is most accurate?',
    options: [
      'Study A proves Method X has huge practical importance because p = 0.01.',
      'Study A provides stronger statistical evidence against random chance (p < 0.05) despite a tiny +1 pt effect, while Study B shows a much larger observed gain (+12 pts) that is not statistically significant at α = 0.05.',
      'Study B is statistically significant because +12 is bigger than +1.',
      'Both studies proved causation beyond doubt.',
    ],
    correctIndex: 1,
    explanation:
      'Slide 6 & Week 12 Slide 4: Statistical significance (p-value) and effect size (practical importance) are completely separate questions—a tiny +1 mark gain can be statistically significant, while a large +12 mark gain in a noisy/small sample may fail p < 0.05.',
  },
  {
    id: 'q-wk10eb-3',
    fileId: 'wk-10-eb',
    unit: 'quantitative',
    pillar: 'central-tendency-stats',
    diagram: 'error-bars-overlap',
    prompt:
      'Two studies both report an average test score of 80. Study 1 has very short SD error bars; Study 2 has very tall, wide SD error bars. What should you conclude?',
    options: [
      'Study 2 is more trustworthy because wider bars cover more students.',
      'Study 1’s scores are clustered tightly and consistently around 80, making 80 a much more representative and trustworthy average than in noisy Study 2.',
      'Error bars only decorate bar charts and carry no statistical meaning.',
      'Study 1 must have a p-value above 0.50.',
    ],
    correctIndex: 1,
    explanation:
      'Slides 21–24: Short error bars indicate small spread (consistent data tightly clustered near the mean), whereas wide error bars show high noise/variability.',
  },
  {
    id: 'q-wk10eb-4',
    fileId: 'wk-10-eb',
    unit: 'quantitative',
    pillar: 'central-tendency-stats',
    prompt:
      'When comparing two treatment groups on a bar graph with Standard Deviation (SD) error bars, what does substantial overlap between the two groups’ error bars visually suggest?',
    options: [
      'The difference between the two groups is definitely statistically significant (p < 0.001).',
      'The observed difference between the groups may just reflect spread/noise and is likely NOT statistically significant.',
      'The sample size was zero.',
      'A histogram should have been used instead.',
    ],
    correctIndex: 1,
    explanation:
      'Slides 23–24: Heavy overlap between error bars warns that group values overlap substantially, so the difference between group means is likely not statistically convincing.',
  },
  {
    id: 'q-wk10eb-5',
    fileId: 'wk-10-eb',
    unit: 'quantitative',
    pillar: 'central-tendency-stats',
    prompt:
      'Suppose a new herbal tea truly has ZERO effect on memory (H₀ is 100% true in reality). If 1,000 independent research teams each run an experiment using α = 0.05, roughly how many studies will obtain p ≤ 0.05 purely by random sampling variation?',
    options: ['0 studies', 'About 50 studies (5%)', 'About 500 studies (50%)', 'All 1,000 studies'],
    correctIndex: 1,
    explanation:
      'Slide 16 explains this exact 1,000-study thought experiment: even when H₀ is completely true, ~5% (about 50 out of 1,000 studies) will cross the p = 0.05 cutoff by random luck alone!',
  },
  {
    id: 'q-wk10eb-6',
    fileId: 'wk-10-eb',
    unit: 'quantitative',
    pillar: 'central-tendency-stats',
    prompt:
      'Which of the following is listed on Slide 13 under "What does the p-value NOT mean?"',
    options: [
      'All of the below are misconceptions: p < 0.05 ≠ big effect, p < 0.05 ≠ practical importance, p > 0.05 ≠ zero difference, and p < 0.05 ≠ H₀ is definitely false.',
      'Only p > 0.05 is a misconception.',
      'p-values range between 0 and 1.',
      'Smaller p-values indicate stronger evidence against H₀.',
    ],
    correctIndex: 0,
    explanation:
      'Slide 13 lists all four classic p-value traps explicitly: p < 0.05 ≠ big effect, ≠ practical importance, ≠ H₀ definitely false, and p > 0.05 ≠ proof of no difference.',
  },

  // WK 12 — Visual Data Representation (6 Qs)
  {
    id: 'q-wk12-1',
    fileId: 'wk-12',
    unit: 'quantitative',
    pillar: 'central-tendency-stats',
    prompt:
      'SAT scores in a prep course follow a normal distribution with Mean = 1,150 and SD = 150. Using the Empirical Rule (68–95–99.7%), roughly 95% of students scored between:',
    options: ['1,000 and 1,300', '850 and 1,450', '700 and 1,600', '1,100 and 1,200'],
    correctIndex: 1,
    explanation:
      'Slide 9: ±1 SD (68%) = 1,000–1,300; ±2 SD (95%) = 1,150 ± 300 = 850–1,450; ±3 SD (99.7%) = 700–1,600.',
  },
  {
    id: 'q-wk12-2',
    fileId: 'wk-12',
    unit: 'quantitative',
    pillar: 'central-tendency-stats',
    diagram: 'histogram-vs-bar',
    prompt:
      'Why do the bars TOUCH in a Histogram (such as ages grouped 0–10, 11–20, 21–30...) whereas bars have GAPS in a Bar Chart?',
    options: [
      'Touching bars save printer ink.',
      'A histogram plots consecutive intervals along a continuous numerical scale (ordered and unbreakable), whereas a bar chart compares separate, independent categories.',
      'Histograms are only used for nominal data like favorite colors.',
      'Bar charts cannot show frequencies on the y-axis.',
    ],
    correctIndex: 1,
    explanation:
      'Slide 27: Histograms display the distribution of numerical data across consecutive intervals that must remain in numerical order with touching bars; bar charts separate distinct categories with spaces.',
  },
  {
    id: 'q-wk12-3',
    fileId: 'wk-12',
    unit: 'quantitative',
    pillar: 'document-study',
    diagram: 'population-pyramids',
    prompt:
      'Country X has a population pyramid that is narrow at the base (few children) and noticeably wider in the middle and older age brackets (like Japan in Week 12). How is this pyramid classified, and what drives it?',
    options: [
      'Expansive — high fertility and high mortality',
      'Constrictive — dropping/low fertility combined with low mortality (long life expectancy)',
      'Stationary — high fertility and zero healthcare',
      'Bimodal — high immigration of infants',
    ],
    correctIndex: 1,
    explanation:
      'Slides 57–58: Japan’s narrow-bottom, wider-middle profile is a Constrictive pyramid caused by falling fertility rates alongside low mortality / long life expectancy (contrast Cameroon’s sharp triangular Expansive pyramid).',
  },
  {
    id: 'q-wk12-4',
    fileId: 'wk-12',
    unit: 'quantitative',
    pillar: 'document-study',
    diagram: 'misleading-truncated-axis',
    prompt:
      'A TV news bar chart compares 62% support vs. 54% support, but its vertical y-axis starts at 50% instead of 0%, making the first bar look three times as tall as the second. Why is this misleading?',
    options: [
      'Percentage data can never be plotted on a bar chart.',
      'Truncating the y-axis baseline visually distorts proportional bar heights and exaggerates a modest 8-point difference.',
      'The x-axis should have touching histogram bars.',
      'It violates double-blinding.',
    ],
    correctIndex: 1,
    explanation:
      'Slides 45–50 (CNN Schiavo poll & team wins charts): Starting a bar chart’s vertical scale above 0 dramatically exaggerates visual ratios between bars.',
  },
  {
    id: 'q-wk12-5',
    fileId: 'wk-12',
    unit: 'quantitative',
    pillar: 'central-tendency-stats',
    prompt:
      'In a 2007 licensing exam with at most two attempts, 40% of all test-takers passed overall. Exactly one-quarter (25%) of those who passed succeeded on their FIRST attempt. What percentage of ALL students who took the exam passed on their SECOND attempt?',
    options: ['10%', '15%', '30%', '75%'],
    correctIndex: 2,
    explanation:
      'Slides 42–43: Out of 100 test-takers, 40 passed total. 1/4 of 40 = 10 passed on Trial 1, leaving 40 − 10 = 30 students (30% of all test-takers) passing on Trial 2!',
  },
  {
    id: 'q-wk12-6',
    fileId: 'wk-12',
    unit: 'quantitative',
    pillar: 'validity-methods',
    prompt:
      'While cleaning an employee dataset (Slides 66–70), an analyst spots two extreme outliers: (1) a company CEO earning $4,200,000 and (2) an employee height recorded as 250 cm (with Age = -999). What is the proper data-cleaning action?',
    options: [
      'Delete every outlier automatically so the dataset becomes normal.',
      'KEEP the legitimate CEO salary outlier (real value, use median if skewed), but FIX/REMOVE the impossible 250 cm height error and treat -999 as coded missing data.',
      'Keep 250 cm and -999 so sample size stays large.',
      'Replace all outliers with zero.',
    ],
    correctIndex: 1,
    explanation:
      'Slides 68 & 70 explicitly distinguish coded missing values (-999) and impossible data-entry errors (Height = 250 cm → remove/correct) from legitimate outliers (CEO salary → keep!).',
  },

  // WK 13 — Brain Health Capstone (6 Qs)
  {
    id: 'q-wk13-1',
    fileId: 'wk-13',
    unit: 'capstone',
    pillar: 'document-study',
    prompt:
      'A supplement advertisement boasts: "NeuroBoost improves cognitive function!" Based on Week 13 (Slides 5–8 & 57–58), what is the primary construct/measurement flaw in this claim?',
    options: [
      'Cognition can never be studied scientifically.',
      '"Cognitive function" is not a single ability—it spans memory, attention, processing speed, language, and executive function, requiring clear operational definitions and control-group testing rather than vague buzzwords.',
      'Supplements can only be tested with naturalistic observation.',
      'Brain health only matters after age 65.',
    ],
    correctIndex: 1,
    explanation:
      'Slides 5–8 & 58: Cognition encompasses many distinct processes; scientific claims require specific operational definitions (e.g., 20-minute word recall) and controlled comparisons, not vague neuro-marketing jargon.',
  },
  {
    id: 'q-wk13-2',
    fileId: 'wk-13',
    unit: 'capstone',
    pillar: 'document-study',
    prompt:
      'In Nielsen et al. (2013), researchers analyzed resting-state fMRI scans of 1,011 people to test: "If people have left-brained or right-brained personalities, individuals should consistently show stronger global connectivity across one entire hemisphere." Why does Slide 27 classify this as DEDUCTIVE reasoning, and why wasn’t an RCT needed?',
    options: [
      'Deductive because it derived a specific testable prediction from an existing general hypothesis; no RCT needed because researchers were checking whether an organizational brain pattern exists, not administering an intervention.',
      'Inductive because 1,011 is a large sample; no RCT needed because fMRI is qualitative.',
      'Abductive because they found global left-brain dominance in artists.',
      'Deductive because it proved 90% of the brain is unused.',
    ],
    correctIndex: 0,
    explanation:
      'Slides 26–28: Starting from a general hypothesis → deriving what MUST be observed if true → testing via fMRI is Deductive reasoning. They found specific functional lateralization, NOT global left/right personality dominance.',
  },
  {
    id: 'q-wk13-3',
    fileId: 'wk-13',
    unit: 'capstone',
    pillar: 'document-study',
    stimulusTitle: 'Document Study — Bilingualism & Dementia (Alladi 2013 vs. Zahodne 2014)',
    stimulusText:
      'Study 1 (Alladi et al., 2013) reviewed clinical records of 648 dementia patients in India and found bilingual patients developed noticeable symptoms ~4.5 years later than monolinguals. Study 2 (Zahodne et al., 2014) followed 1,067 initially dementia-free immigrants for up to 23 years and found bilingualism did NOT reduce the likelihood of developing dementia.',
    prompt:
      'Which conclusion is scientifically justified when synthesizing both studies?',
    options: [
      'Study 1 proved bilingualism prevents dementia, so Study 2 must be wrong.',
      'The studies do not contradict—they asked different questions: bilingualism is associated with delayed symptom onset (consistent with higher Cognitive Reserve) without preventing underlying dementia from developing.',
      'Alladi et al. proved speaking two languages lowers dementia incidence by 50%.',
      'Both studies were double-blind RCTs.',
    ],
    correctIndex: 1,
    explanation:
      'Slides 38–44: Alladi studied only people who ALREADY had dementia (measuring symptom onset age), while Zahodne measured who developed dementia over time. Cognitive reserve helps the brain cope longer before symptoms appear without stopping disease pathology.',
  },
  {
    id: 'q-wk13-4',
    fileId: 'wk-13',
    unit: 'capstone',
    pillar: 'document-study',
    stimulusTitle: 'Document Study — Barnes et al. (2023) 3-Year MIND Diet RCT (n = 604)',
    stimulusTable: {
      headers: ['Group / Metric', '3-Year Cognitive Score Change'],
      rows: [
        ['MIND Diet Group (n = 301)', '+0.205 standardized units'],
        ['Control Diet Group with mild calorie cut (n = 303)', '+0.170 standardized units'],
        ['Between-Group Difference', '+0.035 (95% CI: −0.022 to +0.092; p = 0.23)'],
      ],
    },
    prompt:
      'Based on the Barnes et al. (2023) table above (Slides 49–54), what do p = 0.23 and the 95% CI (−0.022 to +0.092) tell us?',
    options: [
      'There is a 23% chance the null hypothesis is true, proving diet never affects the brain.',
      'Because p = 0.23 (> 0.05) and the 95% CI crosses zero (spanning slight harm, zero difference, and slight benefit), the RCT found no statistically significant extra benefit of the MIND diet over the control diet across 3 years.',
      'Because +0.205 is positive, the MIND diet alone caused massive cognitive improvement and no control group was needed.',
      'The confidence interval proves the comparison diet is superior.',
    ],
    correctIndex: 1,
    explanation:
      'Slides 50–54: Both groups improved (counseling, weight loss, practice effects on cognitive tests—showing why a control group is vital!), and a 95% CI including 0 with p = 0.23 means no statistically significant difference over 3 years.',
  },
  {
    id: 'q-wk13-5',
    fileId: 'wk-13',
    unit: 'capstone',
    pillar: 'document-study',
    prompt:
      'In Owen et al. (2010), 11,430 adults practiced computerized brain-training games for 6 weeks. What did the RCT conclude about cognitive transfer?',
    options: [
      'Brain-training games raised general IQ and academic decision-making (Far Transfer).',
      'Participants improved on the specific games they practiced (task-specific improvement), with NO evidence of transfer to broader general cognitive abilities.',
      'Answering general trivia damaged working memory.',
      'Online app store reviews from 100 volunteers are more valid than an RCT.',
    ],
    correctIndex: 1,
    explanation:
      'Slides 60–62: Owen et al. demonstrated task-specific improvement on practiced games without Far Transfer to general intelligence or broader unpracticed cognitive skills.',
  },
  {
    id: 'q-wk13-6',
    fileId: 'wk-13',
    unit: 'capstone',
    pillar: 'validity-methods',
    prompt:
      'A cross-sectional table shows average vocabulary scores of 65 for ages 20–29, 76 for ages 40–49, and 84 for ages 60–69. Why must we hesitate before concluding "aging causes vocabulary to rise within every person"?',
    options: [
      'Vocabulary always peaks at age 18.',
      'Cross-sectional comparisons mix aging with generational/cohort differences (e.g., different schooling, reading habits, and media environments across generations) rather than tracking the same individuals over time.',
      '84 is smaller than 65.',
      'Synaptic pruning destroys all vocabulary after age 25.',
    ],
    correctIndex: 1,
    explanation:
      'Slide 13 explicitly warns: comparing different age groups at one point in time can reflect generational differences (education, reading habits, technology) rather than within-person aging!',
  },

  // REVIEW — Verified Statistics Quiz Questions & Answers (6 Qs: Exact 5 Canvas Qs + 1 Blueprint Check)
  {
    id: 'q-rev-1',
    fileId: 'stats-quiz',
    unit: 'quantitative',
    pillar: 'central-tendency-stats',
    prompt:
      '[Official Stats Quiz Q1] In hypothesis testing, what does a result of p < 0.05 indicate about statistical significance?',
    options: [
      'There is less than 5% chance that the hypothesis is true.',
      'The observed effect is large enough to have major practical or clinical importance.',
      'The observed data would occur less than 5% of the time if the null hypothesis were true, providing evidence of statistical significance.',
      'The sample size must be smaller than 5% of the total population.',
    ],
    correctIndex: 2,
    explanation:
      'p < 0.05 means the probability of observing a result at least as extreme as the sample data—assuming H₀ holds—is under 5%, leading researchers to reject H₀ as statistically significant.',
    professorNote:
      'Verified Prof. Youssef Canvas Feedback confirms Option C is correct (watch out: Canvas auto-graded Option A by mistake!).',
  },
  {
    id: 'q-rev-2',
    fileId: 'stats-quiz',
    unit: 'quantitative',
    pillar: 'central-tendency-stats',
    prompt:
      '[Official Stats Quiz Q2] Which set of definitions accurately describes the mean, median, and mode of a dataset?',
    options: [
      'Mean is the arithmetic average; median is the middle value when ordered; mode is the most frequently occurring value.',
      'Mean is the most frequent value; median is the arithmetic average; mode is the middle value when ordered.',
      'Mean is the middle value when ordered; median is the range midpoint; mode is the arithmetic average.',
      'Mean is the most frequent value; median is the spread of data; mode is the middle value when ordered.',
    ],
    correctIndex: 0,
    explanation:
      'Mean sums all values and divides by the count; Median sits at the center of sorted data; Mode appears most often.',
    professorNote: 'Verified Prof. Youssef Canvas Feedback: Option A is correct.',
  },
  {
    id: 'q-rev-3',
    fileId: 'stats-quiz',
    unit: 'quantitative',
    pillar: 'central-tendency-stats',
    prompt:
      '[Official Stats Quiz Q3] A local town surveys household incomes and finds that most families earn between $45,000 and $75,000, while a few tech executives earn several million dollars. Which measure best describes a typical household income in this skewed dataset?',
    options: ['Mean', 'Median', 'Mode', 'Range'],
    correctIndex: 1,
    explanation:
      'The multimillion-dollar salaries act as extreme high outliers that skew the data right and pull the Mean artificially high, whereas the Median is resistant to outliers.',
    professorNote:
      'Verified Prof. Youssef Canvas Feedback confirms Median (Option B) is correct (Canvas auto-graded "Mean" by mistake!).',
  },
  {
    id: 'q-rev-4',
    fileId: 'stats-quiz',
    unit: 'quantitative',
    pillar: 'central-tendency-stats',
    prompt:
      '[Official Stats Quiz Q4] A chemistry lab tests a new catalyst and obtains p = 0.02. Which statement is the most accurate interpretation of this statistical significance?',
    options: [
      'The catalyst increases reaction rate by a large, practically important amount.',
      'The result is unlikely to be due to chance alone at the 0.05 level, though practical importance still requires separate evaluation.',
      'There is a 2% probability that the researchers made a calculation error.',
      'The null hypothesis is proven to be completely impossible.',
    ],
    correctIndex: 1,
    explanation:
      'Since 0.02 < 0.05, the finding meets the conventional threshold for statistical significance, while real-world usefulness or effect size still needs to be judged separately.',
    professorNote:
      'Verified Prof. Youssef Canvas Feedback confirms Option B is correct (Canvas auto-graded Option A by mistake!).',
  },
  {
    id: 'q-rev-5',
    fileId: 'stats-quiz',
    unit: 'quantitative',
    pillar: 'central-tendency-stats',
    diagram: 'seed-histogram-options',
    stimulusTitle: 'Official Stats Quiz Q5 — Germination Time for 30 Seeds',
    stimulusTable: {
      headers: ['Germination Time (Days)', 'Number of Seeds (Frequency)'],
      rows: [
        ['1 – 3', '4'],
        ['4 – 6', '11'],
        ['7 – 9', '9'],
        ['10 – 12', '6'],
      ],
    },
    prompt:
      'Inspect the 4 candidate graphs shown in the diagram above for the 30-seed germination table. Which graph option correctly constructs the Histogram?',
    options: [
      'Option A — Germination Time ordered (1–3, 4–6, 7–9, 10–12) on x-axis, Frequency (4, 11, 9, 6) on y-axis, with TOUCHING bars',
      'Option B — Ordered intervals on x-axis, but with GAPS separating the bars',
      'Option C — Touching bars, but intervals placed out of numerical order (1–3, 10–12, 7–9, 4–6)',
      'Option D — Flips axes by placing Germination Time on the vertical y-axis and Frequency on the x-axis',
    ],
    correctIndex: 0,
    explanation:
      'Germination time is a continuous numerical variable grouped into consecutive intervals, so intervals must sit in numerical order on the horizontal x-axis, Frequency on the vertical y-axis, and the bars MUST touch with no gaps (Option B draws a categorical bar chart!).',
    professorNote: 'Verified Prof. Youssef Answer Key: Option A.',
  },
  {
    id: 'q-rev-6',
    fileId: 'stats-quiz',
    unit: 'quantitative',
    pillar: 'central-tendency-stats',
    prompt:
      'Suppose a 31st seed took 45 days to germinate (an extreme outlier added to the 30-seed dataset). Which measure of central tendency for germination days would shift the MOST?',
    options: [
      'The Median would triple.',
      'The Mean would be pulled noticeably upward toward the 45-day right-tail outlier, while the Median and Mode (4–6 day interval) would remain largely stable.',
      'The Mode would move to 45 days.',
      'Neither Mean nor Median ever changes when outliers are added.',
    ],
    correctIndex: 1,
    explanation:
      'Directly connects Quiz Q3 & Q5: adding a single extreme high value pulls the arithmetic Mean toward the right tail while barely shifting the middle rank (Median) or peak interval (Mode).',
  },
];
