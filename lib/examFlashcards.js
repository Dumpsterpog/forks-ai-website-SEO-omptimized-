// Flashcard pages for one exam and subject, drawn by components/site/FeaturePage.jsx
// at /flashcards/<slug> (6 Dec 2026). Search Console showed the site ranking
// for almost no flashcard search outside its own name, while students search
// by exam ("neet biology flashcards", "jee main physics formulas flashcards").
//
// Rules for this file:
//  - The sample cards are standard textbook facts, written by hand to show
//    the style of card. Check every one against the syllabus before adding.
//  - FORKSAI does not ship a fixed deck for an exam: it writes cards from the
//    student's own material. Say so, and do not imply an official or complete
//    deck. Nothing here claims a pass rate, a rank or a student count.
//  - Exam facts are kept to ones that do not change from year to year. For the
//    pattern and marking of a given year, send the reader to the exam body.
//  - One search intent per page, so they do not compete: subject first.

const FREE = {
  free: [
    "One AI flashcard deck a week, up to 20 cards",
    "From a PDF, slides, photos of your notes or a typed topic",
    "Edit, rewrite and delete cards",
    "Unlimited reviews with spaced repetition",
  ],
  scholar: [
    "100 AI decks and notes a month",
    "Decks up to 100 cards, every question type",
    "Miso explains every card you get wrong",
    "Mock exams and mind maps from any deck",
  ],
};

