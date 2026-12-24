// The parent-facing side (/families): one 8billionideas experience built around the International GCSE
// and the Online Academy, with enquiries coming straight to 8billionideas. Written and structured for
// families, in the school site's design language (no photos, no school sections).
//
// DRAFT – to be signed off. All of the copy below.
//
// Most of it is Cam's wording (December 2026); the qualification facts are /qualifications' approved
// wording (src/content/gcse.ts). Only what's true for every virtual school partner is used: no partner
// names, links or forms, no prices, timetables, hours, platforms, age ranges or intakes, and no
// unconfirmed statistics or testimonials. No safeguarding claims (an open item in CLAUDE.md).

export type ParentInterest = "international-gcse" | "online-academy" | "not-sure";

// A hero background image (ParentPageHero): its crops are CSS object-position values for the band below
// the text (under 1024px) and the background (from 1024px).
// A hero background. position: the crops (CSS object-position) for the band below 1024px and the
// background from 1024px. graphic: an illustration rather than a photo, given with its size – shown whole
// on the right from 1024px, as tall as the hero where there's room and smaller beside the text where
// there isn't, so nothing in it is cropped or sits behind the text (ParentPageHero).
export type ParentHeroImage = {
  src: string;
  alt: string;
  position: { band: string; background: string };
  // zoomBand: below 1024px, instead of the usual cropped band, the right half of the image enlarged to
  // fill the screen width (the International GCSE hero, so both logos are large enough to read).
  graphic?: { width: number; height: number; zoomBand?: boolean };
};

// "What happens after we enquire?", on the GCSE and Online Academy pages (DRAFT, December 2026).
const AFTER_ENQUIRY_ANSWER =
  "A member of our team will be in touch to arrange a call, talk through your child’s options and recommend the right route.";

export const ENQUIRE_NOW = "Enquire now";

// A card in /families' "Learning that works for your family" (ParentFamilyCards).
// One option in /families/online-academy's "Which sounds most like you?" picker.
export type ParentWhoForOption = {
  icon: string;
  label: string;
  title: string;
  text: string;
  link: { label: string } & ({ href: string; enquire?: never } | { enquire: ParentInterest; href?: never });
};

export type ParentFamilyCard = {
  title: string;
  text: string;
  // position: CSS object-position, set so faces are never cropped.
  image: { src: string; alt: string; position: string } | null;
  ariaLabel: string;
} & ({ href: string; enquire?: never } | { enquire: ParentInterest; href?: never });

// The closing band on /families, /families/international-gcse and /families/online-academy. Its button
// opens the enquiry pop-up (with "Interested in" set by the page).
// Voice review (December 2026): a heading with an italic payoff and a shorter line that says what happens.
export const parentEnquiryBand = {
  headingStart: "Not sure which route is right?",
  headingItalic: "We’ll help you choose",
  text: "Tell us a little about your child and where you’re based. We’ll arrange a call to talk through the options and recommend the right route – there’s no need to choose one first.",
  cta: ENQUIRE_NOW,
};

// "Eight skills your child will build": on /families and /families/online-academy.
export const parentSkills = {
  eyebrow: "SKILLS FOR LIFE",
  headingStart: "Eight skills",
  headingItalic: "your child will build",
  lead: "The skills that help young people thrive – at school, at university and in work.",
  // The back of each flip card (DRAFT, December 2026).
  noticeLabel: "You’ll notice it when…",
  skills: [
    {
      title: "Critical thinking",
      text: "Questions what they read and hear, and forms their own views.",
      notice: "They start asking ‘why?’ and checking where information comes from.",
    },
    {
      title: "Problem-solving",
      text: "Works through challenges instead of giving up.",
      notice: "They break a big problem into steps and work through it.",
    },
    {
      title: "Creative thinking",
      text: "Comes up with original ideas and new ways of doing things.",
      notice: "They come up with ideas you wouldn’t have thought of.",
    },
    {
      title: "Communication",
      text: "Explains ideas clearly and speaks with confidence.",
      notice: "They explain their thinking clearly and speak up with confidence.",
    },
    {
      title: "Collaboration",
      text: "Works well with others, online and in person.",
      notice: "They listen to others and share the work fairly.",
    },
    {
      title: "Decision-making",
      text: "Weighs up options and makes considered choices.",
      notice: "They weigh up the options before they choose.",
    },
    {
      title: "Self-awareness",
      text: "Understands their strengths and how they learn best.",
      notice: "They know what they’re good at and where they want to improve.",
    },
    {
      title: "Resilience",
      text: "Bounces back from setbacks and keeps going.",
      notice: "They see a mistake as part of learning, not the end of it.",
    },
  ],
};

// The two FAQ answers shared by both product pages.
const FEES_ANSWER = "Fees depend on your child’s route – we’ll talk you through them on a call.";

