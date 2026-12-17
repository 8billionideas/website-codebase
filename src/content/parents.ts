// The parent-facing side (/parents): one 8billionideas experience built around the International GCSE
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

export const ENQUIRE_NOW = "Enquire now";

// The closing band on /parents, /parents/international-gcse and /parents/online-academy. Its button
// opens the enquiry pop-up (with "Interested in" set by the page).
export const parentEnquiryBand = {
  heading: "Find the right learning pathway for your child.",
  text: "Whether you’re exploring the International GCSE or looking for a flexible online learning experience, our team can help you understand the options available. Tell us a little about your child and where you’re based, and a member of our team will be in touch to discuss the next steps.",
  cta: ENQUIRE_NOW,
};

// "How it works": the navy band on all three pages, before the closing band. The email address is
// plain text, not a link.
export const parentHowItWorks = {
  heading: "How it works",
  text: "Get in touch with us at hello@8billionideas.com and we’ll set up a call to take you through everything – the options, how it works and the next steps for your child.",
  cta: ENQUIRE_NOW,
};

// "Eight skills your child will build": on /parents and /parents/online-academy.
export const parentSkills = {
  eyebrow: "SKILLS FOR LIFE",
  headingStart: "Eight skills",
  headingItalic: "your child will build",
  lead: "The skills that help young people thrive – at school, at university and in work.",
  skills: [
    { title: "Critical thinking", text: "Questions what they read and hear, and forms their own views." },
    { title: "Problem-solving", text: "Works through challenges instead of giving up." },
    { title: "Creative thinking", text: "Comes up with original ideas and new ways of doing things." },
    { title: "Communication", text: "Explains ideas clearly and speaks with confidence." },
    { title: "Collaboration", text: "Works well with others, online and in person." },
    { title: "Decision-making", text: "Weighs up options and makes considered choices." },
    { title: "Self-awareness", text: "Understands their strengths and how they learn best." },
    { title: "Resilience", text: "Bounces back from setbacks and keeps going." },
  ],
};

// The two FAQ answers shared by both product pages.
const FEES_ANSWER = "Fees depend on your child’s route – we’ll talk you through them on a call.";

// /parents
export const parentsHome = {
  hero: {
    eyebrow: "FOR PARENTS",
    headingStart: "Learning that prepares your child for life –",
    headingItalic: "wherever you are",
    lead: "8billionideas helps families access the International GCSE Global Skills Projects and flexible online learning from home, through our virtual school partners.",
    primaryCta: ENQUIRE_NOW,
    secondaryCta: { label: "Explore the International GCSE", href: "/parents/international-gcse" },
  },
  // The approved headline figures, written as in sentences.
  trust: [
    "More than 350 schools",
    "More than 1 million students",
    "OxfordAQA’s teaching and learning partner for Global Skills Projects",
  ],
  gcse: {
    eyebrow: "THE INTERNATIONAL GCSE",
    headingStart: "A qualification your child can take,",
    headingItalic: "even if their school doesn’t offer it",
    text: "The International GCSE Global Skills Projects is a skills-based, project-led qualification developed and awarded by OxfordAQA. Your child completes two practical projects over two years, and can study from home through one of our virtual school partners.",
    cta: { label: "Find out more", href: "/parents/international-gcse", ariaLabel: "Find out more about the International GCSE" },
    facts: ["Developed and awarded by OxfordAQA", "Two practical projects over two years", "Studied from home", "No exams"],
  },
  onlineAcademy: {
    eyebrow: "THE ONLINE ACADEMY",
    headingStart: "Flexible online learning,",
    headingItalic: "from home",
    text: "The Online Academy gives your child access to engaging online learning wherever you live – building the confidence, creativity and real-world skills they’ll use for life.",
    cards: [
      { icon: "Globe", title: "Learn from anywhere", text: "All your child needs is a computer and an internet connection." },
      { icon: "Lightbulb", title: "Real-world skills", text: "Practical projects and challenges that build skills for the future." },
      { icon: "MessageCircle", title: "Support along the way", text: "Guidance and feedback to help your child stay on track." },
      { icon: "GraduationCap", title: "A route to a qualification", text: "Work towards the International GCSE Global Skills Projects." },
    ],
    cta: { label: "Find out more", href: "/parents/online-academy", ariaLabel: "Find out more about the Online Academy" },
  },
  metaTitle: "Learning that prepares your child for life | 8billionideas for parents",
  metaDescription:
    "8billionideas helps families access the International GCSE Global Skills Projects and flexible online learning from home, through our virtual school partners.",
};

