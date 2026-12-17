// The parent-facing side (/parents): one 8billionideas experience built around the International GCSE
// and the Online Academy, with enquiries coming straight to 8billionideas.
//
// DRAFT – to be signed off. All of the copy below.
//
// Sources: /qualifications (src/content/gcse.ts), the /minerva and /gec-academy pages
// (src/content/minerva.ts, src/content/gec-academy.ts) and the schools pages, rewritten for parents.
// Only what's true for every virtual school partner is used: no partner names, links or forms, no
// prices, discount codes, timetables, hours, platforms, age ranges or intakes, and no unconfirmed
// statistics or testimonials. Where partners differ, the copy says we'll talk families through the
// options. No safeguarding claims (an open item in CLAUDE.md).

export type ParentInterest = "international-gcse" | "online-academy" | "not-sure";

export const ENQUIRE_NOW = "Enquire now";

// The three steps, on /parents ("How it works") and /parents/online-academy ("How do I get started?").
export const parentSteps = [
  { number: "01", title: "Explore the options" },
  { number: "02", title: "Tell us about your child" },
  { number: "03", title: "We’ll recommend the right route and introduce you to the right virtual school partner" },
];

// The closing band on /parents, /parents/international-gcse and /parents/online-academy. Its button
// opens the enquiry pop-up (with "Interested in" set by the page).
export const parentEnquiryBand = {
  heading: "Find the right learning pathway for your child.",
  text: "Whether you’re exploring the International GCSE or looking for a flexible online learning experience, our team can help you understand the options available. Tell us a little about your child and where you’re based, and a member of our team will be in touch to discuss the next steps.",
  cta: ENQUIRE_NOW,
};

// /parents
export const parentsHome = {
  eyebrow: "FOR PARENTS",
  // headingStart, then headingItalic in italic accent green.
  headingStart: "Online learning and an internationally recognised qualification,",
  headingItalic: "wherever you are",
  // The page's first mention of the qualification, so its full name.
  lead: "8billionideas helps families access flexible online learning and the OxfordAQA International GCSE Global Skills Projects.",
  // Behind the heading, fading to paper. An approved site photo (adults only; also the /contact hero).
  image: {
    src: "/images/contact/hero-v2.webp",
    alt: "People working at laptops around a long table in a bright, plant-filled office",
  },
  primaryCta: ENQUIRE_NOW,
  secondaryCta: "Explore the options",
  options: [
    {
      id: "international-gcse",
      heading: "International GCSE",
      points: [
        "A recognised International GCSE, earned through two practical projects",
        "Your child’s school doesn’t need to offer it",
        "Can be completed from home",
        "Developed and awarded by OxfordAQA",
      ],
      cta: "Find out more",
      ctaLabel: "Find out more about the International GCSE",
      href: "/parents/international-gcse",
    },
    {
      id: "online-academy",
      heading: "Online Academy",
      // "Flexible", not "live": live sessions are on one partner's page only. "Supported by
      // experienced teachers" is left out: neither partner's page says it.
      points: [
        "Learn from home, wherever you live",
        "Flexible online learning",
        "Builds confidence, creativity and real-world skills",
      ],
      cta: "Find out more",
      ctaLabel: "Find out more about the Online Academy",
      href: "/parents/online-academy",
    },
  ],
  howItWorksHeading: "How it works",
  metaTitle: "Online learning and the International GCSE for your child | 8billionideas",
  metaDescription:
    "8billionideas helps families access flexible online learning and the OxfordAQA International GCSE Global Skills Projects, wherever they live.",
};