// The eight learning areas, before "Eight skills your child will build" on /families (a two-column list:
// name and line) and /families/online-academy (ParentLearningAreaTiles: tiles that open a panel with
// the area's detail and the skills it builds most – DRAFT, to be signed off). The Critical
// Curriculum's eight pillars, written for parents; icons as on the schools homepage's pillar cards.
export const parentLearningAreas = {
  eyebrow: "WHAT YOUR CHILD CAN EXPLORE",
  headingStart: "Eight learning areas",
  headingItalic: "to explore",
  lead: "Through the Online Academy, your child explores eight learning areas, each building skills they’ll use for life.",
  skillsLabel: "Skills it builds most",
  areas: [
    {
      name: "Entrepreneurship",
      icon: "Lightbulb",
      text: "Spotting opportunities and turning ideas into action.",
      detail: "Your child learns to spot problems worth solving, develop ideas and pitch them with confidence.",
      skills: ["Creative thinking", "Problem-solving", "Communication"],
    },
    {
      name: "Leadership",
      icon: "Users",
      text: "Leading with confidence and bringing others with them.",
      detail: "From teamwork to public speaking, your child learns how to lead, listen and bring others with them.",
      skills: ["Communication", "Collaboration", "Decision-making"],
    },
    {
      name: "Wellbeing",
      icon: "Heart",
      text: "Understanding themselves and looking after their mind and body.",
      detail: "Your child explores emotions, resilience and healthy habits that help them feel their best.",
      skills: ["Self-awareness", "Resilience"],
    },
    {
      name: "Performance",
      icon: "Activity",
      text: "Building habits for focus, energy and doing their best.",
      detail: "Focus, routines, sleep and nutrition – the habits behind doing their best.",
      skills: ["Self-awareness", "Resilience", "Decision-making"],
    },
    {
      name: "Careers",
      icon: "Briefcase",
      text: "Discovering future jobs and the skills they’ll need.",
      detail: "Your child discovers future jobs, understands their strengths and prepares for the world of work.",
      skills: ["Self-awareness", "Decision-making", "Communication"],
    },
    {
      name: "Financial Literacy",
      icon: "Coins",
      text: "Making smart decisions about money.",
      detail: "Budgeting, saving, earning and making smart money decisions for real life.",
      skills: ["Decision-making", "Critical thinking", "Problem-solving"],
    },
    {
      name: "Sustainability",
      icon: "Leaf",
      text: "Understanding the planet and how to protect it.",
      detail: "Understanding the challenges facing our planet and designing solutions for a better future.",
      skills: ["Critical thinking", "Creative thinking", "Collaboration"],
    },
    {
      name: "Technology",
      icon: "Cpu",
      text: "Using and understanding the technology shaping the world.",
      detail: "How technology works, how to use it well and how it’s shaping the world around them.",
      skills: ["Critical thinking", "Problem-solving", "Creative thinking"],
    },
  ],
};

// The partner-schools logo band on /families (ParentSchoolsBand). false: not on the page at all.
export const SHOW_FAMILIES_SCHOOL_LOGOS: boolean = false;