export const EXAM_FLASHCARDS = [
  {
    slug: "neet-biology",
    crumb: "NEET biology flashcards",
    title: "NEET Biology Flashcards: Make a Free Deck From NCERT | FORKSAI",
    description: "Make NEET biology flashcards from your NCERT chapters or notes with AI, edit every card, then revise with spaced repetition. One free deck a week.",
    h1: "NEET biology\nflashcards.",
    lead: "Upload an NCERT chapter or your own notes and FORKSAI writes the cards. You check them, then reviews bring each one back just before you forget it.",
    props: ["books", "light_bulb", "card_index_dividers"],
    chipsLabel: "Chapters students make decks from",
    chips: ["Cell: the unit of life", "Cell cycle and division", "Photosynthesis in higher plants", "Respiration in plants", "Human physiology", "Principles of inheritance", "Molecular basis of inheritance", "Evolution", "Plant and animal kingdoms", "Biotechnology", "Ecology"],
    samplesTitle: "Sample NEET biology cards",
    samples: [
      ["Which enzyme joins Okazaki fragments on the lagging strand?", "DNA ligase."],
      ["In which phase of the cell cycle does DNA replication take place?", "The S phase of interphase."],
      ["Where in the chloroplast do the light reactions happen, and where does the Calvin cycle run?", "Light reactions: thylakoid membranes (grana). Calvin cycle: the stroma."],
      ["Name the three stop codons in mRNA.", "UAA, UAG and UGA."],
      ["What is the first stable product of CO2 fixation in a C3 plant?", "3-phosphoglyceric acid (3-PGA), a three-carbon compound."],
      ["Which organelle makes most of a eukaryotic cell's ATP, and on which membrane?", "The mitochondrion, on its inner membrane (oxidative phosphorylation)."],
    ],
    guide: [
      { h2: "What a NEET biology card should ask", paras: [
        "Biology is about half the marks in NEET UG, and its questions follow the NCERT Class 11 and 12 syllabus closely. The cards worth having are the ones that match how NCERT states a fact: the exact term, the exception and the comparison.",
        ["A **term and its meaning** (what a codon, an operon or a zygote is).", "A **difference** between two things the book sets side by side, such as C3 and C4 plants or mitosis and meiosis.", "An **exception** the question writers like, in a list or a table.", "A **diagram label**: ask for the structure, not a paragraph about it."],
        "Upload the chapter and name the topics you want in the AI Focus step, so the deck leans on the parts you are weak at instead of spreading evenly.",
      ] },
      { h2: "Why multiple choice cards suit NEET", paras: [
        "NEET is all multiple choice and takes marks away for a wrong answer, so practising with four options is closer to the real thing than a flip card. FORKSAI can write cards as multiple choice with 3 to 6 options, including questions with more than one right answer, and a review asks each card the way that fits how well you know it.",
        "Work out what the penalty does to your score with the [negative marking calculator](/negative-marking-calculator), and sit real papers on the clock in [past papers](/past-papers).",
      ] },
      { h2: "A routine that holds up", paras: [
        "Make one chapter's deck the day you finish reading it, review what is due every day, and keep new cards to a number you can clear. The [study planner](/study-planner) spreads the syllabus over the days you have, and [active recall](/blog/active-recall) explains why answering before you look beats rereading.",
      ] },
    ],
    faqs: [
      { q: "Are there ready-made NEET biology flashcards on FORKSAI?", a: "FORKSAI writes the deck from the chapter or notes you give it, so it matches your book and your teacher. Other students share some decks on the public decks page, but there is no official or complete NEET deck, and you should check any deck against NCERT." },
      { q: "Can I make NEET flashcards from an NCERT PDF?", a: "Yes, from a PDF you have the right to use or your own notes. Scanned pages are read with text recognition, and pages it cannot read well go to the AI to transcribe." },
      { q: "Is it free?", a: "The free plan makes one AI deck a week, up to 20 cards, and reviews are unlimited. Scholar raises it to 100 AI decks and notes a month with decks of up to 100 cards." },
      { q: "Can the AI make a mistake?", a: "Yes. Read each card before you study it and fix or delete any that is wrong. The sample cards on this page are standard NCERT facts written by hand to show the style." },
    ],
    related: ["/ai-flashcards", "/pdf-to-flashcards", "/flashcards/neet-chemistry", "/negative-marking-calculator", "/past-papers", "/study-planner", "/blog/active-recall", "/flashcard-decks"],
    finalTitle: "Turn the chapter you just read into a deck.",
    finalLine: "Upload it and check your first NEET biology cards in a couple of minutes.",
  },

  {
    slug: "neet-chemistry",
    crumb: "NEET chemistry flashcards",
    title: "NEET Chemistry Flashcards: Make a Free Deck With AI | FORKSAI",
    description: "Make NEET chemistry flashcards from your NCERT chapters or notes with AI: reactions, names, periodic trends and numericals. One free deck a week.",
    h1: "NEET chemistry\nflashcards.",
    lead: "Physical, organic and inorganic need different cards. Upload a chapter, say which kind of question you want, and FORKSAI writes a deck you can edit and review.",
    props: ["light_bulb", "books", "card_index_dividers"],
    chipsLabel: "Chapters students make decks from",
    chips: ["Some basic concepts", "Structure of the atom", "Chemical bonding", "Thermodynamics", "Equilibrium", "Redox reactions", "Periodic table and trends", "Hydrocarbons", "Haloalkanes and haloarenes", "Aldehydes and ketones", "Coordination compounds"],
    samplesTitle: "Sample NEET chemistry cards",
    samples: [
      ["Which quantum number decides the shape of an orbital?", "The azimuthal quantum number, l."],
      ["What is the hybridisation of each carbon in ethene, and how many pi bonds does it have?", "sp2, and one pi bond (between the two carbons)."],
      ["State Le Chatelier's principle.", "If a system at equilibrium is disturbed by a change in concentration, pressure or temperature, it shifts in the direction that opposes the change."],
      ["What is the oxidation state of manganese in KMnO4?", "+7."],
      ["State Markovnikov's rule.", "When HX adds to an unsymmetrical alkene, the hydrogen goes to the carbon that already has more hydrogens, and X to the more substituted carbon."],
      ["What is the IUPAC name of CH3CH2OH?", "Ethanol."],
    ],
    guide: [
      { h2: "Three kinds of chemistry, three kinds of card", paras: [
        "NEET chemistry mixes recall, reaction knowledge and calculation, and one card style does not fit all three.",
        ["**Inorganic:** facts, trends and exceptions. Short cards with one answer, plus multiple choice for \"which of these is\" questions.", "**Organic:** a reagent and the product, or a mechanism step. Ask for the product, then the reason.", "**Physical:** a formula, then a numerical that uses it. Keep the formula card and the worked example as separate cards."],
        "In the AI Focus step name the chapters and the formulas you want, and pick numericals as a question type when you want calculation practice.",
      ] },
      { h2: "Check the chemistry before you memorise it", paras: [
        "AI can write a reaction wrongly or swap an exception. Read each card against your NCERT page, correct it with the pencil, or have the AI rewrite it. A wrong card studied on a schedule is worse than no card, so the checking step is the one not to skip.",
      ] },
      { h2: "Practise the exam, not only the facts", paras: [
        "Cards build recall; marks come from questions under time. Sit papers on the clock in [past papers](/past-papers) and see what the penalty costs you with the [negative marking calculator](/negative-marking-calculator). Biology is the other half of the paper: the [NEET biology flashcards](/flashcards/neet-biology) page covers it.",
      ] },
    ],
    faqs: [
      { q: "Can I make flashcards for organic reactions?", a: "Yes. Upload the chapter or paste your reaction notes and ask for concepts and applications. Read every reaction card against your book, because the AI can get a product or condition wrong." },
      { q: "Does it handle numerical problems?", a: "Numericals are one of the question types you can choose. They work best as a separate card from the formula, so you can practise recalling the formula and using it apart." },
      { q: "Is there a ready-made NEET chemistry deck?", a: "No official or complete one. FORKSAI writes the deck from the chapter or notes you give it, and some students share decks on the public decks page." },
      { q: "Is it free?", a: "The free plan makes one AI deck a week, up to 20 cards, with unlimited reviews. Scholar allows 100 AI decks and notes a month." },
    ],
    related: ["/ai-flashcards", "/pdf-to-flashcards", "/flashcards/neet-biology", "/negative-marking-calculator", "/past-papers", "/study-planner", "/learn", "/flashcard-decks"],
    finalTitle: "Make your chemistry deck from tonight's chapter.",
    finalLine: "Upload the pages and check your first cards in a couple of minutes.",
  },

  {
    slug: "jee-main-physics",
    crumb: "JEE Main physics flashcards",
    title: "JEE Main Physics Flashcards: Formulas and Concepts | FORKSAI",
    description: "Make JEE Main physics flashcards for formulas, units and concepts from your own notes with AI, then revise on a spaced repetition schedule. Free deck a week.",
    h1: "JEE Main physics\nflashcards.",
    lead: "Formulas, units, dimensions and the idea behind each one. Upload your notes or a chapter, and FORKSAI writes cards you can edit and review on a schedule.",
    props: ["light_bulb", "card_index_dividers", "books"],
    chipsLabel: "Chapters students make decks from",
    chips: ["Units and dimensions", "Kinematics", "Laws of motion", "Work, energy and power", "Rotational motion", "Gravitation", "Oscillations and waves", "Thermodynamics", "Electrostatics", "Current electricity", "Ray optics", "Modern physics"],
    samplesTitle: "Sample JEE Main physics cards",
    samples: [
      ["What is the dimensional formula of force?", "[M L T^-2]."],
      ["Write the formula for the time period of a simple pendulum.", "T = 2 pi sqrt(L / g)."],
      ["What is the escape velocity from the Earth's surface in terms of g and R?", "v = sqrt(2 g R), about 11.2 km/s."],
      ["State the work-energy theorem.", "The net work done on a body equals the change in its kinetic energy."],
      ["Write the thin lens formula.", "1/v - 1/u = 1/f, with the Cartesian sign convention."],
      ["Give three expressions for electrical power in a resistor.", "P = VI = I^2 R = V^2 / R."],
    ],
    guide: [
      { h2: "A formula card is not a physics card", paras: [
        "Knowing that T = 2 pi sqrt(L/g) is the start. The question asks when it applies, what changes if L is doubled, or what the units are. Make the formula, the conditions and a quick change-the-variable question three separate cards.",
        ["**Formula:** the statement, with what each symbol means.", "**Condition:** when it holds (small angles, uniform field, constant acceleration).", "**Dimensions and units:** a quick check that catches wrong answers.", "**A one-step application:** double a quantity and say what happens."],
      ] },
      { h2: "Cards for recall, problems for skill", paras: [
        "Flashcards keep formulas and ideas ready, but JEE Main is solved on paper under time. Keep a problem set and a [past paper](/past-papers/jee-main) in the same week, and use the cards to find which formulas you hesitate on. A card you keep missing can be rewritten into smaller ones.",
        "JEE Main marks are not only about right answers: check the penalty rules for the year you sit on the exam body's site, and use the [negative marking calculator](/negative-marking-calculator) to see what a guess costs.",
      ] },
      { h2: "Build the deck chapter by chapter", paras: [
        "Upload one chapter at a time, name the formulas in the AI Focus step, and keep the deck to a number you will check. Add more decks as you cover the syllabus, and the [study planner](/study-planner) spreads them over the days before the exam.",
      ] },
    ],
    faqs: [
      { q: "Can I make a formula deck for JEE Main physics?", a: "Yes. Upload your formula sheet or a chapter, name the formulas in the AI Focus step and choose definitions and applications. Check each formula against your book, since the AI can mis-write a symbol." },
      { q: "Does it work with a photo of handwritten notes?", a: "Yes, up to 10 photos. Pages it can barely read are sent to the AI to transcribe before the cards are written." },
      { q: "Is there a ready-made JEE deck?", a: "No official or complete one. FORKSAI writes cards from your material, and past papers for JEE Main can be sat free on the past papers page." },
      { q: "Is it free?", a: "The free plan makes one AI deck a week, up to 20 cards, with unlimited reviews. Scholar allows 100 AI decks and notes a month." },
    ],
    related: ["/ai-flashcards", "/pdf-to-flashcards", "/flashcards/jee-main-maths", "/past-papers", "/negative-marking-calculator", "/study-planner", "/blog/active-recall", "/flashcard-decks"],
    finalTitle: "Put this week's formulas on a schedule.",
    finalLine: "Upload the chapter and check your first physics cards in a couple of minutes.",
  },

  {
    slug: "jee-main-maths",
    crumb: "JEE Main maths flashcards",
    title: "JEE Main Maths Flashcards: Formulas and Methods | FORKSAI",
    description: "Make JEE Main maths flashcards for formulas, identities and standard methods from your own notes with AI, then revise with spaced repetition. Free deck a week.",
    h1: "JEE Main maths\nflashcards.",
    lead: "Identities, standard integrals, series and coordinate geometry formulas, each on a schedule. Upload your notes and FORKSAI writes the cards for you to check.",
    props: ["card_index_dividers", "light_bulb", "books"],
    chipsLabel: "Chapters students make decks from",
    chips: ["Quadratic equations", "Sequences and series", "Permutations and combinations", "Binomial theorem", "Straight lines and circles", "Conic sections", "Limits and derivatives", "Integrals", "Vectors and 3D geometry", "Probability", "Matrices and determinants"],
    samplesTitle: "Sample JEE Main maths cards",
    samples: [
      ["For ax^2 + bx + c = 0, what are the sum and product of the roots?", "Sum = -b/a, product = c/a."],
      ["Write the sum of the first n terms of an AP.", "S_n = n/2 [2a + (n - 1)d]."],
      ["Write nCr in factorials.", "nCr = n! / (r! (n - r)!)."],
      ["What is the distance of the point (x1, y1) from the line ax + by + c = 0?", "|a x1 + b y1 + c| / sqrt(a^2 + b^2)."],
      ["What is the integral of 1/x dx?", "ln|x| + C."],
      ["What is the condition for two non-zero vectors to be perpendicular?", "Their dot product is zero."],
    ],
    guide: [
      { h2: "Cards for what you must have ready", paras: [
        "Maths is mostly practice, so keep cards for what has to be instant: identities, standard results, conditions and the first step of a standard method.",
        ["**Formulas and identities:** state it, then give the conditions it needs.", "**Standard results:** integrals, limits and series you should not derive in the exam.", "**Method cards:** \"What is the first step to find the area between two curves?\" with the step as the answer.", "**Traps:** a card for each mistake you have made twice."],
      ] },
      { h2: "Then solve, on paper", paras: [
        "A deck keeps the toolbox ready; solving problems is how you learn to choose the tool. Pair the cards with a problem set each day and a [JEE Main past paper](/past-papers/jee-main) each week, and use the review's missed cards to see which formulas slow you down.",
      ] },
      { h2: "Typing maths", paras: [
        "Cards from a typed or scanned page can lose fractions and powers, so read each formula card once after the deck is made and correct it. Where a formula is long, split it across two cards rather than one dense answer. The [physics page](/flashcards/jee-main-physics) has the same advice for the other half of the paper.",
      ] },
    ],
    faqs: [
      { q: "Can FORKSAI make flashcards for maths formulas?", a: "Yes, from a formula sheet or a chapter. Read each formula card after it is made, because fractions, powers and signs can be misread from a scan or a photo." },
      { q: "Are there problem-solving cards?", a: "You can choose application questions, and a card can ask for the first step of a method. A deck does not replace solving problems on paper, which is how you build speed." },
      { q: "Is there a ready-made JEE maths deck?", a: "No official or complete one. FORKSAI writes the cards from your material, and you can sit JEE Main past papers free on the past papers page." },
      { q: "Is it free?", a: "The free plan makes one AI deck a week, up to 20 cards, with unlimited reviews. Scholar allows 100 AI decks and notes a month." },
    ],
    related: ["/ai-flashcards", "/pdf-to-flashcards", "/flashcards/jee-main-physics", "/past-papers", "/negative-marking-calculator", "/study-planner", "/blog/active-recall", "/flashcard-decks"],
    finalTitle: "Make this week's chapter into a deck.",
    finalLine: "Upload your notes and check your first maths cards in a couple of minutes.",
  },
];

