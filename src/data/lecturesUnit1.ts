import type { CourseFile } from '../types/study';

export const LECTURES_UNIT_1: CourseFile[] = [
  {
    id: 'lec-2',
    order: 1,
    code: 'LEC 02',
    shortTitle: 'Pillars of Scientific Thinking',
    driveFileName: 'Lecture 2_Pillars of ST_Fall 2026_FINAL.pdf',
    slideCount: 71,
    unit: 'foundations',
    unitLabel: 'Act I · Logic & Foundations',
    accentColor: 'cobalt',
    tldr:
      'Humans are flawed data-gatherers prone to perceptual illusions and cognitive biases, so unguided intuition, tenacity, and authority often mislead us. Science builds reliable—yet always tentative—knowledge on three pillars: Empiricism (sensory/experimental evidence), Rationalism (logical reasoning), and Skepticism (suspending judgment until evidence holds up).',
    bigTakeaways: [
      'Scientific truths are tentative, never absolute: durable and reliable, yet always open to revision when better evidence arrives.',
      'Science vs. Engineering: Science seeks to understand how the natural world works; Engineering applies that understanding to design and build practical solutions.',
      'Science cannot answer moral ("what ought we do?"), life-purpose, aesthetic, personal-preference, or untestable supernatural questions.',
      'Combining Rationalism + Empiricism + Skepticism protects us from fooling ourselves ("you are the easiest person to fool" — Richard Feynman).',
    ],
    concepts: [
      {
        term: 'Intuition',
        tag: 'Non-Scientific Way',
        definition: 'Believing what "feels" true via immediate, instinctual gut hunches without conscious reasoning or evidence.',
        example: 'Instantly trusting a stranger upon meeting them with zero evidence.',
      },
      {
        term: 'Common Sense',
        tag: 'Non-Scientific Way',
        definition: 'Shared, everyday practical knowledge acquired without formal training or systematic testing.',
        example: 'Seeing dark clouds and grabbing an umbrella, or knowing your mother is older than you.',
      },
      {
        term: 'Tenacity',
        tag: 'Non-Scientific Way',
        definition: 'Clinging to a belief out of habit or superstition even when scientific evidence disproves it.',
        example: 'Believing cracking knuckles causes arthritis or waiting 30 minutes after eating before swimming.',
      },
      {
        term: 'Authority & Experience',
        tag: 'Non-Scientific Way',
        definition: 'Accepting claims simply because a respected figure stated them (Authority) or from raw personal sensory encounters (Experience, e.g., touching fire). Unquestioned authority can lead to catastrophe.',
      },
      {
        term: 'Skepticism',
        tag: 'Core Pillar',
        definition: 'Suspending judgment (the opposite of jumping to conclusions), questioning claims systematically, and rejecting assertions lacking sufficient evidence.',
        example: 'Descartes’ "basket of apples" method of doubt ("Cogito ergo sum")—temporarily doubting sensory beliefs to filter out rotten ones.',
      },
      {
        term: 'Empiricism (John Locke)',
        tag: 'Core Pillar',
        definition: 'Knowledge comes a posteriori ("clean slate") through sensory observation, measurement, and experimentation.',
        example: 'Limitations: senses can be fooled by optical illusions, cannot observe everything directly, cannot ethically test harmful hypotheses, and struggles alone to predict the future.',
      },
      {
        term: 'Rationalism (René Descartes)',
        tag: 'Core Pillar',
        definition: 'Knowledge comes a priori (innate ideas / pure intellect) by reasoning logically from general principles (e.g., mathematics, deducing Earth’s rotation).',
        example: 'Limitations: flawed starting assumptions produce flawed conclusions (e.g., classical physics assuming absolute time/space before Einstein), and pure theory can oversimplify messy human behavior.',
      },
      {
        term: 'Cognitive Bias & Availability Heuristic',
        tag: 'Human Error',
        definition: 'Systematic deviations from rationality. Availability Heuristic = judging probability by how easily dramatic examples pop into memory.',
        example: 'Thinking police work is more dangerous than logging (or fearing shark attacks) because media coverage makes police danger easier to recall.',
      },
    ],
    comparisons: [
      {
        title: 'Empiricism vs. Rationalism',
        headers: ['Dimension', 'Empiricism (Locke)', 'Rationalism (Descartes)'],
        rows: [
          ['Primary Source', 'Sensory experience & experiments', 'Reason, logic & intellect'],
          ['Starting Mind', 'Clean slate (tabula rasa)', 'Innate ideas & existing principles'],
          ['Knowledge Type', 'A posteriori (after experience)', 'A priori (prior to sensory experience)'],
          ['Key Limitation', 'Perceptual illusions; unobservable phenomena', 'Wrong starting assumptions = wrong conclusions; untestable models'],
          ['Shared Trait', 'Both are philosophical theories of knowledge that rely on Skepticism', 'Both work together inside the modern Scientific Method'],
        ],
      },
    ],
    caseStudies: [
      {
        name: 'Clever Hans ("Berlin’s Wonderful Horse")',
        yearOrContext: '1900–1907 · Wilhelm von Osten & Prof. Oscar Pfungst',
        whatHappened:
          'Hans appeared to solve math and identify colors by tapping/pointing. In 1907, Pfungst tested Hans in a tent by varying distance, fitting blinkers, and using questioners who did NOT know the answers.',
        scientificLesson:
          'Hans only succeeded when the questioner knew the answer AND Hans could see their subtle unconscious posture/facial cues ("Clever Hans Effect"). This is why clinical trials require double-blinding.',
      },
      {
        name: 'WTC Rooftop Tourist Viral Photo ("Fact or Hoax")',
        yearOrContext: 'Dr. Fady Michel Exercise',
        whatHappened:
          'A viral photo claimed to come from a camera in WTC rubble showing a tourist posing as a plane approached.',
        scientificLesson:
          'Pure rationalism ("wouldn’t he hear the plane?") can be debated, whereas empirical checks—wrong time/weather, wrong plane model/airline, wrong approach direction—decisively prove it is a hoax.',
      },
    ],
    examTraps: [
      'Trap: "Science proves absolute, eternal truths." → False! Scientific knowledge is always tentative and open to revision.',
      'Trap: "Accidental discoveries (like Fleming’s penicillin mold) invalidate science." → False! Not every discovery begins with a planned question, though systematic testing follows.',
      'Trap: Confusing single-blind with the Clever Hans fix → Single-blinding hides treatment from the subject only; stopping experimenter cues requires double-blinding.',
    ],
  },
  {
    id: 'lec-4',
    order: 2,
    code: 'LEC 04',
    shortTitle: 'Types of Logical Reasoning',
    driveFileName: 'Lecture 4_Types of Reasoning_Fall 2026_FINAL.pdf',
    slideCount: 51,
    unit: 'foundations',
    unitLabel: 'Act I · Logic & Foundations',
    accentColor: 'cobalt',
    tldr:
      'An argument consists of one or more premises supporting one and only one conclusion. Scientists move in three directions: Induction (many observations → probable general pattern), Abduction (incomplete/puzzling clues → most plausible explanation/hypothesis), and Deduction (general rule/theory → certain specific prediction to test).',
    bigTakeaways: [
      'Induction finds patterns ("What usually happens?" → Probable general rule).',
      'Abduction proposes explanations ("What best explains this puzzling clue?" → Plausible testable hypothesis).',
      'Deduction tests rules ("If this theory is true, what must we observe?" → Certain prediction given true premises).',
      'Demarcation insight: Pseudoscience stops at abduction ("this explains my experience") or anecdotal induction ("many people report this"), whereas real science moves to deductive predictions and rigorous testing.',
    ],
    concepts: [
      {
        term: 'Logical Argument',
        tag: 'Core Structure',
        definition: 'A group of statements with at least one premise (reason/support that is true or false) and ONE and only one conclusion (what the arguer wants you to believe).',
      },
      {
        term: 'Deductive Reasoning (Top-Down)',
        tag: 'Certainty',
        definition: 'Moves from a general rule/principle to a specific conclusion. If the premises are true, it is IMPOSSIBLE for the conclusion to be false. Conclusion adds no new information beyond premises.',
        example: '"All dolphins are mammals; all mammals have kidneys; therefore, all dolphins have kidneys."',
      },
      {
        term: 'Inductive Reasoning (Bottom-Up)',
        tag: 'Probability',
        definition: 'Moves from repeated specific observations to a broad generalization. Even if all premises are true, the conclusion is probable, NOT guaranteed, because it introduces new unproven scope.',
        example: '"The first 3 coins pulled from the bag are pennies → All coins in the bag are pennies" (or Darwin observing trait survival patterns).',
      },
      {
        term: 'Abductive Reasoning (Best Guess)',
        tag: 'Plausibility',
        definition: 'Starts with incomplete clues or a puzzling observation and infers the likeliest explanation (a testable hypothesis).',
        example: 'Walking into a kitchen with broken glass and spilled water and inferring the cat knocked the glass off the counter; or a doctor diagnosing flu from fever + cough.',
      },
      {
        term: 'Probable vs. Plausible',
        tag: 'Key Distinction',
        definition: 'Probable (Induction) = likely true based on frequency/how often a pattern repeats. Plausible (Abduction) = could be true based on how well a mechanism/story makes sense of clues.',
      },
    ],
    comparisons: [
      {
        title: 'Deduction vs. Induction vs. Abduction',
        headers: ['Feature', 'Deduction', 'Induction', 'Abduction'],
        rows: [
          ['Direction / Starts With', 'Top-down: General rule or theory', 'Bottom-up: Repeated observations', 'Incomplete clues / puzzling situation'],
          ['Core Question', 'What should we observe if true?', 'What is the pattern / what usually happens?', 'What is the most likely explanation?'],
          ['Output in Science', 'Specific testable prediction', 'General principle or pattern', 'Testable hypothesis (best guess)'],
          ['Strength of Conclusion', 'Certainty (if premises are true)', 'Probable (based on frequency)', 'Plausible (based on explanatory fit)'],
          ['Slide Example', 'Leave by 9:30 for a 10:00 dentist 30 min away', 'Last 10 TikTok trends faded in <1 month → most do', 'Trends cycle faster lately → TikTok probably changed its algorithm'],
        ],
      },
    ],
    caseStudies: [
      {
        name: 'The Texas Woman — Helene Hadsell ("Contest Queen")',
        yearOrContext: 'Law of Attraction Reflection Case',
        whatHappened:
          'Helene Hadsell won 5,000+ contests (homes, cars, trips) and claimed manifestation / the "Law of Attraction" caused every win rather than luck.',
        scientificLesson:
          'Law of Attraction is pseudoscience: unfalsifiable, relies on anecdotal success stories while ignoring millions who "manifest" and lose (survivorship bias) plus practical confounders (entering thousands of contests strategically).',
      },
    ],
    examTraps: [
      'Trap: Confusing Induction vs. Abduction on TikTok/Exercise examples! Remember: "Surveys & studies show exercisers have better mood → exercisers have better mental health" = INDUCTION (summarizing a pattern). "Exercise improves mood + cortisol causes anxiety → exercise may reduce stress hormones" = ABDUCTION (proposing an underlying causal mechanism).',
      'Trap: Thinking "anecdotal evidence" ("My friend and I got an A with Prof. X, so you will too") is deductive → It is weak INDUCTIVE reasoning from a tiny sample.',
    ],
  },
  {
    id: 'lec-6',
    order: 3,
    code: 'LEC 06',
    shortTitle: 'Validity, Logical Fallacies, Inferences & Assumptions',
    driveFileName: 'Lecture 6_Logical fallacies and Inferences and assumptions-FALL 26.pdf',
    slideCount: 50,
    unit: 'foundations',
    unitLabel: 'Act I · Logic & Foundations',
    accentColor: 'cobalt',
    tldr:
      'Evaluates whether premises actually prove a conclusion: distinguishes Valid vs. Sound deductive forms (catching Affirming the Consequent), catalogs 14 classic logical fallacies, and unpacks the Observation → Hidden Assumption → Inference chain using the "Take It Away Test" and alternative causal explanations.',
    bigTakeaways: [
      'Logical Validity = correct deductive form (if premises were true, conclusion must follow). Soundness = Valid form + ALL premises are actually true in reality.',
      'Affirming the Consequent ("If P then Q; Q; therefore P") is ALWAYS logically INVALID (e.g., wet ground doesn’t prove rain).',
      'Observation → Assumption (hidden unverified bridge our brain adds) → Inference (interpretation based on evidence).',
      'To find a required assumption, apply the "Take It Away Test": negate the assumption—if the argument collapses, that assumption was essential! To weaken a causal argument, supply an alternative explanation.',
    ],
    concepts: [
      {
        term: 'Modus Ponens vs. Affirming the Consequent',
        tag: 'Formal Logic',
        definition: 'Valid: "If P then Q; P; therefore Q." Invalid Fallacy: "If P then Q; Q; therefore P" (e.g., "If it’s a dog, it’s an animal; it’s an animal → it’s a dog" — could be a cat!).',
      },
      {
        term: 'Valid vs. Sound Argument',
        tag: 'Formal Logic',
        definition: '"All spiders are elephants; no elephants are animals; therefore no spiders are animals" is VALID (form: All A are B, No B are C → No A are C) yet UNSOUND because its premises are false.',
      },
      {
        term: 'Ad Hominem / Ad Populum / Appeal to Authority',
        tag: 'Fallacies (Source/Crowd)',
        definition: 'Ad Hominem: attacking the speaker ("Sara failed math so climate change isn’t real"). Ad Populum: true because popular ("Everyone on TikTok says this diet works"). Authority: citing non-experts ("A famous actor says this diet prevents cancer").',
      },
      {
        term: 'Appeal to Flattery, Pity & Ignorance',
        tag: 'Fallacies (Emotion/Proof)',
        definition: 'Flattery ("brown nose"): complimenting prof for an extension. Pity: asking for an A due to a tough week. Ignorance: "No one proved aliens don’t exist, so they’re real" (shifts burden of proof; absence of evidence ≠ evidence of absence).',
      },
      {
        term: 'Hasty Generalization, Post Hoc & Slippery Slope',
        tag: 'Fallacies (Causal/Sample)',
        definition: 'Hasty Gen: judging whole city from 2 rude people. Post Hoc: "B happened after A, so A caused B" (lucky socks → A grade). Slippery Slope: "Allow 1 quiz retake → education system collapses."',
      },
      {
        term: 'False Dichotomy, Circular Reasoning, Straw Man, Weak Analogy & Red Herring',
        tag: 'Fallacies (Distortion)',
        definition: 'False Dichotomy: reducing many options to 2 ("support policy or hate students"). Begging Question/Circular: restating claim as premise. Straw Man: exaggerating opponent ("stricter social media rules" → "ban the internet!"). Weak Analogy: guns vs. cars. Red Herring: irrelevant distraction (answering AI policy question with tuition stress).',
      },
      {
        term: 'Inference vs. Implicit Assumption',
        tag: 'Critical Reading',
        definition: 'Good inference stays within the evidence (wet street + umbrellas → "it probably rained recently", NOT "it rained for 3 hours"). Assumption is the unstated premise taken for granted without verification.',
        example: '"Ms. Maya: Fewer students do assigned work → students are lazier." Required assumption: completing assigned work is a good indicator of laziness.',
      },
    ],
    comparisons: [
      {
        title: 'Required Assumption vs. Weakening (Alternative Explanation)',
        headers: ['Question Type', 'What You Look For', 'Slide Example'],
        rows: [
          [
            'Hidden / Required Assumption',
            'Unstated link needed for Premise → Conclusion. Fails if negated ("Take It Away Test"). Avoid extreme words like "stop completely" or "guarantees".',
            '"Tax sugary drinks to cut obesity" assumes high sugar consumption contributes to obesity (NOT that people will completely stop drinking them).',
          ],
          [
            'Most Weakens the Argument',
            'An alternative causal explanation or third factor showing the effect could happen WITHOUT the proposed cause.',
            'Hardest-to-easiest test student scored worse → weakened if that student already had a lower GPA. Tonsillectomy patients live normally → weakened if another organ takes over tonsil function.',
          ],
        ],
      },
    ],
    caseStudies: [
      {
        name: 'Bill & Monica in the Victorian Mansion',
        yearOrContext: 'Implicit Assumption Riddle',
        whatHappened:
          'Open window after a thunderstorm; Bill and Monica lie dead on the floor surrounded by water and broken glass.',
        scientificLesson:
          'Most listeners imagine a murder mystery because their brain silently assumes Bill and Monica are humans—they were goldfish whose bowl blew off the table.',
      },
    ],
    examTraps: [
      'Trap: Picking overly extreme assumptions! For "Tax sugary drinks to reduce obesity," "People will STOP drinking sugary drinks" is WRONG (too strong—reducing ≠ stopping).',
      'Trap: Picking an alternative explanation when asked for a required assumption! On Ms. Maya’s engineering students question, "Students are busy job-hunting" weakens her claim—it is NOT an assumption her argument depends on.',
    ],
  },
  {
    id: 'lec-7',
    order: 4,
    code: 'LEC 07',
    shortTitle: 'Argument Mapping (Independent, Linked & Mixed)',
    driveFileName: 'Lecture 7_Argument mapping-Fall 2026.pdf',
    slideCount: 25,
    unit: 'foundations',
    unitLabel: 'Act I · Logic & Foundations',
    accentColor: 'cobalt',
    tldr:
      'Argument maps visually diagram how premises support a conclusion. Independent premises each offer a standalone line of support (separate arrows), Interdependent/Linked premises must combine like puzzle pieces to work (joined into a single arrow), and Mixed arguments contain both.',
    bigTakeaways: [
      'Conclusion position varies: it can appear at the end ("Therefore, exercise is beneficial...") OR in the very first sentence ("Rail travel makes a lot more sense than short-range flights...").',
      'Test for Independent Premises: "If I delete this premise, does the remaining premise still directly support the conclusion on its own?" → Yes = Independent.',
      'Test for Interdependent (Linked) Premises: "Does this premise need a partner premise to connect to the conclusion?" → Yes = Linked (`P1 & P2 → C`).',
      'Mixed arguments combine a linked cluster (`P1 & P2 & P3`) with one or more separate independent premises (`P4`) pointing to the same conclusion.',
    ],
    concepts: [
      {
        term: 'Independent Premises',
        tag: 'Separate Arrows',
        definition: 'Each premise provides a distinct, standalone reason for the conclusion. Removing one does not break the others.',
        example: 'Exercise (P1) strengthens the heart, (P2) burns calories for healthy weight, and (P3) releases endorphins for mood → (C) Exercise benefits overall health.',
      },
      {
        term: 'Interdependent (Linked) Premises',
        tag: 'Single Combined Arrow',
        definition: 'Premises that work together as a single unit; omitting or falsifying one breaks that line of reasoning.',
        example: '(P1) Train leaves at 4:24 + (P2) Station trip takes up to 40 min + (P3) It is 3:30 now → (C) We must leave within 10 minutes.',
      },
      {
        term: 'Mixed Argument Map',
        tag: 'Hybrid Structure',
        definition: 'Combines linked premises (which jointly establish one point) alongside separate independent premises.',
        example: 'Sara & Laptop: [P1: Only Sara & I had access + P2: I didn’t install game + P3: New game appeared] (linked) + [P4: Last week Sara installed a program without asking] (independent) → C: Sara cannot be trusted with my laptop.',
      },
    ],
    comparisons: [
      {
        title: 'Independent vs. Interdependent (Linked) Premises',
        headers: ['Feature', 'Independent Premises', 'Interdependent (Linked) Premises'],
        rows: [
          ['Visual Map', 'Separate arrows: P1 → C, P2 → C, P3 → C', 'Joined with + / & into ONE arrow: (P1 & P2) → C'],
          ['Diagnostic Question', '"Does this reason support C on its own?"', '"What partner premise does this reason need?"'],
          ['Effect of Removing One', 'Other lines of support remain intact', 'That entire line of reasoning collapses or weakens sharply'],
          ['Slide Example', 'Rail vs. Short Flights (emissions, less stress, city-center arrival)', 'Sugary Drink Tax: P1 (sugar harms health) & P2 (higher prices cut consumption) must pair together!'],
        ],
      },
    ],
    caseStudies: [
      {
        name: 'Sugary Drink Tax 4-Premise Map',
        yearOrContext: 'Lecture 7 Capstone Exercise',
        whatHappened:
          'Conclusion: Governments should tax sugary drinks to improve public health. Supported by P1 (sugar causes obesity/disease), P2 (higher prices cut consumption), P3 (tax revenue funds health programs), P4 (low-income groups benefit most).',
        scientificLesson:
          'P1 and P2 are INTERDEPENDENT (price cuts consumption only improves health if sugary drinks actually harm health!), while P3 (funding programs) adds another supporting branch.',
      },
    ],
    examTraps: [
      'Trap: Assuming the last sentence is always the conclusion → Always ask "What is the author trying to convince me of?" (In the rail-travel and sugary-drink passages, Sentence 1 is the conclusion!).',
      'Trap: Treating University Tuition Budget premises (rely on tuition + gov funding shrinking + student demand rising → tuition will rise) as independent → On the slides, all 3 combine interdependently to build the case.',
    ],
    diagram: {
      kind: 'arg-map-mixed',
      caption: 'Visual comparison of Independent, Interdependent (Linked), and Mixed Argument Maps from Lecture 7',
    },
  },
];
