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

// The closing band on /parents, /parents/international-gcse and /parents/online-academy. Its button
// opens the enquiry pop-up (with "Interested in" set by the page).
export const parentEnquiryBand = {
  heading: "Find the right learning pathway for your child.",
  text: "Whether you’re exploring the International GCSE or looking for a flexible online learning experience, our team can help you understand the options available. Tell us a little about your child and where you’re based, and a member of our team will be in touch to discuss the next steps.",
  cta: ENQUIRE_NOW,
};

// "How it works", on /parents and /parents/online-academy: the schools' closing band (BookDemoSection)
// with this copy and an "Enquire now" button. The email address is plain text, not a link.
export const parentHowItWorks = {
  eyebrow: "GET IN TOUCH",
  headingLead: "How it",
  headingEmphasis: "works",
  line: "Get in touch with us at hello@8billionideas.com and we’ll set up a call to take you through everything – the options, how it works and the next steps for your child.",
};

// The International GCSE section on /parents and /parents/online-academy: the homepage's
// qualification section (QualificationSection) with this copy. The school delivery cards and the
// champion schools strip are left out.
export const parentQualification = {
  eyebrow: "A RECOGNISED QUALIFICATION",
  headingLine1: "Your child can take the International GCSE,",
  headingLine2: "even if their school doesn’t offer it",
  body: "Your child can work towards the OxfordAQA International GCSE Global Skills Projects: an International GCSE earned through two practical projects exploring topics such as sustainability, technology and entrepreneurship.",
  introLead: "A recognised qualification,",
  introEmphasis: "studied from home",
  // The agreed key message, word for word.
  introText:
    "Your child doesn’t need to attend a school that offers the Global Skills GCSE to study the qualification. Through 8billionideas, families can explore how their child can access the qualification remotely through one of our virtual school partners.",
  claims: ["Full International GCSE", "Project-based learning and assessment", "No written examination"],
  lockupCaptions: ["Qualification & assessment expertise", "Teaching and learning partner"] as [string, string],
  cta: { label: "Explore the International GCSE", href: "/parents/international-gcse" },
};

// The six pillars carousel's heading (the homepage's PillarCarousel, without the "Coming soon"
// pillars), on /parents and /parents/online-academy.
export const parentPillars = {
  eyebrow: "THE ONLINE ACADEMY",
  headingLine1: "What your child learns through",
  headingLine2: "the Online Academy",
  subheading:
    "The Online Academy is built around six pillars, designed to give young people the toolkit for a successful, balanced life. Your child learns from home, wherever you live, through one of our virtual school partners.",
};

// /parents
export const parentsHome = {
  // The homepage hero (HeroFrame): heading, then headingItalic in italic accent green.
  headingStart: "Online learning and an internationally recognised qualification,",
  headingItalic: "wherever you are",
  // The page's first mention of the qualification, so its full name.
  lead: "8billionideas helps families access flexible online learning and the OxfordAQA International GCSE Global Skills Projects, wherever they live.",
  primaryCta: ENQUIRE_NOW,
  secondaryCta: { label: "Explore the International GCSE", href: "/parents/international-gcse" },
  // The homepage's skills section, with a button to the Online Academy.
  skills: {
    eyebrow: "BUILT FOR LIFE",
    headingLine1: "8 transferable skills",
    headingLine2: "that grow with your child",
    intro:
      "We believe the skills young people develop are just as important as the knowledge they gain. That’s why these eight skills run through everything your child learns, giving them the opportunity to build on their learning and become more confident using it in different situations.",
  },
  skillsCta: { label: "Explore the Online Academy", href: "/parents/online-academy" },
  metaTitle: "Online learning and the International GCSE for your child | 8billionideas",
  metaDescription:
    "8billionideas helps families access flexible online learning and the OxfordAQA International GCSE Global Skills Projects, wherever they live.",
};

