import type { QuizQuestion } from '../types/study';

export const QUIZZES_UNIT_1: QuizQuestion[] = [
  // LEC 02 — Pillars of ST (6 Qs)
  {
    id: 'q-lec2-1',
    fileId: 'lec-2',
    unit: 'foundations',
    pillar: 'logic-foundations',
    prompt:
      'Your uncle insists that cracking your knuckles causes arthritis because "everyone in our family has always known that," even after you show him peer-reviewed studies proving no link. Which non-scientific method of acquiring knowledge is he relying on?',
    options: ['Intuition', 'Tenacity', 'Empiricism', 'Rationalism'],
    correctIndex: 1,
    explanation:
      'Tenacity is holding onto a belief as true out of habit, tradition, or superstition even when empirical evidence directly contradicts it (slides specifically cite knuckle-cracking and waiting 30 minutes to swim after eating).',
  },
  {
    id: 'q-lec2-2',
    fileId: 'lec-2',
    unit: 'foundations',
    pillar: 'logic-foundations',
    prompt:
      'Which statement accurately reflects how science treats "truth" according to Lecture 2?',
    options: [
      'Once a scientific hypothesis is supported by three experiments, it becomes an absolute, permanent truth.',
      'Scientific truths are tentative—durable and evidence-based, yet always open to revision if new evidence or better interpretations arise.',
      'Science relies exclusively on rationalism so that sensory illusions can never taint conclusions.',
      'Science can objectively determine both how ecosystems function and what moral duties humans owe to nature.',
    ],
    correctIndex: 1,
    explanation:
      'Science never claims eternal or absolute truth; scientific knowledge is tentative (subject to revision in light of new evidence) and cannot answer purely moral, aesthetic, or supernatural questions.',
  },
  {
    id: 'q-lec2-3',
    fileId: 'lec-2',
    unit: 'foundations',
    pillar: 'logic-foundations',
    prompt:
      'Which pair correctly matches the philosophical pillar with its primary thinker and type of knowledge?',
    options: [
      'Empiricism — René Descartes — a priori innate reasoning',
      'Rationalism — John Locke — a posteriori clean-slate sensory experience',
      'Empiricism — John Locke — a posteriori sensory/experimental observation',
      'Skepticism — Wilhelm von Osten — accepting authority without doubt',
    ],
    correctIndex: 2,
    explanation:
      'Empiricism (John Locke) emphasizes a posteriori knowledge gained through sensory observation and experiments ("clean slate"), whereas Rationalism (René Descartes) emphasizes a priori intellect, innate ideas, and deductive reason.',
  },
  {
    id: 'q-lec2-4',
    fileId: 'lec-2',
    unit: 'foundations',
    pillar: 'logic-foundations',
    prompt:
      'Why do most people immediately guess that being a police officer is more dangerous than being a logger, even though logging has a much higher fatality rate?',
    options: [
      'The Clever Hans Effect',
      'The Availability Heuristic (Availability Bias)',
      'A priori deductive certainty',
      'Instrumentation bias',
    ],
    correctIndex: 1,
    explanation:
      'The Availability Heuristic is a cognitive bias where we judge probability/risk based on how easily dramatic examples come to mind (police shootouts appear constantly in news and films, unlike logging accidents).',
  },
  {
    id: 'q-lec2-5',
    fileId: 'lec-2',
    unit: 'foundations',
    pillar: 'case-studies',
    prompt:
      'In Professor Oscar Pfungst’s 1907 investigation of Clever Hans, which experimental result proved that Hans was NOT actually performing arithmetic?',
    options: [
      'Hans answered accurately only when Wilhelm von Osten personally asked the questions.',
      'Hans answered accurately in complete darkness as long as the question was spoken loudly.',
      'Hans’s accuracy collapsed whenever he wore blinkers or when the human questioner did not know the correct answer.',
      'Hans could solve addition problems but failed at color-recognition panels.',
    ],
    correctIndex: 2,
    explanation:
      'Different questioners could still cue Hans unconsciously—what broke the effect was blocking visual contact (blinkers/distance) or ensuring the questioner did NOT know the answer. This inspired double-blinding in modern trials.',
  },
  {
    id: 'q-lec2-6',
    fileId: 'lec-2',
    unit: 'foundations',
    pillar: 'logic-foundations',
    prompt:
      'A biomedical team studies how insulin receptors signal inside liver cells, while a second team uses those findings to build an automated wearable insulin pump. According to Lecture 2:',
    options: [
      'Both teams are doing pure science because medical devices use biology.',
      'The first team is practicing Science (understanding how the world works); the second is practicing Engineering (applying understanding to build something useful).',
      'The first team is using rationalism and the second is using tenacity.',
      'Neither team is using the scientific method because medicine is an applied art.',
    ],
    correctIndex: 1,
    explanation:
      'Slide 24 explicitly contrasts Science (asking questions to understand how the world works) with Engineering (applying scientific understanding to design and build useful solutions).',
  },

  // LEC 04 — Types of Reasoning (6 Qs)
  {
    id: 'q-lec4-1',
    fileId: 'lec-4',
    unit: 'foundations',
    pillar: 'logic-foundations',
    prompt:
      '"Elephants have cells in their bodies, and all cells contain DNA. Therefore, elephants have DNA." What type of reasoning is this, and how strong is the link if the premises are true?',
    options: [
      'Inductive — probable',
      'Deductive — certain (impossible for the conclusion to be false if premises are true)',
      'Abductive — plausible best guess',
      'Anecdotal — invalid',
    ],
    correctIndex: 1,
    explanation:
      'It applies a universal rule ("all cells contain DNA") top-down to a specific case ("elephants have cells"), so the conclusion follows with deductive certainty.',
  },
  {
    id: 'q-lec4-2',
    fileId: 'lec-4',
    unit: 'foundations',
    pillar: 'logic-foundations',
    prompt:
      'Compare these two passages from Lecture 4:\n(1) "TikTok trends used to last months, but lately they vanish in weeks and the feed feels different. The app probably changed its algorithm."\n(2) "The Silent Walk trend lasted 3 weeks, NPC Live lasted 4 weeks, and the last 10 trends faded within a month. Therefore, most TikTok trends last less than a month."',
    options: [
      '(1) is Deductive; (2) is Inductive',
      '(1) is Inductive; (2) is Abductive',
      '(1) is Abductive (explaining a puzzling shift); (2) is Inductive (generalizing a pattern)',
      'Both (1) and (2) are Deductive',
    ],
    correctIndex: 2,
    explanation:
      '(1) proposes an unseen cause (algorithm change) to explain puzzling clues = Abduction (plausible hypothesis). (2) generalizes a broad rule from repeated instances = Induction (probable pattern).',
  },
  {
    id: 'q-lec4-3',
    fileId: 'lec-4',
    unit: 'foundations',
    pillar: 'case-studies',
    prompt:
      'In the Texas Woman case study, Helene Hadsell won over 5,000 contests and credited the "Law of Attraction." Why does scientific thinking classify the Law of Attraction as pseudoscience?',
    options: [
      'Because scientists refuse to study unusual human achievements.',
      'Because it relies on anecdotal induction/abduction ("manifestation explains my wins") without moving to falsifiable deductive predictions or accounting for massive entry volume and survivorship bias.',
      'Because deductive arguments can never be used outside physics and chemistry.',
      'Because she wrote four books about her life.',
    ],
    correctIndex: 1,
    explanation:
      'As Slide 49 notes, pseudoscience stops at appealing abductive stories or selected anecdotes and never subjects itself to risky, falsifiable deductive testing (while ignoring practical explanations like entering thousands of contests strategically).',
  },
  {
    id: 'q-lec4-4',
    fileId: 'lec-4',
    unit: 'foundations',
    pillar: 'logic-foundations',
    prompt:
      '"I took Scientific Thinking with Prof. X and got an A. My roommate also got an A with Prof. X. Therefore, if you take it with Prof. X, you will get an A." How does Lecture 4 classify this?',
    options: [
      'Deductive reasoning using empirical facts',
      'Inductive reasoning based on anecdotal evidence (conclusion is not guaranteed even with true premises)',
      'Abductive clinical diagnosis',
      'A sound deductive syllogism',
    ],
    correctIndex: 1,
    explanation:
      'Slides 28–29 highlight this exact example: generalizing from two personal anecdotes to a new student is Inductive reasoning (and weak/anecdotal because the conclusion goes far beyond the two cases).',
  },
  {
    id: 'q-lec4-5',
    fileId: 'lec-4',
    unit: 'foundations',
    pillar: 'logic-foundations',
    prompt:
      'In Lecture 4’s comparison of Induction vs. Abduction, what is the exact distinction between "probable" and "plausible"?',
    options: [
      'Probable means 100% certain, whereas plausible means >50% likely.',
      'Probable (Induction) means likely true based on how often something happens; Plausible (Abduction) means could be true based on how well it explains what we see.',
      'Probable applies only to lab experiments, whereas plausible applies only to surveys.',
      'There is no difference; the terms are interchangeable synonyms.',
    ],
    correctIndex: 1,
    explanation:
      'Slide 48 explicitly defines Probable (Induction) via frequency ("how often something happens") and Plausible (Abduction) via explanatory sense ("how well it makes sense / could explain what we see").',
  },
  {
    id: 'q-lec4-6',
    fileId: 'lec-4',
    unit: 'foundations',
    pillar: 'logic-foundations',
    prompt:
      'A physician examines a patient with sudden fever, dry cough, and body aches and forms the working hypothesis that the patient has influenza so she can order a swab test. Generating that initial diagnostic hypothesis is:',
    options: ['Abductive reasoning', 'Deductive certainty', 'Tenacity', 'Circular reasoning'],
    correctIndex: 0,
    explanation:
      'Slide 17 uses this exact doctor example: inferring the best-guess explanation (flu) from incomplete symptom clues to create a testable hypothesis is Abduction.',
  },

  // LEC 06 — Fallacies, Inferences & Assumptions (7 Qs)
  {
    id: 'q-lec6-1',
    fileId: 'lec-6',
    unit: 'foundations',
    pillar: 'logic-foundations',
    prompt:
      'Evaluate this argument:\n"All spiders are elephants. No elephants are animals. Therefore, no spiders are animals."',
    options: [
      'Invalid and unsound',
      'Logically VALID (correct form: All A are B; No B are C → No A are C), but UNSOUND because the premises are false',
      'Logically valid and sound',
      'Inductive hasty generalization',
    ],
    correctIndex: 1,
    explanation:
      'Slide 4 demonstrates this exact syllogism: the deductive structure is 100% valid (if the premises were true, the conclusion would have to follow), yet it is unsound because the premises are factually false.',
  },
  {
    id: 'q-lec6-2',
    fileId: 'lec-6',
    unit: 'foundations',
    pillar: 'logic-foundations',
    prompt:
      '"If a student plagiarizes, they violate academic integrity. Ahmed violated academic integrity. Therefore, Ahmed plagiarized." Why is this deductive argument INVALID?',
    options: [
      'It commits the fallacy of Affirming the Consequent (If P then Q; Q; therefore P)—Ahmed could have cheated on an exam instead of plagiarizing.',
      'It commits Ad Hominem against Ahmed.',
      'It is valid, just unsound.',
      'It uses a false dichotomy.',
    ],
    correctIndex: 0,
    explanation:
      'Just like "If it rains, the ground is wet; the ground is wet → it rained," knowing Q (violated integrity) does not prove P (plagiarized) because other behaviors also violate academic integrity.',
  },
  {
    id: 'q-lec6-3',
    fileId: 'lec-6',
    unit: 'foundations',
    pillar: 'logic-foundations',
    prompt:
      'Student A: "We should set clearer guidelines on using AI tools in freshman writing."\nStudent B: "So you want to ban computers and force everyone back to typewriters? That’s absurd!"\nWhich logical fallacy did Student B commit?',
    options: ['Red Herring', 'Straw Man', 'Appeal to Ignorance', 'Begging the Question'],
    correctIndex: 1,
    explanation:
      'Straw Man distorts or exaggerates an opponent’s moderate position into an extreme caricature ("ban computers") so it is easier to attack.',
  },
  {
    id: 'q-lec6-4',
    fileId: 'lec-6',
    unit: 'foundations',
    pillar: 'logic-foundations',
    prompt:
      'During a faculty debate asking "Should AI tools be allowed in this course?", a speaker replies: "Well, university tuition is already very expensive, and students are under massive financial stress." This reply is a:',
    options: ['Post Hoc fallacy', 'Weak Analogy', 'Red Herring', 'Slippery Slope'],
    correctIndex: 2,
    explanation:
      'Slide 21 features this exact example: introducing an emotionally real but irrelevant topic (tuition cost) to distract from the actual question (AI course policy) is a Red Herring.',
  },
  {
    id: 'q-lec6-5',
    fileId: 'lec-6',
    unit: 'foundations',
    pillar: 'document-study',
    prompt:
      '"The government should increase taxes on sugary drinks to reduce obesity." Which of the following is an implicit ASSUMPTION required for this argument to hold?',
    options: [
      'People will completely stop drinking sugary drinks if taxes increase.',
      'High sugar consumption contributes to obesity.',
      'All unhealthy foods should be taxed equally.',
      'The government is solely responsible for citizens’ diets.',
    ],
    correctIndex: 1,
    explanation:
      'Slides 36–37 walk through this exact item: Option A is too extreme ("stop" vs. reduce), Option C is too broad, Option D is unnecessary. Apply the Take It Away Test to B: if sugary drinks had nothing to do with obesity, taxing them to reduce obesity collapses!',
  },
  {
    id: 'q-lec6-6',
    fileId: 'lec-6',
    unit: 'foundations',
    pillar: 'document-study',
    prompt:
      'Ms. Maya argues: "Engineering students are lazier now than they used to be. I know because fewer and fewer of my students regularly do the work they are assigned." Her conclusion DEPENDS on assuming which statement?',
    options: [
      'Engineering students are spending more time applying to jobs in a booming market.',
      'Whether students complete assigned work is a valid indicator of how lazy or hardworking they are.',
      'Engineering students ought to work harder than students in other majors.',
      'Ms. Maya is a less effective instructor now than she used to be.',
    ],
    correctIndex: 1,
    explanation:
      'Options A and D are alternative explanations that actually WEAKEN Ms. Maya’s argument! For her premise (fewer assignments done) to prove her conclusion (lazier), she must assume assignment completion measures laziness (Slides 40–42).',
  },
  {
    id: 'q-lec6-7',
    fileId: 'lec-6',
    unit: 'foundations',
    pillar: 'document-study',
    prompt:
      '"Thousands of people have their tonsils removed every year and go on to live completely normal lives. Therefore, tonsils have no function in the human body." Which statement, if true, MOST WEAKENS this argument?',
    options: [
      'People also live normal lives after appendectomies, yet the appendix is part of the digestive tract.',
      'Tonsils play a vital physiological role in laboratory rabbits and mice.',
      'Tonsillectomies are performed only when tonsils are severely infected.',
      'Another part of the human immune system can take over the function of the tonsils after they are removed.',
    ],
    correctIndex: 3,
    explanation:
      'Slides 46–47: Option D provides a direct alternative explanation for living normally post-surgery while preserving a real biological function for human tonsils.',
  },

  // LEC 07 — Argument Mapping (6 Qs)
  {
    id: 'q-lec7-1',
    fileId: 'lec-7',
    unit: 'foundations',
    pillar: 'logic-foundations',
    prompt:
      'Read the passage: "Short-range flights may have become cheap, but rail travel makes a lot more sense. Flying produces 10 times the carbon emissions per passenger-km, causes twice as much stress, and trains drop you in the heart of the city rather than a far-flung airport." How should this be mapped?',
    options: [
      'Three interdependent (linked) premises leading to "Short-range flights have become cheap."',
      'Three independent premises, each separately supporting the conclusion "Rail travel makes a lot more sense than short-range flights."',
      'Two linked premises and one counterargument.',
      'A circular argument with no conclusion.',
    ],
    correctIndex: 1,
    explanation:
      'Slides 8–9: The conclusion is in the first sentence ("Rail travel makes a lot more sense..."), and emissions (P1), lower stress (P2), and city-center arrival (P3) each offer an independent line of support.',
  },
  {
    id: 'q-lec7-2',
    fileId: 'lec-7',
    unit: 'foundations',
    pillar: 'logic-foundations',
    prompt:
      'Why are P1 ("All members of the Oakwood Society are over 50") and P2 ("Seif is a member of the Oakwood Society") mapped as INTERDEPENDENT (linked) premises for C ("Seif is over 50")?',
    options: [
      'Because both sentences mention the Oakwood Society.',
      'Because neither P1 alone nor P2 alone provides any support for Seif being over 50 without the other premise.',
      'Because deductive arguments always have at least four premises.',
      'Because Seif’s age is an empirical observation.',
    ],
    correctIndex: 1,
    explanation:
      'Interdependent/linked premises require one another to bridge to the conclusion; deleting either P1 or P2 leaves zero logical link to Seif’s age (Slide 11).',
  },
  {
    id: 'q-lec7-3',
    fileId: 'lec-7',
    unit: 'foundations',
    pillar: 'document-study',
    diagram: 'arg-map-mixed',
    prompt:
      'In the Sara’s Laptop argument:\nP1: Only Sara and I had access yesterday.\nP2: I did not install a new game.\nP3: A new game was installed by morning.\nP4: Last week, Sara installed a program on my laptop without asking.\nC: Sara cannot be trusted with my laptop.\nWhich map structure from Lecture 7 is accurate?',
    options: [
      'P1, P2, P3, and P4 are four completely independent arrows pointing to C.',
      'P1, P2, P3, and P4 are all fused into one single linked arrow.',
      'Mixed structure: (P1 & P2 & P3) are linked together in one arrow, while P4 forms a separate independent arrow pointing to C.',
      'P4 is the conclusion, and C is an unstated assumption.',
    ],
    correctIndex: 2,
    explanation:
      'Slides 17–19: P1 + P2 + P3 must combine to establish that Sara installed the new game yesterday, while P4 independently shows a prior pattern of ignoring permission.',
  },
  {
    id: 'q-lec7-4',
    fileId: 'lec-7',
    unit: 'foundations',
    pillar: 'document-study',
    prompt:
      'In the 4-premise Sugary Drink Tax passage (P1: High sugary-drink intake contributes to obesity/disease; P2: Higher prices reduce consumption; P3: Tax revenue can fund nutrition programs; C: Governments should tax sugary drinks to improve public health), how do P1 and P2 relate?',
    options: [
      'P1 and P2 are independent because P1 is biology and P2 is economics.',
      'P1 and P2 are interdependent (linked): price reducing consumption (P2) only justifies a health tax when paired with the fact that sugary drinks harm health (P1).',
      'P2 is the main conclusion of the passage.',
      'P1 weakens P2.',
    ],
    correctIndex: 1,
    explanation:
      'Slide 23 explicitly notes: if sugar weren’t harmful (P1) OR if price hikes didn’t cut consumption (P2), taxing drinks wouldn’t improve health directly—so P1 & P2 are interdependent!',
  },
  {
    id: 'q-lec7-5',
    fileId: 'lec-7',
    unit: 'foundations',
    pillar: 'logic-foundations',
    prompt:
      'In the University Budget exercise (P1: Universities rely heavily on tuition; P2: Government funding keeps shrinking; P3: Student enrollment demand keeps rising → C: Tuition fees are likely to increase), what happens if only ONE premise is known?',
    options: [
      'Any single premise guarantees that tuition will double.',
      'No single premise on its own is enough to establish that tuition will likely rise; all three work interdependently to build a strong case.',
      'P3 proves tuition will drop.',
      'The argument becomes deductively sound.',
    ],
    correctIndex: 1,
    explanation:
      'Slides 14–16 show P1, P2, and P3 linked into a single combined arrow because relying on tuition alone, shrinking aid alone, or rising demand alone wouldn’t force a fee hike without the other pressures.',
  },
  {
    id: 'q-lec7-6',
    fileId: 'lec-7',
    unit: 'foundations',
    pillar: 'logic-foundations',
    prompt:
      'What is the primary analytical benefit of drawing an argument map when reading a scientific or policy editorial?',
    options: [
      'It automatically proves whether empirical data were fabricated.',
      'It visually exposes how reasons connect to the conclusion and reveals where unstated assumptions or weak links sit.',
      'It converts every inductive argument into a deductive law.',
      'It replaces the need for statistical testing.',
    ],
    correctIndex: 1,
    explanation:
      'Slide 3: An argument map clarifies the conclusion, distinguishes independent vs. linked reasons, and reveals gaps where extra evidence or unstated assumptions are needed.',
  },
];