// /parents/international-gcse
export const parentsGcsePage = {
  hero: {
    eyebrow: "INTERNATIONAL GCSE",
    headingStart: "The International GCSE your child can take",
    headingItalic: "from home",
    // Names OxfordAQA with the qualification on its first mention.
    lead: "A skills-based, project-led qualification, developed and awarded by OxfordAQA – and your child’s school doesn’t need to offer it.",
    primaryCta: ENQUIRE_NOW,
    secondaryCta: { label: "How it works", href: "#how-the-qualification-works" },
  },
  why: {
    headingStart: "Why it matters",
    headingItalic: "for your child",
    cards: [
      { icon: "Award", title: "Internationally recognised", text: "Developed and awarded by OxfordAQA." },
      { icon: "Lightbulb", title: "Learning by doing", text: "Your child explores real issues through two practical projects." },
      { icon: "MessageCircle", title: "Skills that last", text: "Builds the thinking, communication and teamwork skills valued well beyond school." },
      { icon: "House", title: "Studied from home", text: "Your child can take it through one of our virtual school partners." },
    ],
  },
  qualification: {
    id: "how-the-qualification-works",
    headingStart: "How the qualification",
    headingItalic: "works",
    projects: [
      {
        label: "YEAR 1",
        title: "Individual project",
        // /qualifications' Individual Project line (gcse.projectThemes.individual.line), word for word.
        text: "Students choose a topic that interests them and develop their own research question to investigate.",
      },
      {
        label: "YEAR 2",
        title: "Group project",
        text: "Students work together on a student-led sustainability project, identifying a challenge that matters to them and developing solutions collaboratively.",
      },
    ],
  },
  // The project themes and their example research questions come from /qualifications
  // (gcse.projectThemes.pillars); each card opens to show its question.
  topics: {
    eyebrow: "PROJECT THEMES",
    headingStart: "Topics your child",
    headingItalic: "can explore",
    // /qualifications' project themes intro, with "students" as "your child" ("Students can explore…").
    lead: "Your child can explore a wide range of real-world topics, from sustainability and technology to entrepreneurship and wellbeing.",
    questionLabel: "Example research question",
  },
  // /qualifications' approved assessment wording (gcse.qualification), word for word.
  assessed: {
    headingStart: "How it’s",
    headingItalic: "assessed",
    text: "The Global Skills Projects qualification is assessed through two projects rather than a traditional written exam. Students explore real-world topics, research their ideas, work independently and collaboratively, and demonstrate what they’ve learned through practical work.",
    points: [
      {
        title: "No written examination",
        text: "Students are assessed through their project work, giving them the opportunity to demonstrate their learning in a different way.",
      },
      { title: "Individual project", text: "60%" },
      { title: "Group sustainability action project", text: "40%" },
    ],
  },
  fromHome: {
    eyebrow: "STUDYING FROM HOME",
    headingStart: "Your child’s school",
    headingItalic: "doesn’t need to offer it",
    // The agreed key message, word for word.
    text: "Your child doesn’t need to attend a school that offers the Global Skills GCSE to study the qualification. Through 8billionideas, families can explore how their child can access the qualification remotely through one of our virtual school partners.",
  },
  faq: {
    heading: "Frequently asked questions",
    items: [
      {
        question: "Does my child’s school need to offer it?",
        paragraphs: [
          "No. Your child doesn’t need to attend a school that offers the Global Skills GCSE to study the qualification. Through 8billionideas, families can explore how their child can access the qualification remotely through one of our virtual school partners.",
        ],
      },
      { question: "Can my child study from home?", paragraphs: ["Yes, through one of our virtual school partners."] },
      { question: "How long does it take?", paragraphs: ["Two years, with one project each year."] },
      {
        question: "Who awards the qualification?",
        paragraphs: ["OxfordAQA – with 8billionideas as OxfordAQA’s teaching and learning partner for Global Skills Projects."],
      },
      { question: "How much does it cost?", paragraphs: [FEES_ANSWER] },
      { question: "How do we get started?", paragraphs: ["Get in touch and we’ll set up a call to talk you through the next steps."] },
    ],
  },
  metaTitle: "The International GCSE your child can take from home | 8billionideas",
  metaDescription:
    "A skills-based, project-led qualification, developed and awarded by OxfordAQA – and your child’s school doesn’t need to offer it.",
};

// /parents/online-academy
export const parentsOnlineAcademyPage = {
  hero: {
    eyebrow: "ONLINE ACADEMY",
    headingStart: "Online learning that fits",
    headingItalic: "around your family",
    lead: "Engaging online learning from home, helping your child build confidence, creativity and real-world skills – wherever you live.",
    primaryCta: ENQUIRE_NOW,
    secondaryCta: { label: "How it works", href: "#how-learning-works" },
  },
  whoFor: {
    headingStart: "Who it’s",
    headingItalic: "for",
    cards: [
      { icon: "Globe", title: "Families who want flexibility", text: "Learning from home, wherever you are in the world." },
      { icon: "Sparkles", title: "Children ready for more", text: "Practical, real-world learning alongside their studies." },
      { icon: "GraduationCap", title: "Families looking for a qualification", text: "A route to the International GCSE, even if their school doesn’t offer it." },
    ],
  },
  howLearning: {
    id: "how-learning-works",
    headingStart: "How learning",
    headingItalic: "works",
    cards: [
      { icon: "Monitor", title: "Online lessons", text: "Engaging online sessions your child can join from home." },
      { icon: "Lightbulb", title: "Projects and challenges", text: "Hands-on projects that put their learning into practice." },
      { icon: "MessageCircle", title: "Support and feedback", text: "Guidance to help your child progress and stay on track." },
    ],
  },
  qualification: {
    eyebrow: "A ROUTE TO A QUALIFICATION",
    headingStart: "Work towards",
    headingItalic: "the International GCSE",
    // The page's first mention of the qualification, with OxfordAQA.
    text: "Through the Online Academy, your child can work towards the International GCSE Global Skills Projects, developed and awarded by OxfordAQA.",
    cta: { label: "Find out more", href: "/parents/international-gcse", ariaLabel: "Find out more about the International GCSE" },
  },
  faq: {
    heading: "Frequently asked questions",
    items: [
      {
        question: "What ages is it for?",
        paragraphs: ["Programmes are available for a range of ages – we’ll talk you through the options for your child."],
      },
      { question: "What does my child need?", paragraphs: ["A computer or tablet and a reliable internet connection."] },
      { question: "How much does it cost?", paragraphs: [FEES_ANSWER] },
      { question: "How do we get started?", paragraphs: ["Get in touch and we’ll set up a call to talk you through everything."] },
    ],
  },
  metaTitle: "Online learning that fits around your family | 8billionideas",
  metaDescription:
    "Engaging online learning from home, helping your child build confidence, creativity and real-world skills – wherever you live.",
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