// /parents/international-gcse: the /qualifications sections, rewritten for parents.
export const parentsGcsePage = {
  // The /qualifications hero. The page's first mention of the qualification, so its full name.
  hero: {
    eyebrow: "OXFORDAQA INTERNATIONAL GCSE GLOBAL SKILLS PROJECTS",
    headingLine1: "A recognised International GCSE,",
    headingLine2: "wherever your child learns",
    subline:
      "Your child doesn’t need to attend a school that offers it. Students earn an International GCSE through two practical projects exploring topics such as sustainability, technology and entrepreneurship, and can study from home through one of our virtual school partners. OxfordAQA develops and awards the qualification, with 8billionideas acting as OxfordAQA’s teaching and learning partner for Global Skills Projects.",
  },
  // /qualifications "Why schools choose it" (WhySchoolsChooseIt).
  why: {
    eyebrow: "WHY IT MATTERS",
    headingLine1: "Give your child another way to learn",
    headingLine2: "and achieve a recognised qualification",
    intro:
      "Not every student learns or demonstrates their abilities in the same way. This qualification combines practical, project-based learning with a recognised International GCSE, alongside the subjects your child already studies.",
    offersHeading: "What this offers your child",
    featured: {
      title: "A recognised qualification for practical learning",
      text: "Your child can work towards an International GCSE through research and projects, rather than treating this type of learning as an extracurricular activity.",
    },
    benefits: [
      {
        icon: "Star",
        title: "Internationally recognised",
        text: "The qualification is developed and awarded by OxfordAQA, so your child’s project work leads to a recognised International GCSE.",
      },
      {
        icon: "Users",
        title: "Skills universities and employers value",
        text: "Your child practises research, communication, collaboration and problem-solving alongside their other studies.",
      },
      {
        icon: "FileText",
        title: "A different approach to assessment",
        text: "With no written examination, your child demonstrates their understanding through independent and collaborative project work.",
      },
      {
        icon: "House",
        title: "Their school doesn’t need to offer it",
        text: "Your child can study the qualification from home through one of our virtual school partners.",
      },
    ],
  },
  // /qualifications "How the qualification works" (HowQualificationWorks): the two projects and how
  // they're assessed.
  qualification: {
    eyebrow: "HOW THE QUALIFICATION WORKS",
    headingLine1: "Students demonstrate their learning",
    headingLine2: "through independent and group projects",
    intro:
      "The qualification is assessed through two projects rather than a traditional written exam. Your child explores real-world topics, researches their ideas, works independently and collaboratively, and demonstrates what they’ve learned through practical work.",
  },
  // /qualifications "Project themes" (ProjectThemes), with its clickable research questions.
  projectThemes: {
    eyebrow: "PROJECT THEMES",
    headingLine1: "Explore the topics your child can",
    headingLine2: "investigate through their projects",
    intro:
      "Your child can explore a wide range of real-world topics, from sustainability and technology to entrepreneurship and wellbeing. These themes offer inspiration for developing their own questions, investigating issues that interest them and shaping their projects.",
  },
  // /qualifications "The platform" (PlatformBand).
  platform: {
    eyebrow: "THE PLATFORM",
    headingLine1: "Your child’s learning,",
    headingLine2: "all in one place",
    body: "Students have their own access to the 8billionideas platform, bringing lessons, resources and project work together in one place, so your child can find their materials, complete activities and keep track of their next steps.",
  },
  metaTitle: "The International GCSE Global Skills Projects for your child | 8billionideas",
  metaDescription:
    "Your child doesn’t need to attend a school that offers it: they can study the OxfordAQA International GCSE Global Skills Projects remotely through one of our virtual school partners.",
};

// /parents/online-academy: the homepage and /curriculum sections, rewritten for parents, with the
// partner-neutral content from the /minerva and /gec-academy pages (platforms, hours, timetables,
// prices and year groups taken out).
export const parentsOnlineAcademyPage = {
  // The homepage hero (HeroFrame).
  headingStart: "Flexible online learning,",
  headingItalic: "wherever you are",
  lead: "Engaging online programmes that help young people build confidence, creativity and real-world skills, from home, through one of our virtual school partners.",
  // The homepage "How learning works" band (HowLearningWorks).
  learningFromHome: {
    eyebrow: "LEARNING FROM HOME",
    headingLine1: "A structured online programme,",
    headingLine2: "designed for flexibility.",
    stages: [
      {
        number: "01",
        title: "What is the Online Academy?",
        text: "A structured online programme that helps young people build confidence, creativity and real-world skills. It’s offered through our virtual school partners, so your child can learn from home, wherever you live.",
      },
      {
        number: "02",
        title: "How does home learning work?",
        text: "Your child accesses their course materials online, works independently, watches tutorials and completes tasks. All they need to get started is a device with internet access.",
      },
      {
        number: "03",
        title: "What does a typical learning experience look like?",
        text: "Structured content and activities, practical projects and challenges, and a portfolio of work your child builds as they go.",
      },
      {
        number: "04",
        title: "How are students supported?",
        text: "Parents receive periodic updates, and students have a portfolio of work they can share with you at the end of each module.",
      },
    ],
  },
  // The homepage "Progressively building skills at every stage" section (Progression).
  progression: {
    eyebrow: "A PROGRESSIVE JOURNEY",
    headingLine1: "Skills that grow",
    headingLine2Lead: "",
    headingLine2: "with your child",
    intro:
      "See how our four areas of learning develop as your child grows, with each stage building on the last to strengthen their knowledge, confidence and independence.",
    tabsLabel: "Areas of learning",
  },
  // The /curriculum Lesson Explorer, with the six pillars.
  lessonExplorer: {
    eyebrow: "REAL COURSES",
    headingLine1: "Explore the programmes",
    headingLine2: "your child could study",
    intro: "Choose a year group and pillar to see a programme and how the learning builds from one lesson to the next.",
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