// /families, top to bottom (rebuilt December 2026): hero, a different approach to learning (our mission),
// learning that works for your family, the two learning options, the eight learning areas, why families
// choose 8billionideas, FAQs and the closing call to action. DRAFT – to be signed off (Cam's wording,
// December 2026).
export const parentsHome = {
  hero: {
    eyebrow: "FOR FAMILIES",
    headingStart: "An education that prepares your child",
    headingItalic: "for life",
    headingEnd: ".",
    // The page's first mention of the qualification: its full name (voice review, December 2026).
    lead: "We help your child build the skills, belief and values to thrive – through our Online Academy and the OxfordAQA International GCSE Global Skills Projects, wherever you live.",
    // Scrolls to the learning options (#learning-options).
    primaryCta: { label: "Explore learning options", href: "#learning-options" },
    secondaryCta: { label: "Discover 8billionideas", href: "/families/about" },
    // The hero's background image (from ~/Downloads, December 2026). Swap the path and alt here.
    image: {
      src: "/images/parents/parents-hero.webp",
      alt: "A student smiling while learning on a laptop at home, with a model wind turbine and notebooks on the desk.",
      // Crops (CSS object-position): the band below the text under 1280px, and beside the text from 1280px.
      position: { band: "74% 35%", background: "100% 55%" },
    },
  },
  // Under the mission line (aboutMission, word for word from /about).
  approach:
    "We believe developing the right skills, belief and values matters just as much as academic knowledge. Our learning is practical and project-based, helping young people build confidence and the skills they’ll use for life.",
  forFamilies: {
    eyebrow: "WHY FAMILIES COME TO US",
    headingStart: "Learning that works",
    headingItalic: "for your family",
    // Each card links to its page (href) or opens the enquiry pop-up with an interest chosen (enquire).
    // ariaLabel names where it goes (DRAFT). image: { src, alt, position }, or null for a placeholder (a
    // light violet tint with the card's name). The four images are Cam's (December 2026), cut from one
    // sheet of four AI-generated pictures (its metadata says so); a photo of real children would still
    // need confirmed consent. The wide cards' images are cropped to a tall slot from 1024px, so their
    // position keeps the faces in it. Alt texts DRAFT.
    cards: [
      {
        title: "Home education",
        text: "A structured, skills-based programme that complements learning at home.",
        image: {
          src: "/images/families/family-learning-1-home.webp",
          alt: "A parent and her daughter working through a lesson together at home",
          position: "74% 30%",
        },
        href: "/families/online-academy",
        ariaLabel: "Home education – explore the Online Academy",
      },
      {
        title: "Learning alongside school",
        text: "Extra learning that builds practical skills alongside your child’s school studies.",
        image: {
          src: "/images/families/family-learning-2-school.webp",
          alt: "A student in school uniform smiling and taking notes in class",
          position: "50% 20%",
        },
        href: "/families/international-gcse",
        ariaLabel: "Learning alongside school – explore the International GCSE",
      },
      {
        title: "International families",
        text: "Learning that moves with you, wherever you live in the world.",
        image: {
          src: "/images/families/family-learning-3-travel.webp",
          alt: "Two parents and their child smiling together at an airport",
          position: "50% 0%",
        },
        enquire: "not-sure",
        ariaLabel: "International families – make an enquiry",
      },
      {
        title: "Skills for the future",
        text: "Confidence, creativity and real-world skills that prepare your child for what’s next.",
        image: {
          src: "/images/families/family-learning-4-projects.webp",
          alt: "A student smiling while building a small robot at a desk",
          position: "50% 40%",
        },
        href: "/families/online-academy",
        ariaLabel: "Skills for the future – explore the Online Academy",
      },
    ] as ParentFamilyCard[],
  },
  options: {
    id: "learning-options",
    eyebrow: "LEARNING OPTIONS",
    // Not "Find the right path for your child": the closing band says that (voice review, December 2026).
    headingStart: "Two ways",
    headingItalic: "to learn with us",
    // Not "Two ways to learn with 8billionideas – …": the heading says it (voice review, December 2026).
    text: "A recognised qualification, or flexible online learning across eight learning areas.",
    products: [
      {
        id: "international-gcse",
        // A quiet label in the card's header, beside its seal.
        label: "Awarded by OxfordAQA",
        title: "The International GCSE",
        text: "A skills-based, project-led qualification developed and awarded by OxfordAQA. Your child can study it from home, even if their school doesn’t offer it.",
        points: ["Two practical projects", "Awarded by OxfordAQA", "Studied from home"],
        cta: { label: "Explore the International GCSE", href: "/families/international-gcse" },
      },
      {
        id: "online-academy",
        label: null,
        title: "The Online Academy",
        text: "Flexible online learning for ages 5 to 18, helping your child build confidence, creativity and real-world skills.",
        points: ["Eight learning areas", "Learn from home", "A pathway to the International GCSE"],
        cta: { label: "Explore the Online Academy", href: "/families/online-academy" },
      },
    ],
  },
  // The eight learning areas (the logo's dots), with this page's own heading and lead.
  learningAreas: {
    headingStart: "Eight areas.",
    headingItalic: "A lifetime of possibilities.",
    lead: "Your child explores eight learning areas, building the skills they’ll use at school, at work and in life.",
    link: { label: "See how the Online Academy works", href: "/families/online-academy" },
  },
  // Approved figures only (CLAUDE.md: "350+ schools" and "1 million+ students" as big stat numbers). The
  // numbers count up once when the section scrolls into view (from 0 to `value`, then the figure as
  // written). No testimonials yet – a slot is left, commented out, on the page.
  whyUs: {
    eyebrow: "WHY 8BILLIONIDEAS",
    headingStart: "Why families choose",
    headingItalic: "8billionideas",
    stats: [
      { figure: "350+", text: "schools have partnered with us" },
      { figure: "1 million+", text: "students have learned with us" },
    ],
    partner: { title: "OxfordAQA’s teaching and learning partner", text: "for Global Skills Projects" },
    // The partner-schools band under the section (Cam, December 2026): a white panel that drops down to
    // show every logo. Hidden while SHOW_FAMILIES_SCHOOL_LOGOS is false: the image still includes two GEMS
    // crests ("JPS" and "JC"), which must come out before it's shown again.
    // LOGO PERMISSIONS TO BE CONFIRMED BEFORE LAUNCH (CLAUDE.md: logos need permission; Harrow is an open
    // item). Swap the path, size and alt text here to change it.
    schools: {
      headingStart: "Schools we’ve",
      headingItalic: "worked with",
      caption: "A selection of the more than 350 schools we’ve worked with",
      image: {
        src: "/images/families/school-logos.webp",
        width: 2000,
        height: 1125,
        alt: "Logos of schools that have partnered with 8billionideas",
      },
      openLabel: "See all schools",
      ariaLabel: "See all partner schools",
      closeLabel: "Close",
    },
  },
  faq: {
    heading: "Frequently asked questions",
    items: [
      {
        question: "Who is 8billionideas?",
        paragraphs: [
          "We’re a global education company helping young people build the skills, belief and values to thrive. We’ve partnered with more than 350 schools and reached more than 1 million students.",
        ],
      },
      {
        question: "Do I need to choose a course before enquiring?",
        paragraphs: ["No. Tell us a little about your child and we’ll recommend the right path."],
      },
      {
        question: "What ages do you cover?",
        paragraphs: ["Our learning is for children and young people aged 5 to 18. We’ll talk you through the options for your child’s age."],
      },
      {
        question: "Can my child learn alongside school?",
        paragraphs: ["Yes. Our learning can fit around your child’s existing education, whether they’re at school or learning at home."],
      },
      {
        question: "Can we join from anywhere in the world?",
        paragraphs: ["Yes. Tell us where you are and we’ll find the right route for your family."],
      },
      { question: "How much does it cost?", paragraphs: [FEES_ANSWER] },
      { question: "What happens after I enquire?", paragraphs: [AFTER_ENQUIRY_ANSWER] },
    ],
  },
  // The closing call to action: its button opens the enquiry pop-up with "Not sure yet" chosen.
  closing: {
    headingStart: "Let’s find the right path",
    headingItalic: "for your child",
    text: "Tell us a little about your child and where you’re based, and a member of our team will be in touch.",
    cta: "Find the right path",
    interest: "not-sure" as ParentInterest,
  },
  metaTitle: "Learning that prepares your child for life | 8billionideas for families",
  metaDescription:
    "8billionideas helps families access the International GCSE Global Skills Projects and flexible online learning from home, through our virtual school partners.",
};