// /parents/international-gcse: from /qualifications, rewritten for parents.
export const parentsGcsePage = {
  // The page's first mention of the qualification, so its full name.
  eyebrow: "OXFORDAQA INTERNATIONAL GCSE GLOBAL SKILLS PROJECTS",
  headingStart: "Your child can take the International GCSE",
  headingItalic: "Global Skills Projects",
  lead: "Even if their school doesn’t offer it, your child can complete this skills-based, project-led qualification with us.",
  whatIsIt: {
    heading: "What is the International GCSE Global Skills Projects?",
    // /qualifications' hero, word for word.
    text: "Students earn an International GCSE through two practical projects exploring topics such as sustainability, technology and entrepreneurship. OxfordAQA develops and awards the qualification, with 8billionideas acting as OxfordAQA’s teaching and learning partner for Global Skills Projects.",
  },
  why: {
    heading: "Why might my child want to study it?",
    intro:
      "Not every student learns or demonstrates their abilities in the same way. The qualification combines practical, project-based learning with a recognised International GCSE.",
    points: [
      {
        title: "A recognised qualification for practical learning",
        text: "Your child works towards an International GCSE through research and projects.",
      },
      {
        title: "A different approach to assessment",
        text: "With no written examination, your child shows what they understand through independent and collaborative project work.",
      },
      {
        title: "Skills alongside academic subjects",
        text: "A chance to practise research, communication, collaboration and problem-solving alongside their other studies.",
      },
      {
        title: "Learning connected to the real world",
        text: "Projects connect learning to real-world topics and challenges.",
      },
    ],
  },
  topics: {
    heading: "What skills and topics does it cover?",
    text: "Your child can explore a wide range of real-world topics, from sustainability and technology to entrepreneurship and wellbeing, and develop their own questions to investigate.",
    themesLabel: "Project themes",
    // /qualifications' project themes.
    themes: [
      "Entrepreneurship",
      "Careers",
      "Wellbeing",
      "Leadership",
      "Performance",
      "Financial Literacy",
      "Sustainability",
      "Technology",
    ],
    stepsLabel: "Throughout the qualification, students",
    steps: ["Research", "Plan", "Create", "Present", "Reflect"],
  },
  assessed: {
    heading: "How is it assessed?",
    text: "There are no exams. The qualification is assessed through two projects rather than a traditional written exam, so your child demonstrates what they’ve learned through practical work.",
  },
  howItWorks: {
    heading: "How does the qualification work?",
    text: "Your child completes two projects over two years.",
    projects: [
      {
        eyebrow: "YEAR 1 · 60%",
        title: "Individual Project",
        text: "Students choose a topic to investigate, carry out research and develop an individual project that demonstrates their understanding, ideas and ability to work independently.",
        image: {
          src: "/images/gcse/project-individual-photo.webp",
          position: "70% center",
          alt: "A student writing notes beside a laptop while researching a project",
        },
      },
      {
        eyebrow: "YEAR 2 · 40%",
        title: "Group Sustainability Action Project",
        text: "Students work together to explore a sustainability issue, plan a response and put their ideas into action through a collaborative project.",
        image: {
          src: "/images/gcse/project-group-photo.webp",
          position: "85% center",
          alt: "Two students working together on a garden project outdoors",
        },
      },
    ],
  },
  fromHome: {
    heading: "Can my child complete it from home?",
    text: "Yes. Your child can access the qualification remotely through one of our virtual school partners, so they can study from home, wherever you live.",
  },
  school: {
    heading: "Does my child’s school need to offer it?",
    // The agreed key message, word for word.
    text: "Your child doesn’t need to attend a school that offers the Global Skills GCSE to study the qualification. Through 8billionideas, families can explore how their child can access the qualification remotely through one of our virtual school partners.",
  },
  metaTitle: "The International GCSE Global Skills Projects for your child | 8billionideas",
  metaDescription:
    "Your child doesn’t need to attend a school that offers it: they can study the OxfordAQA International GCSE Global Skills Projects remotely through one of our virtual school partners.",
};