// The entries lib/featurePages.js adds to FEATURE_PAGES.
export function examFlashcardPages({ SHOTS }) {
  const out = {};
  for (const e of EXAM_FLASHCARDS) {
    const path = `/flashcards/${e.slug}`;
    const name = e.crumb.replace(/ flashcards$/, "");
    out[path] = {
      path,
      crumb: e.crumb,
      title: e.title,
      description: e.description,
      appName: `FORKSAI ${name} Flashcards`,
      h1: e.h1,
      lead: e.lead,
      cta: "Make flashcards free",
      ctaNote: "One free AI deck every week. No card needed.",
      appPath: "/aiflashcard",
      updated: "2026-12-06",
      props: e.props,
      shot: SHOTS.deckResult,
      chipsLabel: e.chipsLabel,
      chips: e.chips,
      samplesTitle: e.samplesTitle,
      samples: e.samples,
      samplesNote: "Written by hand to show the style of card. Your deck is written from your own material, so it matches your book.",
      stepsTitle: `From your ${name} notes to a deck`,
      steps: [
        { title: "Add your material", body: `Upload a chapter or your notes as a PDF, Word or PowerPoint file, photograph up to 10 pages, or paste text. No notes yet? Type a ${name} topic and FORKSAI writes a one-page study sheet first, which you read before it becomes the deck.`, shot: SHOTS.generator },
        { title: "Say what you need", body: "Pick how many cards, how hard, and the kinds of question, including multiple choice with 3 to 6 options. Name the topics or formulas to focus on, and match the exam so the questions take its style.", shot: SHOTS.deckResult },
        { title: "Check it, then review it", body: "Every card is shown before you study. Edit one, have the AI rewrite it or delete it. Then start a review that [quizzes you](/learn) and brings each card back just before you would forget it.", shot: SHOTS.reviewQuiz },
      ],
      plan: FREE,
      guide: e.guide,
      faqs: e.faqs,
      related: e.related,
      finalTitle: e.finalTitle,
      finalLine: e.finalLine,
    };
  }
  return out;
}