// /families/international-gcse
export const parentsGcsePage = {
  hero: {
    eyebrow: "INTERNATIONAL GCSE",
    headingStart: "The International GCSE your child can take",
    headingItalic: "from home",
    // Names OxfordAQA with the qualification on its first mention.
    // "Your child's school doesn't need to offer it" is the heading of its own section further down.
    // The page's first mention: the full name, with "project-led" explained (voice review, December 2026).
    lead: "The OxfordAQA International GCSE Global Skills Projects: a skills-based qualification your child earns through two projects rather than exams.",
    primaryCta: ENQUIRE_NOW,
    secondaryCta: { label: "How it works", href: "#how-the-qualification-works" },
    // The hero's background (Cam, December 2026; gcse-hero-bg-v3.webp): the 8billionideas × OxfordAQA
    // logos on the right between violet and green arcs, shown whole beside the left-aligned text from
    // 1024px (ParentPageHero's graphic option) and as a zoomed band under the text below that, so both
    // logos stay fully visible and readable. The previous photo, /images/parents/parents-gcse-hero.webp, is
    // kept in public/images. Swap the path and alt here to change it.
    // Co-branded lockup – confirm OxfordAQA approval before launch.
    image: {
      src: "/images/families/gcse-hero-bg.webp",
      alt: "8billionideas and OxfordAQA International Qualifications logos.",
      position: { band: "100% 50%", background: "100% 50%" },
      graphic: { width: 1672, height: 941, zoomBand: true },
    },
  },
  // "Why it matters for your child" (Cam, December 2026): the heading, intro, three quick facts and an
  // "Enquire now" button on the left, six reason cards on the right. DRAFT – to be signed off; copy word
  // for word as supplied. The photo it replaced, /images/families/gcse-why-it-matters.webp, is kept in
  // public/images but no longer used: its source/licence was never confirmed.
  why: {
    eyebrow: "WHY THE INTERNATIONAL GCSE",
    headingStart: "Why it matters",
    headingItalic: "for your child",
    intro:
      "A new kind of International GCSE, built around the skills young people need now. Your child learns by doing – researching real issues, working with others and presenting their ideas – and earns a recognised qualification along the way.",
    // Each fact says something the cards don't (voice review, December 2026): OxfordAQA is card 01, the
    // two projects card 03. "Fits alongside…" is the FAQ's answer on other studies.
    facts: [
      // First teaching September 2026 (Cam, December 2026).
      "First taught in September 2026",
      "No exams – assessed through project work",
      "Fits alongside your child’s other studies",
    ],
    // No 60/40 bar in "Real issues, real projects": tried full width at the foot with more room above it, but it
    // made the card taller than the others and its labels wrapped at every width, so it was removed (Cam,
    // December 2026).
    cards: [
      // "INTERNATIONALLY RECOGNISED" TO CONFIRM WITH OXFORDAQA (CLAUDE.md open items: recognition claims).
      { title: "Internationally recognised", text: "An International GCSE, developed and awarded by OxfordAQA." },
      // The date and "no exams" are in the facts (voice review, December 2026).
      { title: "A new kind of GCSE", text: "Designed around the skills young people need for the future." },
      { title: "Real issues, real projects", text: "Your child explores issues that matter to them through two practical projects." },
      {
        title: "Skills that last",
        text: "Critical thinking, problem-solving, leadership, collaboration, research and report-writing – skills valued well beyond school.",
      },
      // THE ROUTE ON TO A-LEVELS AND THE INTERNATIONAL EPQ TO CONFIRM BEFORE LAUNCH (the only IEPQ wording on
      // the site is a partner's, which the families pages don't name).
      { title: "A head start", text: "Students can start from 13–14, building confidence early, with a clear route on to A-levels and the International EPQ." },
      // Was "Available wherever you live", which repeated "Studying from home" (voice review, December 2026);
      // now the FAQ's "Two years, with one project each year" and the projects' order.
      { title: "One project a year", text: "Two years, with an individual project first and a group project in the second." },
    ],
  },
  qualification: {
    id: "how-the-qualification-works",
    headingStart: "How the qualification",
    headingItalic: "works",
    projects: [
      {
        // "FIRST YEAR", not "YEAR 1", which parents read as the school year for ages 5–6 (voice review).
        label: "FIRST YEAR",
        title: "Individual project",
        // /qualifications' Individual Project line (gcse.projectThemes.individual.line), word for word except
        // the subject: "your child" for "students" (voice review, December 2026).
        text: "Your child chooses a topic that interests them and develops their own research question to investigate.",
        // From /qualifications: the individual project (gcse.qualification.projects) and what students do
        // throughout the qualification (Research, Plan, Create, Present, Reflect).
        points: [
          "Researches a topic of their own choice",
          "Plans, creates, presents and reflects on their work",
          "Produces an individual project that shows their understanding and ideas",
          "Builds the ability to work independently",
        ],
      },
      {
        label: "SECOND YEAR",
        title: "Group project",
        text: "Your child works with others on a student-led sustainability project, identifying a challenge that matters to them and developing solutions collaboratively.",
        // From /qualifications: the group sustainability action project (gcse.qualification.projects and
        // gcse.projectThemes.group).
        points: [
          "Explores a real-world sustainability issue as part of a team",
          "Plans a response and puts their ideas into action",
          "Produces a collaborative, student-led sustainability project",
          "Builds teamwork by developing solutions together",
        ],
      },
    ],
  },
  // The project themes and their example research questions come from /qualifications
  // (gcse.projectThemes.pillars), shown as a list (/qualifications has no theme descriptions).
  topics: {
    eyebrow: "PROJECT THEMES",
    themesLabel: "Project themes",
    questionLabel: "Example research question",
    // The individual project's topics (Cam, December 2026, DRAFT).
    headingStart: "Topics your child can explore",
    headingItalic: "in their individual project",
    lead: "In the individual project (60% of the qualification), your child chooses a topic that matters to them. Here are some of the areas they can explore.",
  },
  // /qualifications' approved assessment wording (gcse.qualification), word for word except the subject:
  // "your child" for "students" (voice review, December 2026).
  assessed: {
    headingStart: "How it’s",
    headingItalic: "assessed",
    text: "The Global Skills Projects qualification is assessed through two projects rather than a traditional written exam. Your child explores real-world topics, researches their ideas, works independently and collaboratively, and demonstrates what they’ve learned through practical work.",
    // The two parts and their weightings, from gcse.qualification.projects, word for word. label is the
    // short name in the assessment bar (ParentAssessmentBar, on /families' International GCSE card; Cam,
    // December 2026).
    parts: [
      {
        title: "Individual project",
        label: "Individual project",
        weighting: 60,
        text: "Your child chooses a topic to investigate, carries out research and develops an individual project that demonstrates their understanding, ideas and ability to work independently.",
      },
      {
        title: "Group sustainability action project",
        label: "Group project",
        weighting: 40,
        text: "Your child works with others to explore a sustainability issue, plan a response and put their ideas into action through a collaborative project.",
      },
    ],
    noExam: {
      title: "No written examination",
      text: "Your child is assessed through their project work, giving them the opportunity to demonstrate their learning in a different way.",
    },
  },
  fromHome: {
    eyebrow: "STUDYING FROM HOME",
    headingStart: "Your child’s school",
    headingItalic: "doesn’t need to offer it",
    // The agreed key message, with the qualification's proper name, spoken to the parent and "virtual
    // school partner" explained (voice review, December 2026; meaning unchanged).
    text: "Your child doesn’t need to attend a school that offers the Global Skills Projects to study for the qualification. Through 8billionideas, they can take it online with one of our virtual school partners – online schools we work with.",
    // DRAFT (December 2026).
    points: [
      { icon: "House", title: "Studied from home", text: "Your child takes the qualification remotely, wherever you live." },
      {
        icon: "Users",
        title: "Supported by a virtual school partner",
        text: "We’ll arrange access through one of our virtual school partners.",
      },
      { icon: "Award", title: "The same qualification", text: "Developed and awarded by OxfordAQA." },
    ],
  },
  // Shown again (December 2026), after how it's assessed. New questions DRAFT – confirm with the team;
  // the others are unchanged.
  faq: {
    heading: "Frequently asked questions",
    items: [
      {
        question: "What ages is it for?",
        paragraphs: [
          // DRAFT (December 2026), to match the Online Academy's timeline.
          "Students aged 11–12 can start with our foundation course, then move on to the International GCSE Global Skills Projects at 13–14. Younger children aged 5–11 can join the Online Academy.",
        ],
      },
      {
        question: "Does my child’s school need to offer it?",
        // Shortened: the full key message is the "Studying from home" section just above.
        paragraphs: ["No. Families can access the qualification through 8billionideas, even if their child’s school doesn’t offer it."],
      },
      { question: "Can my child study from home?", paragraphs: ["Yes. Your child studies online with one of the online schools we work with, and we’ll help arrange it."] },
      { question: "How long does it take?", paragraphs: ["Two years, with one project each year."] },
      { question: "How is it assessed?", paragraphs: ["Through your child’s two projects – there are no exams."] },
      {
        question: "Can my child take it alongside their other studies?",
        paragraphs: ["Yes – it’s designed to sit alongside your child’s other studies, at school or at home."],
      },
      {
        question: "Who awards the qualification?",
        paragraphs: ["OxfordAQA – with 8billionideas as OxfordAQA’s teaching and learning partner for Global Skills Projects."],
      },
      {
        question: "How much time does it take each week?",
        paragraphs: ["It depends on your child’s route – we’ll talk you through the weekly commitment on a call."],
      },
      { question: "How much does it cost?", paragraphs: [FEES_ANSWER] },
      { question: "What happens after we enquire?", paragraphs: [AFTER_ENQUIRY_ANSWER] },
      { question: "How do we get started?", paragraphs: ["Get in touch and we’ll set up a call to talk you through the next steps."] },
    ],
  },
  metaTitle: "The International GCSE your child can take from home | 8billionideas",
  metaDescription:
    "A skills-based, project-led qualification, developed and awarded by OxfordAQA – and your child’s school doesn’t need to offer it.",
};

