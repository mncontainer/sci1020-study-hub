import type { CourseFile } from '../types/study';

export const LECTURES_UNIT_2: CourseFile[] = [
  {
    id: 'wk-8',
    order: 5,
    code: 'WK 08',
    shortTitle: 'Research Validity & Reliability',
    driveFileName: 'Week 8_Research Validity_FALL 2026.pdf',
    slideCount: 59,
    unit: 'methodology',
    unitLabel: 'Act II · Methods, Validity & Ethics',
    accentColor: 'teal',
    tldr:
      'Logical validity checks argument structure, whereas Research Validity checks whether a study’s findings actually reflect real-world truth across four dimensions: Statistical Conclusion, Internal (cause-and-effect), Construct (measuring the right concept), and External (generalizability)—paired with Reliability (consistency).',
    bigTakeaways: [
      'Reliability = Consistency (getting 72, 72, 72 kg every time). Validity = Accuracy (hitting the true 70 kg target). A tool can have High Reliability yet Low Validity!',
      '4 Research Validities in sequence: (1) Statistical Conclusion → Is there a real statistical relationship? (2) Internal → Is it truly causal? (3) Construct → Did we measure the right concept? (4) External → Does it generalize to other people/settings?',
      '6 Single-Group Threats to Internal Validity: History, Maturation, Testing, Instrumentation, Mortality (Attrition), and Regression to the Mean → Solved by adding a Control Group!',
      'Multi-group & interactive threats: Selection Bias → Solved by Randomization; Experimenter Bias → Solved by Double-Blinding.',
    ],
    concepts: [
      {
        term: '(1) Statistical Conclusion Validity',
        tag: '4 Validities',
        definition: 'Are the statistical conclusions accurate, or could the finding just be random chance? Requires adequate sample size and proper statistical tests.',
        example: 'Testing a headache drug on only 6 people—even if all 6 improve, sample is too tiny to rule out chance.',
      },
      {
        term: '(2) Internal Validity',
        tag: '4 Validities',
        definition: 'Did the intervention/independent variable actually CAUSE the outcome, with no alternative explanations or confounders?',
        example: 'Experimental studies have much higher internal validity than observational studies.',
      },
      {
        term: 'History vs. Maturation Threats',
        tag: 'Internal Threats',
        definition: 'History = an external event occurs between pretest and posttest (e.g., kids watch a math TV/social-media show). Maturation = natural internal growth/aging over time.',
      },
      {
        term: 'Testing vs. Instrumentation Threats',
        tag: 'Internal Threats',
        definition: 'Testing = taking the pretest primes/changes participants’ behavior on the posttest. Instrumentation = the measuring tool, test difficulty, or observer’s grading leniency changes between pretest and posttest.',
      },
      {
        term: 'Mortality (Attrition) & Regression to the Mean',
        tag: 'Internal Threats',
        definition: 'Mortality = dropouts differ from completers (e.g., weakest math students quit, artificially inflating posttest average). Regression = selecting extreme scorers (bottom 10%) who naturally drift closer to average on retesting.',
      },
      {
        term: '(3) Construct Validity',
        tag: '4 Validities',
        definition: 'Does the tool/index actually measure the theoretical concept ("construct") claimed?',
        example: 'Claiming to measure full "ADHD" while only measuring short-term attention span.',
      },
      {
        term: '(4) External Validity',
        tag: '4 Validities',
        definition: 'Generalizability—can we apply the study’s conclusions outside the study to other people, places, and real-world settings? Boosted by large, representative samples and replication.',
        example: 'Polling fans entering a football stadium does NOT generalize to the whole public.',
      },
      {
        term: 'Reliability vs. Validity (Scale & Dartboard)',
        tag: 'Core Distinction',
        definition: 'Reliability = tightly clustered darts (reproducible readings). Validity = centered on the bullseye (true reality). Ideal research has BOTH High Reliability and High Validity.',
      },
    ],
    comparisons: [
      {
        title: 'Logical Validity vs. Research Validity',
        headers: ['Feature', 'Logical Validity', 'Research Validity'],
        rows: [
          ['Domain', 'Deductive arguments', 'Empirical scientific studies'],
          ['Focus', 'Structure of reasoning (Premises → Conclusion)', 'Real-world accuracy of results'],
          ['Depends On', 'Formal logical structure', 'Study design, sample size, measurement, bias control'],
          ['Real-World Truth Needed?', 'No ("All coffee drinkers fail; Sara drinks coffee → Sara fails" is logically valid!)', 'Yes — aims to represent actual reality'],
        ],
      },
      {
        title: 'Testing Threat vs. Instrumentation Threat (Exam Favorite!)',
        headers: ['Question', 'Testing Threat', 'Instrumentation Threat'],
        rows: [
          ['What Changes?', 'The participant changes because of taking the first test/observation', 'The test difficulty, rubric, instrument, or observer scoring criteria changes'],
          ['Slide Example', 'Students realize they are observed in Round 1 and raise hands more in Round 2', 'Observer counts only hand-raising in Round 1, then counts nodding/eye contact in Round 2'],
        ],
      },
    ],
    caseStudies: [
      {
        name: 'Artificial Food Coloring & ADHD (10-Child Lunch Study)',
        yearOrContext: 'Week 8 Full 4-Validity Audit Case',
        whatHappened:
          '10 children were randomly assigned to two groups (pretested on attention span): Group 1 ate fruits/veggies; Group 2 ate color-coated candies/cookies. Group 2’s posttest attention dropped, and authors concluded "food coloring provokes ADHD symptoms in people."',
        scientificLesson:
          'Statistical: n=10 is way too small + no statistical test reported. Internal: huge sugar confounder in candies/cookies + no blinding + unknown baseline equivalence. Construct: attention span ≠ full ADHD, and "children" ≠ "all people". External: 10 kids at one artificial lunch cannot generalize to real-world populations.',
      },
    ],
    examTraps: [
      'Trap: "Assigning my own Section 1 to the new teaching module and another instructor’s Section 2 as control is randomized." → False! That is selection/confounding bias (testing the instructor, not the module)—participants weren’t randomly assigned.',
      'Trap: Confusing 72, 72, 72 kg for a 70 kg person → That is HIGH reliability (consistent) and LOW validity (systematically off by +2 kg).',
    ],
    diagram: {
      kind: 'dartboard-validity',
      caption: 'Reliability (Consistency) vs. Validity (Accuracy) across the four Dartboard combinations',
    },
  },
  {
    id: 'lec-9',
    order: 6,
    code: 'LEC 09',
    shortTitle: 'Hypotheses & Scientific Distinctions',
    driveFileName: 'Lecture 9_Hypothesis and other distinctions_Fall 26.pdf',
    slideCount: 62,
    unit: 'methodology',
    unitLabel: 'Act II · Methods, Validity & Ethics',
    accentColor: 'teal',
    tldr:
      'Clarifies the building blocks of scientific investigation: how a testable, falsifiable Hypothesis generates a concrete Prediction ("If... then..."), how Facts, Laws (describe what happens), Theories (explain why it happens), and Beliefs (untestable) differ, and how Null (H₀) vs. Alternative (H₁) hypotheses pair with Independent, Dependent, and Controlled variables.',
    bigTakeaways: [
      'A hypothesis is a tentative, testable proposed explanation—it is a statement (an answer to a question), never a question itself.',
      '4 Criteria of a Good Scientific Hypothesis: (1) Testable / Falsifiable, (2) Measurable, (3) Objective (empirical, not a value judgment), and (4) Clear / Specific (reproducible).',
      'Theory vs. Law: Laws DESCRIBE a consistent pattern (often an equation, like g = 9.8 m/s² or p = mv); Theories EXPLAIN why & how the phenomenon occurs (e.g., General Relativity, Evolution by Natural Selection). Theories never "graduate" into laws!',
      'Scientists test hypotheses by trying to reject the Null Hypothesis (H₀: no effect/difference) in favor of the Alternative Hypothesis (H₁: real effect/difference).',
    ],
    concepts: [
      {
        term: 'Hypothesis vs. Prediction',
        tag: 'Core Distinction',
        definition: 'Hypothesis = proposed testable explanation ("Sunlight is necessary for seeds to grow"). Prediction = specific observable outcome deduced for an experiment ("Seeds in foil bags will grow shorter than uncovered seeds").',
      },
      {
        term: 'Good vs. Bad Hypotheses',
        tag: 'Falsifiability',
        definition: 'Bad hypotheses fail because they are value judgments ("Chocolate is better than vanilla"), untestable metaphysics ("Another universe we can have zero contact with"), or supernatural ("Garlic repels vampires").',
      },
      {
        term: 'Fact, Law, Theory, Belief',
        tag: 'Demarcation',
        definition: 'Fact: repeatedly confirmed observation (Earth is a sphere; dropped pencil falls). Law: rule/equation describing how nature behaves (F = -F, momentum = mv). Theory: broad, well-substantiated explanation (Natural Selection, General Relativity). Belief: not scientifically provable ("Some numbers are luckier", astrology, "Life has meaning").',
      },
      {
        term: 'Null (H₀) vs. Alternative (H₁) Hypothesis',
        tag: 'Hypothesis Testing',
        definition: 'H₀: No difference, effect, or relationship exists (what scientists try to disprove/reject). H₁: A real relationship, difference, or effect exists.',
      },
      {
        term: 'Independent, Dependent & Controlled Variables',
        tag: 'Experimental Setup',
        definition: 'Independent (IV) = manipulated cause (e.g., grams of fertilizer). Dependent (DV) = measured responding outcome (plant height & leaf count). Controlled variables = kept constant across all groups (pot size, soil, water, light). Control group = baseline receiving 0 fertilizer.',
      },
    ],
    comparisons: [
      {
        title: 'Hypothesis vs. Fact vs. Theory vs. Law vs. Belief',
        headers: ['Category', 'Role in Science', 'Slide Examples'],
        rows: [
          ['Hypothesis', 'Tentative, falsifiable starting explanation to be tested', '"Watering plants daily makes them grow faster"'],
          ['Fact', 'Basic observation confirmed repeatedly (still open to revision, e.g., Pluto/ulcers)', '"Matter is composed of atoms"; "Earth is a sphere"; "Fossils change over time"'],
          ['Law', 'Describes WHAT nature reliably does under set conditions (often mathematical)', 'Newton’s 3rd Law (equal & opposite reaction); Momentum = mass × velocity'],
          ['Theory', 'Well-substantiated framework explaining WHY & HOW phenomena work', 'Evolution by natural selection; Einstein’s General Relativity'],
          ['Belief', 'Statement outside empirical falsifiability (values, luck, supernatural)', '"Lucky numbers"; "Planets cause human behavior"; "Chocolate > vanilla"'],
        ],
      },
    ],
    caseStudies: [
      {
        name: 'The Broken Toaster Troubleshooting Loop',
        yearOrContext: 'Everyday Scientific Method Walkthrough',
        whatHappened:
          'Observation: Toaster won’t toast → Question: Why? → Hypothesis: Outlet is broken → Prediction: Plugging into another outlet will make it work → Experiment & Iteration.',
        scientificLesson:
          'If the new outlet works, the hypothesis is supported (not "proven forever"); if it still fails, reject the hypothesis and propose a new one (e.g., broken internal wire).',
      },
      {
        name: 'Evolution of "Smoking Causes Premature Death" (1950s → Today)',
        yearOrContext: 'Historical Shift of Scientific Claims',
        whatHappened:
          'Started in the 1950s as a contested hypothesis generating falsifiable predictions (higher smoker mortality, dose-response curve, risk drop after quitting).',
        scientificLesson:
          'Shows what would have falsified it (equal mortality, no dose-response) and how overwhelming convergent evidence elevates a hypothesis into established scientific knowledge.',
      },
    ],
    examTraps: [
      'Trap: "Once a theory gets enough proof, it becomes a Law." → NEVER! Laws describe what happens; Theories explain why it happens.',
      'Trap: Calling "Our universe is surrounded by another universe with which we can have zero contact" a scientific hypothesis → It is NOT a valid scientific hypothesis because it is unfalsifiable.',
    ],
  },
  {
    id: 'wk-9',
    order: 7,
    code: 'WK 09',
    shortTitle: 'Bioethics, Morals vs. Ethics & Nuremberg Code',
    driveFileName: 'Week 9_Bioethics_FALL 2026 FINAL.pdf',
    slideCount: 52,
    unit: 'methodology',
    unitLabel: 'Act II · Methods, Validity & Ethics',
    accentColor: 'teal',
    tldr:
      'Separates personal Morals (internal, subjective compass) from societal/professional Ethics (external shared rules), clarifies five things Ethics is NOT, introduces the 5 Ethical Decision Frameworks, and anchors research ethics in the Tuskegee Syphilis Study and the 10-point Nuremberg Code (1947).',
    bigTakeaways: [
      'Morals = personal, internal, shaped by upbringing/religion. Ethics = external, public/professional codes governing shared conduct. Morals and ethics can conflict!',
      '5 Things Ethics is NOT: NOT feelings, NOT religion, NOT simply following the law (slavery was legal!), NOT culturally accepted norms (e.g., child marriage, "wasta"), and NOT science ("can clone ≠ should clone").',
      '5 Ethical Frameworks: Utilitarian (greatest net good for majority), Rights (dignity & autonomy—never treat humans as mere means), Fairness/Justice (equal rules, no favoritism), Common Good (shared community conditions for ALL), and Virtue (acting as your best character).',
      'Tuskegee & Nazi atrocities proved scientific curiosity never overrides human rights, establishing Voluntary Informed Consent (#1 of Nuremberg Code) and the right to withdraw at any time.',
    ],
    concepts: [
      {
        term: 'Morals vs. Ethics Conflicts',
        tag: 'Core Distinction',
        definition: 'Moral but Unethical: A defense lawyer telling the judge their client is guilty (violates professional attorney-client ethics). Ethical within a group code but Immoral: Mafia Omertà code of silence, or firing loyal staff without warning under corporate rules.',
      },
      {
        term: 'Utilitarian Approach (Beneficence & Non-Maleficence)',
        tag: '5 Approaches',
        definition: 'Consequence-driven: choose the action producing the greatest good (and least harm) for the greatest number—even if a minority (e.g., 10%) faces trade-off harm.',
        example: 'Stopping HD Netflix on shared campus Wi-Fi so classmates can use Zoom.',
      },
      {
        term: 'Rights Approach (Autonomy)',
        tag: '5 Approaches',
        definition: 'Protects human dignity, free choice, truth, and privacy; people are ends in themselves, never mere tools.',
        example: 'Refusing to read someone’s private DMs or experimenting without informed consent.',
      },
      {
        term: 'Fairness / Justice Approach',
        tag: '5 Approaches',
        definition: 'Treat equals equally under the same defensible standard without bias, favoritism, or "wasta".',
        example: 'Punishing two plagiarizing students identically regardless of family connections.',
      },
      {
        term: 'Common Good vs. Virtue Approach',
        tag: '5 Approaches',
        definition: 'Common Good = maintaining shared systems/conditions that benefit EVERYONE in the community (clean air laws, public health, recycling). Virtue = habits of ideal character ("What kind of person do I become?"—returning a lost phone when nobody is watching).',
      },
      {
        term: 'The 10-Point Nuremberg Code (1947)',
        tag: 'Research Law',
        definition: 'Drafted after the Nuremberg Doctors’ Trial: (1) Voluntary consent is absolutely essential, (2) fruitful societal good, (3) prior animal/disease knowledge, (4) avoid unnecessary suffering, (5) no a priori death/disabling injury risk, (6) risk ≤ humanitarian value, (7) proper protection, (8) qualified scientists only, (9) subject can quit anytime, (10) scientist must terminate if injury/death threatens.',
      },
    ],
    comparisons: [
      {
        title: 'Utilitarian Approach vs. Common Good Approach',
        headers: ['Dimension', 'Utilitarian Approach', 'Common Good Approach'],
        rows: [
          ['Core Question', '"What produces the greatest net good for the greatest number?"', '"What strengthens shared systems & welfare for everyone together?"'],
          ['Majority vs. All', 'Accepts harming 10% if 90% gain huge net benefit', 'Focuses on interdependent conditions (clean air, public safety, healthcare) serving ALL members'],
          ['Slide Example', 'Bandwidth trade-offs / ethical warfare cost-benefit', 'Clean air regulations, campus recycling, public health masking'],
        ],
      },
    ],
    caseStudies: [
      {
        name: 'Tuskegee Study of Untreated Syphilis (1932–1972)',
        yearOrContext: 'Macon County, Alabama · 600 Black Men',
        whatHappened:
          'Naturalistic observation tracking untreated syphilis in 399 infected Black men (+ 201 controls). Men were never given informed consent, were told they were treated for "bad blood" (given meals & burial insurance), and were denied penicillin even after 1943 when it became the proven cure.',
        scientificLesson:
          'Violated autonomy/informed consent (Rights), beneficence/non-maleficence (Utilitarian), and racial justice (Fairness) for 40 years until halted in 1972.',
      },
      {
        name: 'Nazi Concentration Camp Experiments & Nuremberg Trials (1945–1949)',
        yearOrContext: 'WWII Medical Atrocities → 1947 Nuremberg Code',
        whatHappened:
          'Prisoners were forced into freezing water (-6°C), unanesthetized bone/muscle/nerve transplants, and deliberate battlefield wound infections with wood shavings and ground glass to test sulfonamide.',
        scientificLesson:
          'Showed that state legality/authority does not equal ethics, birthing the 10-point Nuremberg Code for all human experimentation.',
      },
    ],
    examTraps: [
      'Trap: "If an action is legal or culturally normal in a society, it is ethical." → False! Slavery and child marriage prove law and culture can be ethically blind.',
      'Trap: Confusing Utilitarian with Common Good → Look for whether a trade-off harms a minority for total net utility (Utilitarian) vs. building shared community infrastructure/public health for everyone (Common Good).',
    ],
  },
  {
    id: 'lec-10',
    order: 8,
    code: 'LEC 10',
    shortTitle: 'Research Methods & Study Design',
    driveFileName: 'Lecture 10_Research methods and study design_Fall 26.pdf',
    slideCount: 50,
    unit: 'methodology',
    unitLabel: 'Act II · Methods, Validity & Ethics',
    accentColor: 'teal',
    tldr:
      'Maps the full toolkit for testing hypotheses: Experimental designs (RCTs & Quasi-experiments that manipulate an IV) versus Observational designs (Descriptive: Naturalistic, Case Study, Cross-Sectional; Analytical: Cohort vs. Case-Control), plus Surveys, Correlation vs. Causation, Confounders vs. Control Variables, Randomization, Blinding, and Placebos.',
    bigTakeaways: [
      'Experimental RCTs are the "gold standard" for proving cause-and-effect, EXCEPT when manipulating the exposure (like child abuse, smoking, or toxic chemicals) is unethical or impractical—then we MUST use observational studies!',
      'Cohort vs. Case-Control: Cohort starts with EXPOSURE (smokers vs. non-smokers) and follows forward over time to see who gets the outcome. Case-Control starts with OUTCOME (lung cancer patients vs. healthy controls) and looks backward (retrospective) at past exposure.',
      'Cross-Sectional = "snapshot in time" measuring exposure & outcome simultaneously (prevalence). Surveys are a data-collection TOOL, not a study design!',
      'Correlation ≠ Causation: Sleeping with shoes on correlates with morning headaches because of a Confounder (drinking alcohol the night before) linked to BOTH variables.',
    ],
    concepts: [
      {
        term: 'Randomized Controlled Trial (RCT) vs. Quasi-Experimental',
        tag: 'Experimental',
        definition: 'Both manipulate an independent variable, but RCTs assign participants randomly to experimental vs. control groups (eliminating selection bias), whereas Quasi-experiments lack full randomization.',
      },
      {
        term: 'Naturalistic Observation & Case Study',
        tag: 'Descriptive Observational',
        definition: 'Naturalistic: observing real-world behavior without interference (realistic, affordable, but observer bias & zero causation). Case Study: deep multi-tool investigation of 1 person or rare condition (e.g., freshman Omar’s daytime sleepiness).',
      },
      {
        term: 'Cross-Sectional Study',
        tag: 'Descriptive Observational',
        definition: 'Measures exposure and outcome at a single snapshot in time (e.g., surveying 200 students on daily screen time vs. Perceived Stress Scale score). Fast, shows association/prevalence, cannot establish temporal causation.',
      },
      {
        term: 'Cohort Study vs. Case-Control Study',
        tag: 'Analytical Observational',
        definition: 'Cohort (longitudinal): group by Exposure → track forward for Outcome. Case-Control (retrospective): group by Outcome (Cases with disease vs. Controls without) → look back at past records/recall for Exposure.',
      },
      {
        term: 'Systematic Review & Meta-Analysis',
        tag: 'Evidence Synthesis',
        definition: 'Systematic Review = structured, predefined synthesis of all relevant studies on a question. Meta-Analysis = statistically pooling results from multiple studies to estimate overall effect & significance.',
      },
      {
        term: 'Confounder vs. Control Variable',
        tag: 'Exam Distinction',
        definition: 'Control variable = anything held constant in an experiment as a precaution (pot size, sunlight). Confounder = a third variable actually linked to BOTH the IV and DV that creates a fake association (e.g., Smoking in Coffee → Heart Disease). "Not all control variables are confounders, but all recognized confounders must be controlled for."',
      },
      {
        term: 'Single-Blind, Double-Blind & Placebo Effect',
        tag: 'Bias Control',
        definition: 'Placebo = inactive treatment (sugar pill) testing whether real treatment beats expectation. Single-blind = participant doesn’t know group. Double-blind = neither participant nor outcome-measuring investigator knows group.',
      },
      {
        term: 'Survey Question Pitfalls',
        tag: 'Data Tool',
        definition: 'Avoid leading questions, emotionally loaded words ("disgusting habit"), technical jargon, and double negatives ("Are you against not having smoking...?").',
      },
    ],
    comparisons: [
      {
        title: 'Case-Control Study vs. Cohort Study (High-Yield Exam Table)',
        headers: ['Feature', 'Case-Control Study', 'Cohort Study'],
        rows: [
          ['Starting Point', 'Starts with OUTCOME (Cases with disease vs. Controls without)', 'Starts with EXPOSURE (Exposed vs. Unexposed)'],
          ['Direction in Time', 'Retrospective (looks backward at history/recall)', 'Follows over time (prospective/longitudinal)'],
          ['Best For', 'Rare diseases or harms that take decades (e.g., nail polish/noodles & cancer)', 'Tracking multiple outcomes of an exposure over years'],
          ['Slide Example', 'Compare lung cancer patients vs. healthy controls on past smoking', 'Track smokers vs. non-smokers for 20 years to see who develops cancer'],
        ],
      },
    ],
    caseStudies: [
      {
        name: 'The "Monster Study" (1939 Iowa Orphanage Stuttering Experiment)',
        yearOrContext: 'Dr. Wendell Johnson & Mary Tudor · 22 Orphans',
        whatHappened:
          'To test if stuttering is learned via negative reinforcement, 22 orphans (some fluent, as young as 5) were split into a praised "normal" group and a belittled "stutterer" group ("Don’t ever speak unless you can do it right"). Criticized fluent children developed lasting speech anxiety and withdrawal; survivors won a >$1M settlement against Univ. of Iowa.',
        scientificLesson:
          'Proves why experimental manipulation has strict ethical limits—harmful exposures (like child abuse or inducing trauma) cannot be tested with RCTs and must be studied observationally.',
      },
      {
        name: 'Cholesterol, Blood Pressure, Cigarettes & Lung Capacity (FVC) Table',
        yearOrContext: 'Lecture 10 Correlation Direction Drill',
        whatHappened:
          'As cigarettes/day rose (20 → 50), cholesterol (150 → 180) and systolic BP (110 → 125) rose, while Forced Vital Capacity FVC dropped (3.5L → 2.5L).',
        scientificLesson:
          'Positive correlation = variables move in the SAME direction (cigarettes & BP). Negative correlation = variables move in OPPOSITE directions (cigarettes & lung FVC).',
      },
    ],
    examTraps: [
      'Trap: Recommending an RCT to test "Does nail polish cause cancer?" or "Does child abuse cause adult crime?" → Unethical! Choose a Case-Control or Cohort observational study instead (whereas "Does L’Oréal cream whiten skin in 2 weeks?" or "Blue-light glasses improve sleep?" CAN use an RCT!).',
      'Trap: Calling a Survey a "study design" → The slide explicitly highlights: a survey is a data-collection TOOL (often used inside cross-sectional descriptive studies), not a study type itself.',
    ],
  },
];