// /parents/online-academy: one 8billionideas offering, from the /minerva and /gec-academy content with
// everything partner-specific taken out (platforms, hours, timetables, prices, year groups).
export const parentsOnlineAcademyPage = {
  eyebrow: "ONLINE ACADEMY",
  headingStart: "Flexible online learning,",
  headingItalic: "wherever you are",
  lead: "Engaging online programmes that help young people build confidence, creativity and real-world skills.",
  whatIsIt: {
    heading: "What is the Online Academy?",
    text: "The 8billionideas Online Academy is a structured online programme that helps young people build confidence, creativity and real-world skills. It’s offered through our virtual school partners, so your child can learn from home, wherever you live.",
  },
  homeLearning: {
    heading: "How does home learning work?",
    text: "Your child accesses their course materials online. Learning is designed for flexibility: students work independently, complete tasks and watch tutorials. All they need to get started is a device with internet access.",
  },
  experience: {
    heading: "What does a typical learning experience look like?",
    points: [
      "Structured content and activities",
      "Tutorials to watch and tasks to complete",
      "Practical projects and challenges",
      "A portfolio of work your child builds as they go",
    ],
  },
  support: {
    heading: "How are students supported?",
    text: "Parents receive periodic updates, and students have a portfolio of work they can share with you at the end of each module.",
  },
  curriculum: {
    heading: "What does the curriculum include?",
    intro: "The Online Academy is built around six pillars, designed to give young people the toolkit for a successful, balanced life.",
    // The approved pillar names and order; the lines are the /gec-academy curriculum's.
    pillars: [
      { name: "Entrepreneurship", text: "Build an idea into something real." },
      { name: "Leadership", text: "Lead others, and yourself." },
      { name: "Wellbeing", text: "Look after your own and others’ wellbeing." },
      { name: "Performance", text: "Understand how health and performance connect." },
      { name: "Careers", text: "Prepare for a changing working world." },
      { name: "Financial Literacy", text: "Make confident decisions about money." },
    ],
  },
  qualifications: {
    heading: "What qualifications can students work towards?",
    // The page's first mention of the qualification, so its full name.
    text: "Students can also work towards the OxfordAQA International GCSE Global Skills Projects: a recognised International GCSE, earned through two practical projects.",
    link: "Find out about the International GCSE",
    href: "/parents/international-gcse",
  },
  getStarted: {
    heading: "How do I get started?",
  },
  faq: {
    heading: "Common questions",
    items: [
      {
        question: "What does my child need to get started?",
        paragraphs: ["A device with internet access and curiosity."],
      },
      {
        question: "What ages is it for?",
        paragraphs: ["Programmes are available for a range of ages – we’ll talk you through the options."],
      },
      {
        question: "Does my child need to sit exams for the International GCSE?",
        paragraphs: ["No. There are no exams with the International GCSE Global Skills Projects: it’s assessed entirely through project work."],
      },
    ],
  },
  metaTitle: "The Online Academy: flexible online learning for your child | 8billionideas",
  metaDescription:
    "The 8billionideas Online Academy: structured online learning that helps young people build confidence, creativity and real-world skills, from home, wherever you live.",
};

// /parents/contact
export const parentsContactPage = {
  eyebrow: "CONTACT US",
  heading: "Get in touch",
  lead: "Tell us a little about your child and where you’re based, and a member of our team will be in touch to discuss the next steps.",
  metaTitle: "Contact us | 8billionideas for parents",
  metaDescription:
    "Tell us a little about your child and where you’re based, and a member of the 8billionideas team will be in touch to discuss the next steps.",
};

// The enquiry form: in the pop-up from every "Enquire now" button and inline on /parents/contact
// (src/components/parents/ParentEnquiryForm.tsx). The privacy lines, marketing checkbox and the
// sending-failed message are the /contact form's.
export const parentEnquiry = {
  title: "Tell us a bit more",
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
    yearGroup: "Child’s current year group",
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

// The page each enquiry comes from, for HubSpot's page name ("Parents – International GCSE enquiry"),
// and the interest the form starts with (none on the pages about both).
export const parentEnquiryPages: Record<string, { name: string; interest: ParentInterest | "" }> = {
  "/parents": { name: "Home", interest: "" },
  "/parents/international-gcse": { name: "International GCSE", interest: "international-gcse" },
  "/parents/online-academy": { name: "Online Academy", interest: "online-academy" },
  "/parents/about": { name: "About us", interest: "" },
  "/parents/contact": { name: "Contact us", interest: "" },
};

export const parentEnquiryPage = (pathname: string): { name: string; interest: ParentInterest | "" } =>
  parentEnquiryPages[pathname.replace(/\/$/, "")] ?? { name: "Parents", interest: "" };