// /families/online-academy
export const parentsOnlineAcademyPage = {
  hero: {
    eyebrow: "ONLINE ACADEMY",
    headingStart: "Online learning that fits",
    headingItalic: "around your family",
    lead: "Online learning from home that helps your child build confidence, creativity and real-world skills – wherever you live.",
    primaryCta: ENQUIRE_NOW,
    secondaryCta: { label: "How it works", href: "#how-learning-works" },
    // The background (Cam, December 2026): eight icons on the right, over a soft violet arc. Decorative
    // (alt ""), as the heading carries the meaning. Cropped from the right in the band below 1024px, so
    // all eight icons stay in frame. Swap the path here to change it.
    image: {
      src: "/images/families/online-academy-hero.webp",
      alt: "",
      position: { band: "100% 50%", background: "100% 50%" },
      graphic: { width: 1672, height: 941 },
    } as ParentHeroImage | null,
  },
  // Who it's for (Cam, December 2026): in the style of the GCSE page's "Why it matters" – the heading,
  // intro, three quick facts and Enquire now on the left; on the right a "Which sounds most like you?"
  // picker (four first-person options, each with its own answer and link). DRAFT – to be signed off.
  whoFor: {
    eyebrow: "WHO IT’S FOR",
    headingStart: "Is the Online Academy",
    headingItalic: "right for your child?",
    intro: "Families come to us for different reasons. Choose the one that sounds most like you.",
    facts: ["Ages 5 to 18", "Learn from anywhere in the world", "A route to the International GCSE"],
    pickerLabel: "WHICH SOUNDS MOST LIKE YOU?",
    // icon: a lucide icon name (ParentWhoForPicker). link: href (a page or an #anchor on this page) or
    // enquire (opens the enquiry pop-up with that interest).
    options: [
      {
        icon: "Globe",
        label: "We travel or are relocating",
        title: "Learning that moves with you",
        text: "Your child keeps learning wherever you are, so a move doesn’t mean starting again. All they need is a computer and a reliable internet connection.",
        link: { label: "Talk to us about your move", enquire: "online-academy" },
      },
      {
        icon: "Sparkles",
        label: "My child wants more than school offers",
        title: "Go beyond the classroom",
        text: "Practical projects and challenges that build confidence, creativity and real-world skills, alongside your child’s usual studies.",
        link: { label: "Explore the eight learning areas", href: "#learning-areas" },
      },
      {
        icon: "House",
        label: "We home-school",
        title: "Structure for learning at home",
        text: "A skills-based programme across eight learning areas that complements home education, with projects, challenges and discussion.",
        link: { label: "See how learning works", href: "#how-learning-works" },
      },
      {
        icon: "GraduationCap",
        label: "We want a recognised qualification",
        title: "A route to the International GCSE",
        text: "Your child can work towards the International GCSE Global Skills Projects, developed and awarded by OxfordAQA – even if their school doesn’t offer it.",
        link: { label: "Explore the International GCSE", href: "/families/international-gcse" },
      },
    ] as ParentWhoForOption[],
  },
  howLearning: {
    id: "how-learning-works",
    headingStart: "How learning",
    headingItalic: "works",
    // Partner-neutral, from the Online Academy option on the partner pages ("Structured content and
    // activities"; "Development of confidence, creativity, and future-ready skills").
    lead: "Your child works through structured content and activities that develop confidence, creativity and future-ready skills.",
    // Three numbered steps (DRAFT, December 2026).
    steps: [
      {
        title: "Online sessions",
        text: "Your child joins online sessions from home. They explore new topics through discussion, activities and challenges.",
      },
      {
        title: "Projects and challenges",
        text: "Learning is put into practice through hands-on projects. Your child researches real issues, develops ideas and presents what they’ve created.",
      },
      {
        title: "Support and feedback",
        text: "Your child receives guidance and feedback along the way. It helps them reflect, improve and stay on track.",
      },
    ],
  },
  qualification: {
    eyebrow: "A ROUTE TO A QUALIFICATION",
    headingStart: "Work towards",
    headingItalic: "the International GCSE",
    // The page's first mention of the qualification, with OxfordAQA.
    // Not "work towards" again: the heading says it.
    text: "The Online Academy can lead on to the International GCSE Global Skills Projects, developed and awarded by OxfordAQA.",
    cta: { label: "Find out more", href: "/families/international-gcse", ariaLabel: "Find out more about the International GCSE" },
    // The progression timeline (December 2026). DRAFT – confirm with the team. /qualifications gives year
    // groups, not ages: a foundation route (Year 7, then the qualification in Years 8–9), an accelerated
    // route (Year 9) and a traditional route (Years 10–11).
    timeline: [
      {
        ages: "Ages 5–11",
        // Not "Critical Curriculum", the schools product (voice review, December 2026).
        title: "Online Academy",
        text: "Skills-based learning across eight learning areas, building confidence, creativity and real-world skills.",
      },
      { ages: "Ages 11–12", title: "Foundation course", text: "Build the core skills and get ready for the qualification." },
      {
        ages: "Ages 13–14",
        title: "International GCSE Global Skills Projects",
        text: "Two practical projects over two years, developed and awarded by OxfordAQA.",
        // The staircase's goal step: a small mint pill (Cam, December 2026).
        badge: "Qualification",
      },
      {
        ages: "Ages 14–18",
        title: "Career and life skills",
        text: "Continue the journey with courses that build career skills and life skills, ready for the next step after school.",
      },
    ],
  },
  faq: {
    heading: "Frequently asked questions",
    items: [
      {
        question: "What ages is it for?",
        // DRAFT (December 2026), to match the timeline; "the eight learning areas" instead of "Critical
        // Curriculum", the schools product (voice review, December 2026).
        paragraphs: [
          "From age 5 to 18. Children aged 5–11 learn across our eight learning areas, students aged 11–12 can take our foundation course, students aged 13–14 can work towards the International GCSE Global Skills Projects, and students aged 14–18 can continue building career and life skills.",
        ],
      },
      // New questions DRAFT (December 2026) – confirm with the team.
      {
        question: "What will my child learn?",
        paragraphs: [
          "Your child explores eight learning areas – from entrepreneurship and leadership to wellbeing and financial literacy – building eight skills they’ll use for life.",
        ],
      },
      {
        question: "Can we join from anywhere in the world?",
        paragraphs: ["Yes. Tell us where you are and we’ll recommend the right virtual school partner – one of the online schools we work with – for your family."],
      },
      {
        question: "How much time does it take each week?",
        paragraphs: ["It depends on your child’s route – we’ll talk you through it on a call."],
      },
      {
        question: "Can it lead to a qualification?",
        paragraphs: ["Yes – your child can work towards the International GCSE Global Skills Projects, developed and awarded by OxfordAQA."],
      },
      { question: "What does my child need?", paragraphs: ["A computer and a reliable internet connection."] },
      { question: "How much does it cost?", paragraphs: [FEES_ANSWER] },
      { question: "What happens after we enquire?", paragraphs: [AFTER_ENQUIRY_ANSWER] },
      { question: "How do we get started?", paragraphs: ["Get in touch and we’ll set up a call to talk you through everything."] },
    ],
  },
  metaTitle: "Online learning that fits around your family | 8billionideas",
  metaDescription:
    "Online learning from home that helps your child build confidence, creativity and real-world skills – wherever you live.",
};

