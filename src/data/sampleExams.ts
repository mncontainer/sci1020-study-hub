import type { SampleExam } from '../types/study';

export const SAMPLE_EXAMS: SampleExam[] = [
  {
    id: 'exam-blueprint-a',
    title: 'Sample Final A — Prof. Youssef’s 4-Pillar Blueprint',
    subtitle: 'Weighted directly to the Dec 15 Final Exam Structure email',
    recommendedMinutes: 40,
    focusBadge: '20 Questions · Core Blueprint',
    description:
      'Simulates the exact four-area final structure reiterated on Dec 15: Research Validity & Methods, In-Class Case Studies, Central Tendency & p-Values, and Document Study analysis.',
    questions: [
      {
        id: 'exA-1',
        fileId: 'wk-8',
        unit: 'methodology',
        pillar: 'validity-methods',
        stimulusTitle: 'Study Audit — Campus Energy Drink Trial',
        stimulusText:
          'A researcher recruits 8 student volunteers to test whether "VoltMax" energy drink cures academic burnout. All 8 drink a sweet, caffeinated VoltMax can before a 10-minute digit-matching speed quiz; there is no control group. Their average speed improves by 6% compared to a harder quiz taken the previous morning, and the author concludes: "VoltMax eliminates academic burnout across university students."',
        prompt: 'Which critique accurately identifies BOTH the Construct Validity flaw and the Instrumentation threat in this study?',
        options: [
          'Construct: 8 students is small; Instrumentation: caffeine is expensive.',
          'Construct: A 10-minute digit-matching speed quiz does not measure the broad construct of "academic burnout"; Instrumentation: The second quiz was easier than the pretest, making scores rise even without real improvement.',
          'Construct: There was no placebo pill; Instrumentation: Students aged 24 hours (maturation).',
          'Construct: Logical validity failed; Instrumentation: The y-axis was truncated.',
        ],
        correctIndex: 1,
        explanation:
          'Construct validity asks whether the test (10-min speed quiz) actually measures the claimed construct ("academic burnout"). Instrumentation threat occurs when the measurement tool itself changes difficulty (easier posttest than pretest).',
      },
      {
        id: 'exA-2',
        fileId: 'wk-8',
        unit: 'methodology',
        pillar: 'validity-methods',
        diagram: 'dartboard-validity',
        prompt:
          'A digital thermometer tests a water bath maintained at exactly 37.0°C. Five consecutive readings display: 35.4°C, 35.4°C, 35.4°C, 35.4°C, and 35.4°C. Which dartboard quadrant matches this thermometer?',
        options: [
          'High Reliability, High Validity',
          'High Reliability, Low Validity (tightly clustered off-target)',
          'Low Reliability, Low Validity',
          'Low Reliability, High Validity',
        ],
        correctIndex: 1,
        explanation:
          'Repeating 35.4°C five times in a row demonstrates high consistency (High Reliability), while systematically missing the true 37.0°C temperature by 1.6°C means Low Validity.',
      },
      {
        id: 'exA-3',
        fileId: 'wk-8',
        unit: 'methodology',
        pillar: 'validity-methods',
        prompt:
          'In a 12-week study of an intense evening fitness bootcamp, 40% of participants drop out by Week 8—mostly the least fit participants who struggled earliest. At Week 12, the remaining participants have a much higher average fitness score than the Week 1 baseline of all enrollees. Which threat to internal validity is operating?',
        options: ['Testing threat', 'Mortality (Attrition) threat', 'History threat', 'Affirming the consequent'],
        correctIndex: 1,
        explanation:
          'Mortality (attrition bias) occurs when participants who drop out differ systematically from those who remain—losing the lowest performers artificially inflates the posttest average.',
      },
      {
        id: 'exA-4',
        fileId: 'lec-10',
        unit: 'methodology',
        pillar: 'validity-methods',
        prompt:
          'Researchers want to know whether long-term residential exposure to industrial air pollution increases dementia risk. Why is a Cohort Study appropriate here rather than a Randomized Controlled Trial (RCT)?',
        options: [
          'Because RCTs have lower internal validity than cohort studies.',
          'Because randomly assigning humans to breathe toxic air pollution for decades is deeply unethical; a cohort study ethically tracks already-exposed vs. unexposed populations over time.',
          'Because cohort studies manipulate the independent variable in a lab.',
          'Because air pollution is a nominal qualitative variable.',
        ],
        correctIndex: 1,
        explanation:
          'Just like smoking, child abuse, or carcinogens, harmful exposures cannot be randomly assigned in an RCT. Cohort studies start with naturally exposed vs. unexposed groups and follow them forward over time.',
      },
      {
        id: 'exA-5',
        fileId: 'lec-10',
        unit: 'methodology',
        pillar: 'validity-methods',
        prompt:
          'An observational study reports that people who drink 4+ cups of coffee per day have higher rates of lung disease than non-coffee drinkers. Further inspection reveals heavy coffee drinkers are also far more likely to smoke cigarettes, and smoking causes lung disease. Here, cigarette smoking is a:',
        options: [
          'Dependent variable',
          'Confounding variable (linked to both the exposure and the outcome)',
          'Placebo control',
          'Double-blind operational definition',
        ],
        correctIndex: 1,
        explanation:
          'A confounder is a third variable associated with BOTH the independent variable/exposure (coffee) and the dependent variable/outcome (lung disease), creating a misleading apparent link.',
      },
      {
        id: 'exA-6',
        fileId: 'lec-9',
        unit: 'methodology',
        pillar: 'validity-methods',
        prompt:
          'Which statement correctly distinguishes a Scientific Law from a Scientific Theory?',
        options: [
          'A theory becomes a law once its p-value reaches zero.',
          'A Law describes a consistent pattern of WHAT happens under specific conditions (often mathematically), whereas a Theory is a well-substantiated framework explaining WHY and HOW it happens.',
          'Laws are tentative, whereas theories are untestable beliefs.',
          'A law requires only abductive reasoning, whereas a theory requires tenacity.',
        ],
        correctIndex: 1,
        explanation:
          'Laws describe observable regularities (e.g., acceleration due to gravity = 9.8 m/s²); Theories explain the underlying mechanism (e.g., General Relativity, Natural Selection).',
      },
      {
        id: 'exA-7',
        fileId: 'lec-2',
        unit: 'foundations',
        pillar: 'case-studies',
        prompt:
          'How does the Clever Hans case study (1907) directly justify Double-Blinding in modern medical trials?',
        options: [
          'It showed animals cannot learn conditioned habits.',
          'It proved that even honest investigators unconsciously leak subtle visual/behavioral cues when they know the expected answer or group assignment, influencing subject responses unless BOTH subject and investigator are blinded.',
          'It proved single-blinding (hiding group from the patient only) completely stops experimenter bias.',
          'It showed sample sizes under 13 are always invalid.',
        ],
        correctIndex: 1,
        explanation:
          'Von Osten and other questioners weren’t intentionally faking tricks—their unconscious posture shifts cued Hans whenever they knew the answer. Double-blinding prevents investigators from subtly influencing or scoring participants differently.',
      },
      {
        id: 'exA-8',
        fileId: 'wk-9',
        unit: 'methodology',
        pillar: 'case-studies',
        prompt:
          'Compare the Tuskegee Syphilis Study (1932–1972) and the Iowa "Monster Study" (1939). How did their research designs differ, and what ethical failure did they share?',
        options: [
          'Both were double-blind RCTs that ended within 6 weeks.',
          'Tuskegee was a naturalistic observation (withholding penicillin from infected men), whereas the Monster Study was an experimental manipulation (negatively criticizing orphans’ speech)—and BOTH lacked valid informed consent while inflicting severe preventable harm.',
          'Tuskegee was a case-control survey and the Monster Study was a meta-analysis.',
          'Neither study violated the Nuremberg Code.',
        ],
        correctIndex: 1,
        explanation:
          'Week 9 notes Tuskegee recorded the natural history of untreated syphilis (= naturalistic observation), while Lecture 10 shows the Monster Study actively manipulated negative speech feedback (= experiment) on vulnerable orphans.',
      },
      {
        id: 'exA-9',
        fileId: 'wk-9',
        unit: 'methodology',
        pillar: 'case-studies',
        prompt:
          'During a clinical trial, a volunteer experiences unexpected severe dizziness and asks to leave the study halfway through, even though she signed a consent form on Day 1. Under the 1947 Nuremberg Code:',
        options: [
          'She must finish the trial so mortality/attrition bias does not occur.',
          'Principle #9 guarantees her absolute liberty to end participation whenever continuation feels physically or mentally impossible—and Principle #10 obligates the lead scientist to terminate if probable injury threatens.',
          'She can leave only if she finds a replacement volunteer.',
          'Only an observational study allows participants to quit.',
        ],
        correctIndex: 1,
        explanation:
          'Nuremberg Code #1 requires voluntary consent, #9 guarantees the subject’s right to withdraw during the study, and #10 requires the scientist to halt the trial if probable injury/disability/death arises.',
      },
      {
        id: 'exA-10',
        fileId: 'wk-8',
        unit: 'methodology',
        pillar: 'case-studies',
        prompt:
          'In the Week 8 ADHD & Artificial Food Coloring case study (10 children randomized to fruits/vegetables vs. colored candies/cookies for one lunch), which of the following was a major threat to INTERNAL validity (rather than external or construct validity)?',
        options: [
          'Generalizing from 10 children to all adults worldwide',
          'Measuring attention span instead of all clinical ADHD criteria',
          'The two meals differed dramatically in sugar and nutrition (not just food dye), and no blinding was performed',
          'Using random assignment to form the two groups',
        ],
        correctIndex: 2,
        explanation:
          'Internal validity asks whether food coloring ITSELF caused the post-lunch attention drop. Giving candies/cookies vs. fruits/veggies introduces massive sugar/meal confounders plus lack of blinding!',
      },
      {
        id: 'exA-11',
        fileId: 'lec-4',
        unit: 'foundations',
        pillar: 'case-studies',
        prompt:
          'Why does Helene Hadsell’s claim that she won 5,000+ contests via the "Law of Attraction" fail the demarcation test between science and pseudoscience?',
        options: [
          'Because science never studies human psychology.',
          'Because it stops at post-hoc abduction ("manifestation explains my wins") without generating risky, falsifiable deductive predictions or controlling for entry volume and uncounted losers.',
          'Because winning contests is illegal.',
          'Because she used deductive syllogisms.',
        ],
        correctIndex: 1,
        explanation:
          'Lecture 4 stresses that science moves from inductive patterns / abductive hypotheses to deductive predictions ("If true, what must happen under controlled test conditions?") that risk falsification.',
      },
      {
        id: 'exA-12',
        fileId: 'wk-10-ct',
        unit: 'quantitative',
        pillar: 'central-tendency-stats',
        prompt:
          'Five AUC students report their monthly spending (in EGP): 4,000; 5,000; 6,000; 7,000; and 78,000. Their Mean is 20,000 EGP and their Median is 6,000 EGP. Why is 6,000 EGP the scientifically appropriate summary of a "typical" student here?',
        options: [
          'Because the Mean can only be calculated on qualitative nominal data.',
          'Because the single 78,000 EGP extreme outlier positively skews the dataset and pulls the Mean far above 4 of the 5 students, whereas the Median is resistant to outliers.',
          'Because 6,000 EGP is the mode of the dataset.',
          'Because the range is zero.',
        ],
        correctIndex: 1,
        explanation:
          'Directly from Week 12 Slide 3 & Stats Quiz Q3: extreme high outliers pull the Mean toward the right tail (20,000 > four out of five students!), making the Median (6,000) far more representative.',
      },
      {
        id: 'exA-13',
        fileId: 'stats-quiz',
        unit: 'quantitative',
        pillar: 'central-tendency-stats',
        prompt:
          'An agricultural team tests a drought-resistant seed coating against an uncoated control group and obtains p = 0.04 (with α = 0.05). Which conclusion is strictly justified?',
        options: [
          'There is a 96% probability that the coating doubles crop harvests in real farming.',
          'There is a 4% probability that the null hypothesis is true.',
          'If the seed coating truly had zero effect (H₀ true), an observed difference at least this extreme would occur only 4% of the time by chance—so it is statistically significant, though practical yield size must still be checked separately.',
          'The coating is proven 100% effective forever.',
        ],
        correctIndex: 2,
        explanation:
          'Combines Stats Quiz Q1 & Q4: p = 0.04 < 0.05 means <5% probability of data ≥ extreme under H₀ (statistically significant), while practical/economic effect size requires separate evaluation.',
      },
      {
        id: 'exA-14',
        fileId: 'wk-10-ct',
        unit: 'quantitative',
        pillar: 'central-tendency-stats',
        prompt:
          'Seven lab reaction times (in seconds) are recorded as: {14, 9, 11, 28, 11, 13, 12}. If an 8th trial of 11 seconds is added, what are the NEW Mode and NEW Median?',
        options: [
          'Mode = 11; Median = 11.5',
          'Mode = 28; Median = 14',
          'Mode = 12; Median = 12',
          'No mode; Median = 13.6',
        ],
        correctIndex: 0,
        explanation:
          'Sort all 8 values: {9, 11, 11, 11, 12, 13, 14, 28}. 11 appears three times → Mode = 11. With n = 8 (even), average the 4th and 5th sorted values: (11 + 12) / 2 = 11.5!',
      },
      {
        id: 'exA-15',
        fileId: 'wk-10-eb',
        unit: 'quantitative',
        pillar: 'central-tendency-stats',
        diagram: 'error-bars-overlap',
        prompt:
          'On a bar chart comparing Group 1 (Mean = 78) and Group 2 (Mean = 74), both bars carry wide Standard Deviation error bars extending from 62 to 94 and 58 to 90 respectively. What is the most reasonable visual takeaway?',
        options: [
          'The 4-point difference is overwhelmingly convincing and noise-free.',
          'Data within both groups are widely spread out (noisy), and the heavy error-bar overlap suggests the 4-point gap may easily reflect random variation rather than a clear difference.',
          'Group 1 had zero variance.',
          'The horizontal axis must have touching bars.',
        ],
        correctIndex: 1,
        explanation:
          'Wide error bars show high internal variability/noise, and heavy overlap warns that the small difference between means is likely not statistically convincing.',
      },
      {
        id: 'exA-16',
        fileId: 'stats-quiz',
        unit: 'quantitative',
        pillar: 'central-tendency-stats',
        prompt:
          'A researcher plots exam completion times (grouped into 15–29 min, 30–44 min, 45–59 min, 60–74 min) for 80 students. Which graph design choice would make her Histogram INCORRECT?',
        options: [
          'Placing completion-time intervals sequentially on the horizontal x-axis',
          'Placing student frequency counts on the vertical y-axis starting at 0',
          'Leaving wide blank spaces between the four bars so each interval stands apart',
          'Drawing adjacent bars touching edge-to-edge',
        ],
        correctIndex: 2,
        explanation:
          'Stats Quiz Q5 & Week 12 Slide 27: Continuous numerical intervals in a histogram MUST have touching bars with zero gaps; adding gaps turns it into a categorical bar chart.',
      },
      {
        id: 'exA-17',
        fileId: 'wk-13',
        unit: 'capstone',
        pillar: 'document-study',
        stimulusTitle: 'Document Study — Campus Sleep & GPA Report',
        stimulusText:
          'An online questionnaire completed by 220 undergraduates during finals week found that students reporting ≥8 hours of sleep had higher GPAs than students reporting <6 hours (p = 0.01). The campus newsletter headline announced: "Sleeping 8 Hours Guarantees Academic Success!"',
        prompt:
          'Which three critiques best dismantle the newsletter’s headline?',
        options: [
          '(1) Cross-sectional self-report cannot prove causation; (2) confounders like time-management or workload stress could affect both sleep and GPA; (3) "p = 0.01" shows statistical significance, NEVER an individual "guarantee."',
          '(1) 220 is an impossible sample size; (2) p = 0.01 means 99% of students failed; (3) GPA is nominal.',
          '(1) Surveys violate the Nuremberg Code; (2) sleep cannot be measured in hours; (3) p = 0.01 is larger than 0.05.',
          'The headline is completely accurate because p < 0.05.',
        ],
        correctIndex: 0,
        explanation:
          'Synthesizes Week 12 Slide 6 & Week 13 Slide 32: Cross-sectional surveys show association (not causation), face confounders (course load, organization, health), and statistical probability never means certainty/guarantee!',
      },
      {
        id: 'exA-18',
        fileId: 'wk-13',
        unit: 'capstone',
        pillar: 'document-study',
        stimulusTitle: 'Document Study — Clinical Trial Confidence Interval',
        stimulusText:
          'In a 2-year randomized trial comparing an herbal memory capsule against an identical-looking placebo in 400 older adults, the mean memory-score difference (Herbal − Placebo) was +0.04 standardized units, with 95% CI [−0.05 to +0.13] and p = 0.31.',
        prompt: 'What is the most accurate scientific conclusion from these numbers?',
        options: [
          'The trial proved with 100% certainty that no herb can ever influence human brain cells.',
          'Because p = 0.31 (> 0.05) and the 95% CI includes negative values, zero, and positive values, the trial did not demonstrate a statistically significant memory benefit over placebo across 2 years.',
          'There is a 31% probability that the herbal capsule works.',
          'Because +0.04 is above zero, the capsule is clinically transformative.',
        ],
        correctIndex: 1,
        explanation:
          'Directly parallels Barnes et al. (2023) in Week 13 Slides 52–54: a 95% CI crossing 0 paired with p > 0.05 shows compatibility with slight favor for placebo, zero difference, or slight favor for the capsule—no statistically significant benefit.',
      },
      {
        id: 'exA-19',
        fileId: 'lec-7',
        unit: 'foundations',
        pillar: 'document-study',
        prompt:
          'Consider the argument:\n(1) Universities should keep library study floors open 24/7 during finals.\n(2) Many students share crowded apartments without quiet desks at night.\n(3) Having a quiet workspace directly improves exam preparation.\n(4) Campus security officers are already patrolling the library building overnight anyway.\nHow do Premises (2), (3), and (4) map onto Conclusion (1)?',
        options: [
          '(2) and (3) are interdependent (linked) to show why 24/7 library access helps exam prep, while (4) offers an independent practical/cost reason supporting (1).',
          '(1) is a premise and (4) is the conclusion.',
          '(2), (3), and (4) are all circular restatements.',
          'Only (4) supports (1); (2) and (3) weaken it.',
        ],
        correctIndex: 0,
        explanation:
          'Mixed Argument Map (Lecture 7): Crowded home desks (2) + quiet space improves prep (3) link together to establish academic benefit, while existing overnight security patrols (4) independently addresses feasibility!',
      },
      {
        id: 'exA-20',
        fileId: 'lec-6',
        unit: 'foundations',
        pillar: 'document-study',
        prompt:
          'Editorial: "Students who attend optional peer-tutoring sessions earn higher final grades than students who don’t. Therefore, making peer-tutoring mandatory for everyone will raise the whole class’s grades." This argument relies on which hidden ASSUMPTION?',
        options: [
          'Peer tutors are paid high salaries.',
          'Attending peer-tutoring itself causes the higher grades (rather than high student motivation driving both attendance and grades), and mandatory attendance will still produce that benefit.',
          'Students hate optional tutoring.',
          'No student who skips tutoring ever passes.',
        ],
        correctIndex: 1,
        explanation:
          'Parallels Lecture 9 Slide 17 & Week 8 Slide 21: moving from an observational correlation ("attenders score higher") to a mandatory policy requires assuming the attendance itself—not baseline student motivation—drives the better performance.',
      },
    ],
  },
  {
    id: 'exam-quant-docs-b',
    title: 'Sample Final B — Stats, Visual Data & Document Studies',
    subtitle: 'Intensive practice on tables, graphs, CIs, skew, cleaning & research papers',
    recommendedMinutes: 40,
    focusBadge: '20 Questions · Quant & Papers',
    description:
      'Sharpens your quantitative & critical-reading edge across Weeks 10–13 and the Verified Stats Quiz: distributions, empirical rule, graph traps, population pyramids, data cleaning, and multi-study synthesis.',
    questions: [
      {
        id: 'exB-1',
        fileId: 'wk-12',
        unit: 'quantitative',
        pillar: 'central-tendency-stats',
        prompt:
          'Reaction speeds on a cognitive task are normally distributed with Mean = 500 ms and Standard Deviation (SD) = 40 ms. According to the Empirical Rule, roughly 68% of participants have reaction speeds between:',
        options: ['420 ms and 580 ms', '460 ms and 540 ms', '380 ms and 620 ms', '500 ms and 540 ms'],
        correctIndex: 1,
        explanation:
          'Empirical Rule (Week 12 Slide 9): ~68% fall within ±1 SD of the mean → 500 ± 40 = 460 ms to 540 ms (±2 SD = 420–580 covers ~95%).',
      },
      {
        id: 'exB-2',
        fileId: 'wk-12',
        unit: 'quantitative',
        pillar: 'central-tendency-stats',
        prompt:
          'Three sections of SCI 1020 all achieve the exact same Mean midterm score of 78. Section Blue has SD = 4, Section Amber has SD = 9, and Section Teal has SD = 16. Which section had the MOST consistent student performance?',
        options: ['Section Teal (SD = 16)', 'Section Amber (SD = 9)', 'Section Blue (SD = 4)', 'All three are equally consistent because their Means are 78'],
        correctIndex: 2,
        explanation:
          'Week 12 Slide 10: Smaller SD (4) means individual scores cluster much more tightly and consistently around the mean of 78.',
      },
      {
        id: 'exB-3',
        fileId: 'wk-10-ct',
        unit: 'quantitative',
        pillar: 'central-tendency-stats',
        diagram: 'skewness-curves',
        prompt:
          'In developed countries, "age at natural death" clusters heavily between 75 and 90 years, with a long tail stretching left toward rare early-life deaths. What type of distribution is this, and how is the Mean pulled relative to the Median?',
        options: [
          'Positively (right) skewed — Mean > Median',
          'Negatively (left) skewed — the long left tail pulls the Mean BELOW the Median (Mean < Median)',
          'Perfectly symmetric — Mean = Median = 45',
          'Nominal bimodal distribution',
        ],
        correctIndex: 1,
        explanation:
          'Week 10 Central Tendency Slides 20 & 42: Skew follows the LONG TAIL. Rare early deaths create a long left tail = Negatively skewed, pulling the Mean downward below the Median.',
      },
      {
        id: 'exB-4',
        fileId: 'wk-12',
        unit: 'quantitative',
        pillar: 'central-tendency-stats',
        stimulusTitle: 'Campus Clinic Wait-Time Table',
        stimulusTable: {
          headers: ['Patient', 'Preferred Clinic', 'Prior Visits This Term', 'Wait Time (min)', 'Satisfaction Rank'],
          rows: [
            ['Nour', 'Main Clinic', '2', '14.5', 'Satisfied'],
            ['Karim', 'Sports Clinic', '0', '18.2', 'Neutral'],
            ['Salma', 'Main Clinic', '4', '11.0', 'Very Satisfied'],
            ['Ziad', 'Dental Clinic', '1', '49.8', 'Dissatisfied'],
          ],
        },
        prompt:
          'Classify the four recorded variables in order: (1) Preferred Clinic, (2) Prior Visits This Term, (3) Wait Time (min), (4) Satisfaction Rank.',
        options: [
          '(1) Nominal, (2) Discrete quantitative, (3) Continuous quantitative, (4) Ordinal',
          '(1) Ordinal, (2) Continuous, (3) Discrete, (4) Nominal',
          '(1) Continuous, (2) Nominal, (3) Ordinal, (4) Discrete',
          'All four are Qualitative Ordinal',
        ],
        correctIndex: 0,
        explanation:
          'Preferred Clinic = unordered categories (Nominal); Prior Visits = whole counted numbers (Discrete); Wait Time = measurable decimals on a continuum (Continuous); Satisfaction Rank = ordered categories (Ordinal).',
      },
      {
        id: 'exB-5',
        fileId: 'wk-12',
        unit: 'quantitative',
        pillar: 'document-study',
        prompt:
          'Which visualization pairing is MOST scientifically appropriate?',
        options: [
          'Line graph connecting average height across 4 unrelated majors (Biology, Art, Law, Business)',
          'Pie chart comparing 24 different countries’ GDP growth over 30 years',
          'Scatter plot showing the relationship between trunk diameter (cm) and tree height (m) across 50 campus trees',
          'Histogram with wide gaps for favorite ice-cream flavors',
        ],
        correctIndex: 2,
        explanation:
          'Week 12 Slides 30 & 48: Scatter plots examine relationships between two numerical variables (each dot = one tree). Line graphs across unrelated categories are explicitly flagged as misleading on Slide 48!',
      },
      {
        id: 'exB-6',
        fileId: 'wk-12',
        unit: 'quantitative',
        pillar: 'document-study',
        diagram: 'population-pyramids',
        prompt:
          'Compare Cameroon’s sharp triangular population pyramid with a rectangular "pillar-shaped" Stationary pyramid. What demographic shift differentiates the Stationary pyramid?',
        options: [
          'Stationary populations have BOTH low, stable fertility rates AND low, stable mortality rates, keeping age cohorts roughly similar in width until old age.',
          'Stationary populations have high birth rates and high infant mortality.',
          'Stationary pyramids list females on the bottom and males on the top.',
          'Cameroon has zero children under age 15.',
        ],
        correctIndex: 0,
        explanation:
          'Week 12 Slides 54–60: Cameroon (Expansive triangle) = high fertility + high mortality; Stationary (rectangular pillar) = low stable fertility + low stable mortality.',
      },
      {
        id: 'exB-7',
        fileId: 'wk-12',
        unit: 'quantitative',
        pillar: 'central-tendency-stats',
        stimulusTitle: 'Multi-Step Graph Calculation — Beach Swimmers',
        stimulusTable: {
          headers: ['Year', 'Adult Men', 'Adult Women', 'Children (50% Boys / 50% Girls)'],
          rows: [
            ['2023', '40', '50', '60'],
            ['2024', '55', '65', '40'],
            ['2025', '60', '50', '30'],
          ],
        },
        prompt:
          'Using the daily beach-swimmer table above (modeled on Week 12 Slides 32–35): (1) Which year had the highest TOTAL swimmers, and (2) how many TOTAL MALE swimmers (men + boys) swam in 2024?',
        options: [
          '(1) 2024 highest total (160); (2) 75 total male swimmers in 2024',
          '(1) 2023 highest total (150); (2) 55 total male swimmers in 2024',
          '(1) 2025 highest total (140); (2) 95 total male swimmers in 2024',
          'Cannot be determined from the table',
        ],
        correctIndex: 0,
        explanation:
          'Totals: 2023 = 40+50+60 = 150; 2024 = 55+65+40 = 160 (highest!); 2025 = 60+50+30 = 140. In 2024, males = 55 men + (40/2 = 20 boys) = 75 total males!',
      },
      {
        id: 'exB-8',
        fileId: 'wk-12',
        unit: 'quantitative',
        pillar: 'validity-methods',
        prompt:
          'During Data Cleaning (Week 12 Slides 66–70), which three entries represent DIFFERENT forms of missing data or data-entry error that must be cleaned before calculating a mean age?',
        options: [
          'Age = 21, Age = 34, Age = 62',
          'A blank empty cell, Age = -999, and Age = 999 years old',
          'A legitimate 78-year-old retired professor auditing the course',
          'Sorting rows alphabetically to check duplicates',
        ],
        correctIndex: 1,
        explanation:
          'Slide 68 lists the exact 3 forms of missing data: (1) completely empty cells, (2) special placeholder codes like -999 / N/A / NULL, and (3) impossible values acting as missing/errors like Age = 0 or 999.',
      },
      {
        id: 'exB-9',
        fileId: 'wk-12',
        unit: 'quantitative',
        pillar: 'document-study',
        prompt:
          'A viral chart plots "Global Electric Vehicle Sales" and "Number of Podcasts Published" from 2015 to 2025. Both lines climb steeply together (r = 0.96). What should a scientific thinker conclude?',
        options: [
          'Buying electric cars causes people to start podcasts.',
          'Listening to podcasts causes consumers to buy electric cars.',
          'This is likely a Spurious Correlation—two unrelated variables can show a strong correlation simply because both share an independent upward trend over time.',
          'The y-axis must be nominal.',
        ],
        correctIndex: 2,
        explanation:
          'Week 12 Slide 51 ("Spurious correlations"): Two completely unrelated variables often correlate tightly when both grow over time.',
      },
      {
        id: 'exB-10',
        fileId: 'wk-13',
        unit: 'capstone',
        pillar: 'document-study',
        stimulusTitle: 'Document Study — Mobile App Marketing Claim',
        stimulusText:
          '1,000 users download "FocusPulse" brain-training app. After 6 weeks, 100 users voluntarily post ratings on the app store, and 85 of those 100 give positive reviews claiming they feel sharper. FocusPulse runs ads stating: "Proven effective: 85% of users experience cognitive enhancement!"',
        prompt:
          'Based on Week 13 Slide 63, which three methodological flaws invalidate the company’s claim?',
        options: [
          'Selection bias (the 100 voluntary reviewers likely differ from the 900 silent users), lack of measurement/construct validity (subjective feeling ≠ objective cognitive gain), and lack of a control/comparison group.',
          'Sample of 1,000 is too large, six weeks is too long, and percentages cannot exceed 50%.',
          'Only MRI scans can be uploaded to app stores.',
          'The ad used deductive Modus Ponens.',
        ],
        correctIndex: 0,
        explanation:
          'Week 13 Slide 63 breaks down this exact 1,000-download / 85-of-100-reviewers case: voluntary reviewer selection bias, subjective perceived gain vs. actual cognitive measurement, and zero comparison group!',
      },
      {
        id: 'exB-11',
        fileId: 'wk-13',
        unit: 'capstone',
        pillar: 'document-study',
        prompt:
          'How do scientists explain the fact that Person A and Person B have identical moderate Alzheimer’s plaques and tangles on brain autopsy, yet Person B (who had higher education, bilingualism, and socially engaging work) showed far fewer memory problems while alive?',
        options: [
          'Person B used 100% of their brain while Person A used only 10%.',
          'Cognitive Reserve — adaptable cognitive networks help maintain everyday functioning longer despite underlying brain pathology (delaying symptoms without erasing the physical disease).',
          'Person B was exclusively right-brained.',
          'Plaques and tangles improve working memory.',
        ],
        correctIndex: 1,
        explanation:
          'Week 13 Slides 34–35 contrast Individual A vs. Individual B with equal moderate pathology to define Cognitive Reserve—and emphasize that delaying symptoms ≠ preventing underlying disease.',
      },
      {
        id: 'exB-12',
        fileId: 'wk-13',
        unit: 'capstone',
        pillar: 'document-study',
        prompt:
          'Why did Alladi et al. (2013) CANNOT justify the claim "Bilingual individuals have a lower risk of developing dementia than monolingual individuals"?',
        options: [
          'Because 648 participants is smaller than 10.',
          'Because ALL 648 participants in Alladi’s clinical-records study ALREADY had dementia—so the study could compare age of symptom onset, NOT who develops vs. avoids dementia!',
          'Because bilingualism cannot be defined.',
          'Because India has no monolingual speakers.',
        ],
        correctIndex: 1,
        explanation:
          'Week 13 Slide 40 Option D explanation states this exact point: every patient in Alladi’s clinic sample already had dementia, making it impossible to estimate or compare the risk of developing dementia in the first place.',
      },
      {
        id: 'exB-13',
        fileId: 'wk-13',
        unit: 'capstone',
        pillar: 'document-study',
        prompt:
          'In Gogtay et al. (2004), longitudinal MRI scans from childhood to early adulthood showed a reduction in cortical gray matter density during adolescence. Why does a scientific thinker NOT interpret this gray-matter thinning as "brain damage"?',
        options: [
          'Because MRI machines cannot detect gray matter.',
          'Because normal adolescent development involves Synaptic Pruning (eliminating unused connections to make circuits more efficient) and Myelination (insulating nerve fibers, which also shifts MRI gray-matter appearance).',
          'Because intelligence drops to zero at age 18.',
          'Because gray matter exists only in mice.',
        ],
        correctIndex: 1,
        explanation:
          'Week 13 Slides 16–18: Developmental reduction in MRI gray-matter density reflects network refinement via synaptic pruning and increasing myelination—not deterioration!',
      },
      {
        id: 'exB-14',
        fileId: 'wk-13',
        unit: 'capstone',
        pillar: 'document-study',
        prompt:
          'The 2024 Lancet Commission estimated that addressing 14 potentially modifiable risk factors (such as hypertension, smoking, physical inactivity, and untreated hearing loss) could potentially prevent or delay ~45% of dementia cases worldwide. What does this mean for an individual?',
        options: [
          'Living a healthy lifestyle guarantees with 100% certainty that you will never develop dementia.',
          'Healthy interventions reduce PROBABILITY/risk at a population level, but cannot eliminate risk or guarantee immunity because nonmodifiable factors (age, genetics) and scientific uncertainty remain.',
          'Dementia is an inevitable part of normal aging for everyone.',
          'Modifiable risk factors are 100% controlled by willpower alone, never by environment or policy.',
        ],
        correctIndex: 1,
        explanation:
          'Week 13 Slides 31–32 emphasize probability vs. certainty: reducing likelihood ≠ eliminating risk, and "modifiable" can also require clinical or policy action (like air pollution or healthcare access).',
      },
      {
        id: 'exB-15',
        fileId: 'wk-13',
        unit: 'capstone',
        pillar: 'logic-foundations',
        stimulusTitle: 'Classify the 3 Reasoning Steps (Week 13 Slide 64)',
        stimulusText:
          'Example 1: Several studies report that people eating Mediterranean-style diets tend to score better on memory tests, so researchers propose this dietary pattern benefits brain health.\nExample 2: If a supplement truly improves memory, participants taking it should outperform comparable placebo participants under controlled conditions.\nExample 3: Both supplement and placebo groups score higher on their second memory test; researchers propose familiarity with the test (practice effect) best explains the jump.',
        prompt:
          'Identify the primary reasoning type in Example 1, Example 2, and Example 3 respectively:',
        options: [
          '1: Inductive · 2: Deductive · 3: Abductive',
          '1: Deductive · 2: Abductive · 3: Inductive',
          '1: Abductive · 2: Inductive · 3: Deductive',
          '1: Deductive · 2: Inductive · 3: Abductive',
        ],
        correctIndex: 0,
        explanation:
          'Week 13 Slide 64 capstone drill: (1) Repeated study observations → general principle = Induction; (2) General claim → specific testable prediction = Deduction; (3) Puzzling jump in both groups → best-guess explanation (test familiarity) = Abduction!',
      },
      {
        id: 'exB-16',
        fileId: 'wk-13',
        unit: 'capstone',
        pillar: 'validity-methods',
        prompt:
          'In the Barnes et al. (2023) 3-year MIND Diet RCT, BOTH the MIND diet group (+0.205) and the control comparison group (+0.170) improved their cognitive test scores over 3 years. Why does Slide 51 say this proves a comparison/control group is essential?',
        options: [
          'Because control groups always fail.',
          'Because without the comparison group, researchers seeing +0.205 in the MIND group would have falsely credited the MIND diet alone—missing shared factors like dietary counseling, weight loss, lifestyle shifts, and cognitive-test practice effects!',
          'Because p = 0.23 is smaller than 0.01.',
          'Because food frequency questionnaires are 100% error-free.',
        ],
        correctIndex: 1,
        explanation:
          'Week 13 Slide 51: Improvement in an intervention group alone cannot prove efficacy when counseling, weight loss, Hawthorne/behavioral shifts, and repeated-test practice effects lift both groups.',
      },
      {
        id: 'exB-17',
        fileId: 'lec-10',
        unit: 'methodology',
        pillar: 'document-study',
        stimulusTitle: 'Clinical Physiology Data Table (Lecture 10 Slide 37)',
        stimulusTable: {
          headers: ['Cigarettes / Day', 'Cholesterol (mg%)', 'Systolic BP (mmHg)', 'Lung Capacity FVC (Liters)'],
          rows: [
            ['20', '150', '110', '3.5'],
            ['30', '160', '115', '3.0'],
            ['40', '170', '120', '2.8'],
            ['50', '180', '125', '2.5'],
          ],
        },
        prompt:
          'Inspect the data table above. What are the directions of correlation between (1) Cigarettes/day & Systolic BP, and (2) Cigarettes/day & Lung Capacity (FVC)?',
        options: [
          '(1) Positive correlation; (2) Negative correlation',
          '(1) Negative correlation; (2) Positive correlation',
          'Both are negative correlations',
          'Zero correlation across all columns',
        ],
        correctIndex: 0,
        explanation:
          'As cigarettes increase (20 → 50), Systolic BP increases (110 → 125) = Positive correlation (same direction), while Lung FVC decreases (3.5 → 2.5 L) = Negative correlation (opposite direction).',
      },
      {
        id: 'exB-18',
        fileId: 'lec-10',
        unit: 'methodology',
        pillar: 'validity-methods',
        prompt:
          'A medical journal publishes a paper combining numerical findings from 18 independent studies on bilingualism and Alzheimer’s onset using predefined inclusion criteria and pooled statistical estimates. This study is a:',
        options: [
          'Single-subject Case Study',
          'Systematic Review and Meta-Analysis',
          'Naturalistic Observation',
          'Single-group posttest-only design',
        ],
        correctIndex: 1,
        explanation:
          'Lecture 10 Slide 29 & Week 13 Slide 44: Predefined structured literature synthesis = Systematic Review; statistically pooling results across multiple studies = Meta-Analysis.',
      },
      {
        id: 'exB-19',
        fileId: 'wk-10-eb',
        unit: 'quantitative',
        pillar: 'central-tendency-stats',
        prompt:
          'Why do scientists state that a p-value (such as p = 0.0004) can get very small, yet NEVER truly reaches 0?',
        options: [
          'Because calculators round up at four decimals.',
          'Because in empirical sampling there is always a tiny, non-zero probability that random variation alone could produce an extreme sample—a p-value is strong evidence, not absolute mathematical proof.',
          'Because p-values range from 1 to 100.',
          'Because the null hypothesis is always false.',
        ],
        correctIndex: 1,
        explanation:
          'Week 12 Slide 7 explicitly highlights: "p-value will never reach zero because there’s always a slim possibility that the observed results occurred by random chance. It’s a piece of evidence, not a definitive proof!"',
      },
      {
        id: 'exB-20',
        fileId: 'stats-quiz',
        unit: 'quantitative',
        pillar: 'central-tendency-stats',
        prompt:
          'On the Verified Canvas Statistics Quiz review, two questions tested p-values (Q1: p < 0.05; Q4: p = 0.02). Which tempting distractor was REJECTED on BOTH questions?',
        options: [
          'Claiming that statistical significance (p < 0.05 or p = 0.02) automatically proves the observed effect is large and has major practical/clinical importance.',
          'Comparing the p-value to the 0.05 threshold.',
          'Conditioning on the null hypothesis.',
          'Rejecting H₀ when p < 0.05.',
        ],
        correctIndex: 0,
        explanation:
          'Both Q1 (Option B) and Q4 (Option A, which Canvas mistakenly auto-checked!) tried to equate p < 0.05 with "large, practically/clinically important effect"—Prof. Youssef’s feedback explicitly warns effect size must be judged separately!',
      },
    ],
  },
  {
    id: 'exam-master-c',
    title: 'Sample Final C — Cumulative SCI 1020 Dress Rehearsal',
    subtitle: 'Full 25-question end-to-end simulation across all 13 Drive files',
    recommendedMinutes: 50,
    focusBadge: '25 Questions · Full Course',
    description:
      'Covers every corner of your Scithink final folder from Lecture 2 through Week 13 and the Stats Review: Pillars, Reasoning, Fallacies, Assumptions, Argument Maps, Hypotheses, 4 Validities, Bioethics, Study Design, Stats, Graphs, and Document Studies.',
    questions: [
      {
        id: 'exC-1',
        fileId: 'lec-2',
        unit: 'foundations',
        pillar: 'logic-foundations',
        prompt:
          'Which of the following questions CANNOT be answered using the Scientific Method?',
        options: [
          'Does blue-wavelength LED light alter the germination speed of lentil seeds?',
          'Which cafeteria table surface carries the highest bacterial colony count?',
          'Given that gene-editing technology works in human embryos, ought society morally permit non-medical genetic enhancement?',
          'Do sleep-deprived drivers brake more slowly in a simulator than rested drivers?',
        ],
        correctIndex: 2,
        explanation:
          'Lecture 2 Slide 29 & Week 9 Slide 26: Science can measure how technologies work and their empirical risks, NOT pure moral/ought value questions ("what should we permit?").',
      },
      {
        id: 'exC-2',
        fileId: 'lec-2',
        unit: 'foundations',
        pillar: 'logic-foundations',
        prompt:
          'Why is relying purely on Rationalism (without Empiricism) risky in scientific inquiry?',
        options: [
          'Because math equations contain numbers.',
          'Because if foundational starting assumptions are wrong (such as classical physics assuming time and space are absolute), logically deduced conclusions can still miss real-world reality.',
          'Because rationalism relies too heavily on optical illusions.',
          'Because René Descartes rejected logic.',
        ],
        correctIndex: 1,
        explanation:
          'Lecture 2 Slide 50 cites Einstein overturning absolute time/space and theoretical models oversimplifying human behavior to show why Rationalism needs empirical real-world testing.',
      },
      {
        id: 'exC-3',
        fileId: 'lec-4',
        unit: 'foundations',
        pillar: 'logic-foundations',
        prompt:
          'You arrive at your 10:00 AM SCI 1020 classroom at 10:05 AM. The lights are dimmed, students are quietly whispering on their phones, and the podium is empty. You think: "The professor must have been delayed in traffic or canceled class." This reasoning is:',
        options: ['Deductive', 'Inductive', 'Abductive', 'Circular'],
        correctIndex: 2,
        explanation:
          'Lecture 9 Slides 3–4 warmup: Inferring the most plausible explanation for an incomplete set of puzzling clues in front of you is Abduction.',
      },
      {
        id: 'exC-4',
        fileId: 'lec-6',
        unit: 'foundations',
        pillar: 'logic-foundations',
        prompt:
          '"All accredited university programs undergo external review. Program Z underwent external review last month. Therefore, Program Z is an accredited program." Evaluate this argument:',
        options: [
          'Logically valid and sound',
          'Logically valid, possibly unsound',
          'Logically INVALID (commits Affirming the Consequent)',
          'Strong experimental design',
        ],
        correctIndex: 2,
        explanation:
          'Lecture 9 Slides 19–20: Form is "If Accredited (P) → External Review (Q). Q occurred → Therefore P." Invalid! Unaccredited programs applying for approval (or failing review) also undergo external review.',
      },
      {
        id: 'exC-5',
        fileId: 'lec-6',
        unit: 'foundations',
        pillar: 'logic-foundations',
        prompt:
          '"No scientist has ever proven that crystal healing bracelets do NOT align invisible bio-auras. Therefore, crystal healing bracelets work!" Which fallacy is this?',
        options: ['Appeal to Ignorance (shifting the burden of proof)', 'Straw Man', 'Appeal to Pity', 'False Dichotomy'],
        correctIndex: 0,
        explanation:
          'Lecture 6 Slide 14: Claiming a proposition is true simply because it hasn’t been disproven commits Appeal to Ignorance ("absence of evidence is not evidence of absence").',
      },
      {
        id: 'exC-6',
        fileId: 'lec-6',
        unit: 'foundations',
        pillar: 'logic-foundations',
        prompt:
          '"If we allow students a 5-minute grace period for 8:30 AM traffic, next week they’ll arrive 30 minutes late, soon nobody will attend lectures at all, and university degrees will become worthless!" Identify the fallacy:',
        options: ['Ad Populum', 'Slippery Slope (Domino Effect)', 'Weak Analogy', 'Ad Hominem'],
        correctIndex: 1,
        explanation:
          'Lecture 6 Slide 17: Assuming one modest step inevitably triggers an unstoppable chain reaction to catastrophe is a Slippery Slope.',
      },
      {
        id: 'exC-7',
        fileId: 'lec-6',
        unit: 'foundations',
        pillar: 'document-study',
        prompt:
          'In the 2004 film "The Big Date," a scene is nearly identical to a unique scene in the 1986 film "Robber Baron." Critics conclude the makers of "The Big Date" must have watched "Robber Baron." Which fact, if true, MOST WEAKENS this conclusion?',
        options: [
          '"The Big Date" is a comedy while "Robber Baron" is a drama.',
          'A famous 1960 classic film watched by virtually all directors contained the exact same scene.',
          'Both movies were filmed in English.',
          'Critics rated "The Big Date" higher than "Robber Baron."',
        ],
        correctIndex: 1,
        explanation:
          'Lecture 6 Slide 45: A third earlier 1960 movie provides a common-cause alternative explanation—both directors could have copied the 1960 classic without the 2004 team ever seeing the 1986 film!',
      },
      {
        id: 'exC-8',
        fileId: 'lec-7',
        unit: 'foundations',
        pillar: 'logic-foundations',
        prompt:
          'Which test best determines whether Premise A and Premise B are INDEPENDENT rather than INTERDEPENDENT (linked)?',
        options: [
          'Count whether both sentences have the same number of words.',
          'Cover up Premise B and ask: "Does Premise A still directly support the conclusion on its own?" (and vice versa). If each stands on its own, they are independent.',
          'Check if the conclusion is at the bottom of the page.',
          'Check if a p-value is reported.',
        ],
        correctIndex: 1,
        explanation:
          'Lecture 7 Slides 4 & 10: Independent premises each offer standalone support if another is removed; linked premises break down when separated.',
      },
      {
        id: 'exC-9',
        fileId: 'wk-8',
        unit: 'methodology',
        pillar: 'validity-methods',
        prompt:
          'Students take a difficult spatial-puzzle pretest on Monday, which makes them curious to practice similar puzzle tricks in their heads, causing them to score higher on Wednesday’s identical posttest even though the Tuesday workshop did nothing. Which internal-validity threat is this?',
        options: ['Instrumentation threat', 'Testing threat', 'Mortality threat', 'External validity'],
        correctIndex: 1,
        explanation:
          'Week 8 Slides 27 & 29: Here the test itself didn’t change—taking the pretest primed/changed the PARTICIPANTS’ subsequent performance (= Testing threat).',
      },
      {
        id: 'exC-10',
        fileId: 'wk-8',
        unit: 'methodology',
        pillar: 'validity-methods',
        prompt:
          'A pollster surveys 45 people queuing outside a Champions League football match and concludes: "91% of citizens believe national tax funds should build more football stadiums." Which dimension of Research Validity is most glaringly violated?',
        options: [
          'External Validity (unrepresentative convenience sample fails to generalize to the broader public)',
          'Double-blinding',
          'Logical deductive validity',
          'Instrumentation drift',
        ],
        correctIndex: 0,
        explanation:
          'Week 8 Slide 38 uses this exact football-match entrance poll example to illustrate poor External Validity (lack of generalizability from a biased, non-representative sample).',
      },
      {
        id: 'exC-11',
        fileId: 'lec-9',
        unit: 'methodology',
        pillar: 'validity-methods',
        prompt:
          'In an experiment testing whether blue-light-blocking glasses worn 2 hours before bed increase total REM sleep minutes compared to clear non-filtering frames, what is the Control Group?',
        options: [
          'REM sleep minutes measured by polysomnography',
          'The group of participants wearing the clear non-filtering frames under identical bedtime routines',
          'Room temperature and bedtime hour',
          'The blue-light filter coating',
        ],
        correctIndex: 1,
        explanation:
          'IV = blue-light filter vs. clear lens; DV = REM sleep minutes; Controlled variables = bedtime routine & room conditions; Control Group = baseline participants wearing clear non-filtering frames.',
      },
      {
        id: 'exC-12',
        fileId: 'wk-9',
        unit: 'methodology',
        pillar: 'validity-methods',
        prompt:
          'Two students commit identical plagiarism on a term paper. One student is excused because his uncle knows a administrator ("wasta"), while the other student fails the course. Which ethical framework from Week 9 is most directly violated?',
        options: [
          'The Fairness or Justice Approach ("treat equals equally under the same defensible standard")',
          'Naturalistic Observation',
          'Empiricism',
          'Regression to the mean',
        ],
        correctIndex: 0,
        explanation:
          'Week 9 Slides 12, 34 & 35 specifically cite "wasta" and unequal plagiarism punishment as classic violations of the Fairness / Justice Approach.',
      },
      {
        id: 'exC-13',
        fileId: 'wk-9',
        unit: 'methodology',
        pillar: 'validity-methods',
        prompt:
          'Students on campus recycle their coffee cups and wear masks during a severe flu outbreak to protect shared public health and campus cleanliness for everyone. Which ethical approach best captures "we’re all in this together — protecting shared community conditions"?',
        options: ['The Common Good Approach', 'Tenacity', 'Mafia Omertà', 'Appeal to Flattery'],
        correctIndex: 0,
        explanation:
          'Week 9 Slides 36–37 use masking and recycling campus coffee cups as textbook examples of the Common Good Approach.',
      },
      {
        id: 'exC-14',
        fileId: 'lec-10',
        unit: 'methodology',
        pillar: 'validity-methods',
        prompt:
          'An educational researcher evaluates a city’s new high-school curriculum by comparing School District A (which adopted it) against neighboring District B (which kept the old curriculum), without being able to randomly assign individual teenagers to districts. This design is:',
        options: [
          'A double-blind Randomized Controlled Trial (RCT)',
          'A Quasi-Experimental Study (manipulated/introduced intervention without full randomization)',
          'A single-patient Case Study',
          'A Meta-Analysis',
        ],
        correctIndex: 1,
        explanation:
          'Lecture 10 Slide 28 defines Quasi-experimental studies using this exact school-performance example: testing an intervention without full individual random assignment.',
      },
      {
        id: 'exC-15',
        fileId: 'lec-10',
        unit: 'methodology',
        pillar: 'case-studies',
        prompt:
          'When AUC’s clinic investigates 18-year-old freshman Omar’s unexplained daytime sleepiness using an interview, classroom observation, sleep diary, thyroid/anemia bloodwork, and the Epworth Sleepiness Scale, what research method is being used and what is its key limitation?',
        options: [
          'Case Study — provides rich, deep clinical insight into a complex individual case, though findings from n = 1 cannot establish population-wide causation or broad generalizability.',
          'RCT — proves caffeine causes sleepiness globally.',
          'Cross-sectional poll — measures 10,000 voters.',
          'Case-Control study — compares 500 hospitals.',
        ],
        correctIndex: 0,
        explanation:
          'Lecture 10 Slides 23–24 detail Omar’s 5-tool assessment as the classic Case Study method: rich depth for rare/clinical cases, low generalizability and no causal proof across populations.',
      },
      {
        id: 'exC-16',
        fileId: 'wk-10-ct',
        unit: 'quantitative',
        pillar: 'central-tendency-stats',
        prompt:
          'A retail clothing brand analyzes 5,000 jacket purchases recorded by color ("Navy", "Olive", "Charcoal", "Sand") so it knows which color to restock most heavily. Which measure of central tendency can and should it compute?',
        options: ['Mean', 'Median', 'Mode ONLY', 'Standard Deviation'],
        correctIndex: 2,
        explanation:
          'Week 10 Central Tendency Slides 34 & 38: Jacket color is qualitative Nominal data (unordered categories), so ONLY the Mode (most frequent category) is valid!',
      },
      {
        id: 'exC-17',
        fileId: 'wk-10-ct',
        unit: 'quantitative',
        pillar: 'central-tendency-stats',
        prompt:
          'Six apartment rents on a street (in thousand EGP) are: {12, 14, 15, 15, 16, 108}. Compute BOTH the Mean and the Median, and identify the skewness:',
        options: [
          'Mean = 30k, Median = 15k — Positively (right) skewed',
          'Mean = 15k, Median = 30k — Negatively (left) skewed',
          'Mean = 15k, Median = 15k — Symmetric',
          'Mean = 108k, Median = 14k — Normal',
        ],
        correctIndex: 0,
        explanation:
          'Sum = 12+14+15+15+16+108 = 180 → Mean = 180 / 6 = 30k. Sorted n = 6 (even) → average 3rd & 4th values (15 + 15)/2 = 15k Median. The 108k penthouse creates a long right tail (Positive skew, Mean > Median).',
      },
      {
        id: 'exC-18',
        fileId: 'wk-10-eb',
        unit: 'quantitative',
        pillar: 'central-tendency-stats',
        prompt:
          'In hypothesis testing, researchers obtain p = 0.14 when comparing a new study app to flashcards (α = 0.05). What is the proper statistical decision and interpretation?',
        options: [
          'Reject H₀ and declare the app superior.',
          'Fail to reject H₀ — the observed difference is not unusual under the null hypothesis of no effect (14% > 5%), though failing to reject H₀ is not absolute proof of zero difference.',
          'Accept that there is an 86% chance the app works.',
          'Conclude a calculation error occurred.',
        ],
        correctIndex: 1,
        explanation:
          'Week 11 Slides 13–14: When p > 0.05 (0.14), the data are compatible with random variation under H₀, so we fail to reject H₀—while remembering p > 0.05 does NOT prove zero difference.',
      },
      {
        id: 'exC-19',
        fileId: 'wk-12',
        unit: 'quantitative',
        pillar: 'central-tendency-stats',
        prompt:
          'Which dataset is BEST displayed using a Pie Chart rather than a Histogram or Scatter Plot?',
        options: [
          'How a student’s monthly budget (100% total) is divided across 4 categories: Rent (50%), Food (25%), Transport (15%), and Books (10%)',
          'Continuous heights of 300 trees compared against their trunk diameters',
          'Daily temperature changes across 365 consecutive days',
          'Exam scores grouped into ten 10-point numerical intervals',
        ],
        correctIndex: 0,
        explanation:
          'Week 12 Slides 23 & 37: Pie charts show how a 100% whole breaks down into proportional parts and work best with ≤ 5 categories.',
      },
      {
        id: 'exC-20',
        fileId: 'wk-12',
        unit: 'quantitative',
        pillar: 'document-study',
        prompt:
          'A newspaper bar chart compares Team Falcons (54 wins) vs. Team Panthers (51 wins). Because the vertical axis starts at 50 instead of 0, Team Falcons’ bar looks four times taller than Team Panthers’ bar. What is the actual difference in wins, and what graph trick was used?',
        options: [
          'Actual difference is only 3 wins; a truncated vertical y-axis exaggerated the visual ratio.',
          'Actual difference is 400%; a spurious time trend was used.',
          'Actual difference is 54 wins; a population pyramid was used.',
          'The chart is completely accurate and proportional.',
        ],
        correctIndex: 0,
        explanation:
          'Week 12 Slide 50 team-wins exercise: always read the numerical scale—a vertical axis starting at 50 turns a 3-win gap (54 vs. 51) into a misleading visual tower!',
      },
      {
        id: 'exC-21',
        fileId: 'wk-13',
        unit: 'capstone',
        pillar: 'document-study',
        prompt:
          'How do scientists refute the popular myth that "humans only use 10% of their brain"?',
        options: [
          'By noting that brain scans are black and white.',
          'Through multiple converging lines of evidence: brain imaging shows activity across regions even at rest, small focal brain injuries cause serious functional deficits, and the adult brain consumes ~20% of resting body energy.',
          'By showing only left-brained people use 20%.',
          'By proving neurons stop firing at age 25.',
        ],
        correctIndex: 1,
        explanation:
          'Week 13 Slide 21 lists all four scientific refutations: fMRI activity across tasks/rest, small lesions causing major deficits, ~20% resting energy expenditure, and regional functional mapping.',
      },
      {
        id: 'exC-22',
        fileId: 'wk-13',
        unit: 'capstone',
        pillar: 'document-study',
        prompt:
          'Which profile distinguishes Normal Cognitive Aging from Dementia (Week 13 Slide 29)?',
        options: [
          'Normal aging destroys everyday independence, whereas dementia leaves independence intact.',
          'Normal aging may involve slightly slower processing or occasional word-retrieval pauses while maintaining everyday independence; Dementia is a disease-driven decline that interferes with everyday independence and is NOT an inevitable part of aging.',
          'Everyone over age 70 automatically develops Alzheimer’s disease.',
          'Normal aging is caused by amyloid plaques and tau tangles destroying the entire cortex overnight.',
        ],
        correctIndex: 1,
        explanation:
          'Week 13 Slide 29 contrasts normal cognitive aging (slower speed, occasional retrieval hiccups, preserved independence) against dementia (underlying disease/injury disrupting independence—NOT inevitable).',
      },
      {
        id: 'exC-23',
        fileId: 'wk-13',
        unit: 'capstone',
        pillar: 'document-study',
        prompt:
          'Why did the observational MIND diet cohort study (Morris et al., 2015) report a 53% lower Alzheimer’s risk among high-adherence eaters, whereas the 3-year MIND diet RCT (Barnes et al., 2023) found no statistically significant difference (p = 0.23) against a calorie-reduced control diet?',
        options: [
          'Because RCTs are less reliable than self-report food questionnaires.',
          'Observational eaters who voluntarily follow the MIND diet often differ in confounders (exercise, education, non-smoking), AND the two studies differed in design, duration (4.5 vs. 3 yrs), active control counseling, and outcome (Alzheimer’s diagnosis vs. 3-yr cognitive score).',
          'Because olive oil causes memory loss.',
          'Because 604 participants is smaller than 6.',
        ],
        correctIndex: 1,
        explanation:
          'Week 13 Slides 48–55 synthesize both studies carefully: lifestyle confounders in observational cohorts + differences in study design, active comparison counseling, duration, and endpoints explain why scientific conclusions evolve with nuance.',
      },
      {
        id: 'exC-24',
        fileId: 'wk-13',
        unit: 'capstone',
        pillar: 'validity-methods',
        prompt:
          'A student practices a smartphone "Card-Flip Memory Grid" 20 minutes daily for a month. She doubles her score on Card-Flip Memory Grid, improves slightly on a very similar visual grid test, and sees ZERO change in her university GPA or critical reasoning. In Week 13’s terminology, she achieved:',
        options: [
          'Far Transfer only',
          'Task-specific improvement and possible Near Transfer, WITHOUT Far Transfer',
          'Global left-hemisphere dominance',
          'Construct invalidity of GPA',
        ],
        correctIndex: 1,
        explanation:
          'Week 13 Slide 60 defines Task-specific improvement (same game), Near transfer (very similar memory tasks), and Far transfer (academic performance, reasoning, everyday decisions).',
      },
      {
        id: 'exC-25',
        fileId: 'stats-quiz',
        unit: 'quantitative',
        pillar: 'central-tendency-stats',
        prompt:
          'Final Check — Which trio of rules summarizes the Verified Statistics Quiz key from Prof. Youssef Abdel Aziz?',
        options: [
          '(1) p < 0.05 means <5% probability of data ≥ extreme if H₀ holds (effect size judged separately); (2) Use Median for skewed income/outlier data; (3) Histograms require ordered numerical x-axis intervals, frequency y-axis, and TOUCHING bars.',
          '(1) p < 0.05 proves huge clinical importance; (2) Use Mean for billionaire-skewed income; (3) Leave wide gaps in histograms.',
          '(1) p = 0.02 means 2% lab calculation error; (2) Use Mode for continuous symmetric scores; (3) Flip histogram axes.',
          '(1) Never reject H₀; (2) Delete CEO salaries; (3) Truncate every bar chart at 50%.',
        ],
        correctIndex: 0,
        explanation:
          'Captures every verified rule from your Statistics Quiz Questions and Answers PDF in one clean synthesis!',
      },
    ],
  },
];