// "The people behind it" on /families/about: hidden until there's an approved note and photo.
export const SHOW_FAMILIES_TEAM = false;

// /families/about's photos (ParentImageSlot; Cam's final set, December 2026), WebP in
// public/images/families/about/. ALT-about-learning-workshop-day.webp there is a spare for the learning
// card. src null shows a placeholder with the label instead; position is the crop (CSS object-position).
// No photos of real children without confirmed consent: awaitingConsent true keeps the placeholder on the page
// (and the photo's file out of git) until it's confirmed.
export type ParentImage = { src: string | null; alt: string; label: string; position: string; awaitingConsent?: boolean };

export const aboutImages = {
  // 1600 × 1200 (4:3)
  hero: {
    // Waiting for consent (Cam, December 2026). The file is on Cam's computer only, listed in
    // .git/info/exclude. Once consent is confirmed: add the file with "git add -f", then remove awaitingConsent.
    awaitingConsent: true,
    src: "/images/families/about/about-hero-students-presenting.webp",
    alt: "Students presenting an app they designed to their classmates",
    label: "Hero photo – young people learning together / parent and child",
    position: "50% 50%",
  },
  // 1600 × 1200 (4:3)
  story: {
    src: "/images/families/about/about-story-team-in-school.webp",
    alt: "Two members of the 8billionideas team at a school event",
    label: "Story photo – early days / team in a school",
    position: "50% 0%",
  },
  // 2400 × 1050 (16:7); keep faces near the middle
  beliefs: {
    src: "/images/families/about/about-belief-showcase.webp",
    alt: "A facilitator leading a student showcase in a school theatre",
    label: "Belief photo – student presenting a project",
    position: "50% 50%",
  },
  // 1500 × 1000 (3:2)
  learning: {
    src: "/images/families/about/about-learning-student-paintings.webp",
    alt: "Six colourful cupcake paintings made by students during a wellbeing day",
    label: "Learning photo – hands-on project",
    position: "50% 50%",
  },
  // 1500 × 1000 (3:2)
  internationalGcse: {
    src: "/images/families/about/about-gcse-classroom.webp",
    alt: "International GCSE students starting their first Global Skills Projects lesson",
    label: "International GCSE photo – student working on a project",
    position: "50% 50%",
  },
  // 1500 × 1000 (3:2)
  onlineAcademy: {
    src: "/images/families/family-learning-1-home.webp",
    alt: "A parent and her daughter working through a lesson together at home",
    label: "Online Academy photo – child learning from home",
    position: "50% 50%",
  },
  // 1200 × 1500 (4:5); only shown when SHOW_FAMILIES_TEAM is true
  team: {
    src: "/images/families/about/about-team-david-presenting.webp",
    alt: "Our CEO presenting to educators at Global Skills Week in Dubai",
    label: "Founder/team photo",
    position: "50% 50%",
  },
} as Record<
  "hero" | "story" | "beliefs" | "learning" | "internationalGcse" | "onlineAcademy" | "team",
  ParentImage
>;

// /families/about (rebuilt for parents, December 2026). DRAFT – to be signed off. Only facts already on
// /about (src/content/about-story.ts, AboutContent), the approved figures and the approved OxfordAQA
// wording. Two lines are interim wording for marketing review (Cam, December 2026), each with its open
// question in a comment beginning TO CONFIRM. The page stays noindex until those are settled.
export const parentsAboutPage = {
  hero: {
    eyebrow: "ABOUT US",
    headingStart: "Learning that prepares young people",
    headingItalic: "for life",
    // /about's hero paragraph, its first part.
    lead: "We’re a team of educators, creators and people who care deeply about what happens to young people beyond the classroom.",
    secondaryCta: { label: "See what we do", href: "#what-we-do" },
  },
  // /about's story (chapters 01–03 and 06), shortened: 120 words at most.
  story: {
    eyebrow: "OUR STORY",
    headingStart: "It started with",
    headingItalic: "a slightly crazy idea",
    paragraphs: [
      "It was 2021, and everyone was stuck at home. A few of us got together in Surbiton, put together a couple of entrepreneurship programmes and took them into schools.",
      "Students got stuck in. But it was the parents that really got us. They’d come up to us, genuinely emotional about what their children had achieved, and ask the same question: “Why hasn’t anyone done this before?”",
      "So we kept going, building lessons across careers, wellbeing and beyond for ages 5 to 18. Now we’re opening that learning to families too, so your child can take part from home, even if their school doesn’t offer it.",
    ],
    // The approved figures, with /families' lines.
    stats: parentsHome.whyUs.stats,
  },
  // Our mission: aboutMission (src/content/about.ts), in the same band as /about (MissionBand).
  beliefs: {
    eyebrow: "WHAT WE BELIEVE",
    // From /about's "Why we care".
    headingStart: "Being ready for the world",
    headingItalic: "takes more than knowledge",
    cards: [
      {
        icon: "GraduationCap",
        title: "More than grades",
        text: "Confidence to speak up, judgement to make decisions, resilience when things go wrong. We’ve never believed these are extras.",
      },
      {
        icon: "Lightbulb",
        title: "Learning by doing",
        text: "Your child works on real projects: researching issues, developing ideas and presenting what they’ve created.",
      },
      {
        icon: "Sparkles",
        title: "Belief in what they can do",
        text: "We want to give your child more opportunities, more confidence and more belief in what they’re capable of.",
      },
    ],
  },
  whatWeDo: {
    id: "what-we-do",
    eyebrow: "WHAT WE DO",
    headingStart: "How your child",
    headingItalic: "can learn with us",
    blocks: [
      {
        image: aboutImages.learning,
        title: "The learning",
        text: "Practical, project-based learning across eight areas, from entrepreneurship and leadership to wellbeing and financial literacy.",
      },
      {
        image: aboutImages.internationalGcse,
        // The page's first mention of the qualification: its full name (CLAUDE.md).
        title: "The OxfordAQA International GCSE Global Skills Projects",
        text: "A skills-based qualification your child earns through two projects rather than exams. OxfordAQA develops and awards the qualification, and 8billionideas is OxfordAQA’s teaching and learning partner for Global Skills Projects.",
        link: { label: "Explore the International GCSE", href: "/families/international-gcse" },
      },
      {
        image: aboutImages.onlineAcademy,
        title: "The Online Academy",
        text: "Flexible online learning from home, for ages 5 to 18.",
        // Interim. TO CONFIRM: "We work with trusted, accredited online school partners to deliver the Online
        // Academy, and we stay your point of contact throughout." – are all the partners accredited, and is
        // "trusted" approved?
        note: "Some parts of the Online Academy are delivered with our online school partners. We’ll explain exactly how it works for your child when we talk.",
        link: { label: "Explore the Online Academy", href: "/families/online-academy" },
      },
    ] as { image: ParentImage; title: string; text: string; note?: string; link?: { label: string; href: string } }[],
  },
  // Hidden while SHOW_FAMILIES_TEAM is false. TO CONFIRM: a short note to parents from our founder/CEO or the
  // team, with their name and role (null shows nothing), and a photo (aboutImages.team).
  team: {
    eyebrow: "OUR TEAM",
    headingStart: "The people",
    headingItalic: "behind it",
    note: null as string | null,
  },
  // The steps say only what the families FAQs already do (a call, fees, the weekly commitment).
  steps: {
    eyebrow: "GETTING STARTED",
    headingStart: "What happens when",
    headingItalic: "you get in touch",
    // Interim. TO CONFIRM: whether each family has one point of contact at 8billionideas throughout.
    lead: "We’ll be your first point of contact and guide you through every step.",
    items: [
      {
        title: "Tell us about your child",
        text: "Share their age, where you’re based and how they’re learning at the moment.",
      },
      {
        title: "We talk you through the options",
        text: "On a call, we’ll go through what could suit your child, including fees and the weekly commitment.",
      },
      {
        title: "We help you choose the right route",
        text: "We’ll recommend the route that fits your child best and explain how to get started.",
      },
    ],
  },
  metaTitle: "About us | 8billionideas for families",
  metaDescription:
    "Who we are, how 8billionideas started and what we believe about preparing young people for life.",
};

// /families/contact
export const parentsContactPage = {
  eyebrow: "CONTACT US",
  headingStart: "Get in",
  headingItalic: "touch",
  lead: "Have a question about our programmes, online learning or anything else? We’re here to help.",
  // The lead while the enquiry form is on the page (FAMILIES_ENQUIRY_FORM_ENABLED in src/lib/site-config.ts).
  formLead: "Tell us a little about your child and where you’re based, and a member of our team will be in touch to discuss the next steps.",
  photo: {
    src: "/images/families/families-contact-student.webp",
    alt: "A smiling girl with headphones learning online at home",
  },
  card: {
    heading: "Email our team",
    text: "We’d love to hear from you. Whether you’re exploring our qualifications, need help with your child’s learning or just have a quick question, drop us an email.",
  },
  // icon: a lucide icon name (FamiliesGetInTouch).
  benefits: [
    { icon: "Headphones", title: "Friendly support", text: "We’re here to help." },
    { icon: "Zap", title: "Quick response", text: "Within one working day." },
    { icon: "Globe", title: "Global education", text: "From anywhere in the world." },
  ],
  metaTitle: "Contact us | 8billionideas for families",
  metaDescription: "Have a question about our programmes, online learning or anything else? We’re here to help.",
};

// The enquiry form, off while FAMILIES_ENQUIRY_FORM_ENABLED (src/lib/site-config.ts) is false: in the
// pop-up from every "Enquire now" button and inline on /families/contact
// (src/components/parents/ParentEnquiryForm.tsx). The privacy lines, marketing checkbox and the
// sending-failed message are the /contact form's.
export const parentEnquiry = {
  title: "Tell us about your child",
  interests: {
    "international-gcse": "International GCSE",
    "online-academy": "Online Academy",
    "not-sure": "Not sure yet",
  } satisfies Record<ParentInterest, string>,
  schoolingOptions: ["Attends a school", "Home-schooled", "Other"],
  labels: {
    firstName: "Parent first name",
    lastName: "Last name",
    email: "Email",
    phone: "Phone / WhatsApp",
    country: "Country",
    childAge: "Child’s age",
    yearGroup: "Year group or grade",
    schooling: "Current schooling",
    interest: "Interested in",
    message: "Message",
  },
  optional: "(optional)",
  choose: "Please choose",
  countryPlaceholder: "Start typing to search",
  countryNoMatch: "No matching countries",
  errors: {
    firstName: "Please enter your first name",
    lastName: "Please enter your last name",
    email: "Please enter a valid email address",
    country: "Please choose your country from the list",
    childAge: "Please enter your child’s age",
    schooling: "Please choose your child’s current schooling",
    interest: "Please choose what you’re interested in",
  },
  // The Contact form's marketing checkbox (HubSpot subscription type 7269415), unticked by default.
  optIn: "Send me updates from 8billionideas, including programmes, events, resources for schools and our newsletter.",
  unsubscribe: "You can unsubscribe from our emails at any time using the link in any email or by contacting",
  submit: "Send enquiry",
  submitting: "Sending…",
  // "Thanks, Sam! A member of our team will be in touch soon."
  success: (firstName: string) => `Thanks, ${firstName}! A member of our team will be in touch soon.`,
  failure: "Something went wrong sending your message. Please try again, or email hello@8billionideas.com.",
  privacy: "For more information on how we use your data, please see our",
  privacyLink: "Privacy Policy",
  consent:
    "By clicking submit below, you consent to allow 8billionideas to store and process the personal information submitted above to provide you the content requested.",
};

// The page each enquiry comes from, for HubSpot's page name ("Families – International GCSE enquiry"),
// and the interest the form starts with (none on the pages about both).
export const parentEnquiryPages: Record<string, { name: string; interest: ParentInterest | "" }> = {
  "/families": { name: "Home", interest: "" },
  "/families/international-gcse": { name: "International GCSE", interest: "international-gcse" },
  "/families/online-academy": { name: "Online Academy", interest: "online-academy" },
  "/families/about": { name: "About us", interest: "" },
  "/families/contact": { name: "Contact us", interest: "" },
};

export const parentEnquiryPage = (pathname: string): { name: string; interest: ParentInterest | "" } =>
  parentEnquiryPages[pathname.replace(/\/$/, "")] ?? { name: "Families", interest: "" };
