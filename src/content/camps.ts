// /parents/camps (parents branch): all the copy for the camps page. Items marked
// "DRAFT – confirm with camps team" are to be checked before launch.
//
// Images: every image slot shows a neutral placeholder until its photo is ready. To add a photo, put
// the file at `src`, write its alt text and set ready: true.
//
// Contact: camps@8billionideas.com is shown on this page only, as plain selectable text (no mailto),
// by agreement (Cam, December 2026); see the email rule in CLAUDE.md.

export interface CampImage {
  src: string;
  alt: string;
  ready: boolean;
}

export const CAMPS_EMAIL = "camps@8billionideas.com";
export const CAMPS_PHONE = { display: "+971 50 834 6630", tel: "+971508346630" };

export const campsHero = {
  eyebrow: "CAMPS",
  // Rendered as headingStart + italic accent-green headingEnd.
  headingStart: "Holiday camps that",
  headingEnd: "bring learning to life",
  lead: "Hands-on holiday camps for children aged 5–11, where they invent, design, build and present – building creativity, confidence and real-world skills, and leaving them buzzing about what they can do.",
  primaryCta: { label: "Explore our camps", href: "#camp-themes" },
  secondaryCta: { label: "Get in touch", href: "#camps-contact" },
  image: { src: "/images/camps/hero.webp", alt: "", ready: false } satisfies CampImage,
};

export type CampIncludeIcon = "screen-free" | "projects" | "teamwork" | "presentations" | "friendships" | "showcase";

export const campIncludes = {
  heading: "Every camp includes",
  items: [
    { icon: "screen-free", text: "Screen-free, interactive activities" },
    { icon: "projects", text: "Creative projects and challenges" },
    { icon: "teamwork", text: "Teamwork and collaboration" },
    { icon: "presentations", text: "Confidence-building presentations" },
    { icon: "friendships", text: "New friendships and unforgettable memories" },
    { icon: "showcase", text: "A special end-of-week showcase for families" },
  ] satisfies { icon: CampIncludeIcon; text: string }[],
  // DRAFT – confirm with camps team
  note: "Sessions are led by experienced facilitators, with activity booklets, materials and a certificate for every child.",
};

export interface CampDetails {
  intro: string;
  paragraphs: string[];
  learnHeading: string;
  learn: string[];
  skillsHeading: string;
  skills: string[];
  bringHeading: string;
  bringLead: string;
  bring: string[];
  bringNote: string;
  wearHeading: string;
  wear: string;
  closing: string;
}

export interface CampTheme {
  // Also the pop-out's URL hash (/parents/camps#little-architects).
  id: string;
  title: string;
  ageTag: string;
  summary: string;
  image: CampImage;
  // The pop-out's content; themes without details show no "Find out more".
  details: CampDetails | null;
}

export const campThemesSection = {
  heading: "Our camp themes",
  lead: "Each week has its own theme, packed with hands-on challenges.",
  findOutMore: "Find out more",
};

export const campThemes: CampTheme[] = [
  {
    id: "little-architects",
    title: "Little Architects",
    ageTag: "Ages 5–11",
    summary:
      "Children step into the shoes of architects and designers, imagining, planning and building their own creations before presenting them at a special showcase.",
    image: { src: "/images/camps/little-architects.webp", alt: "", ready: false },
    details: {
      intro: "We are delighted to welcome your child to Little Architects!",
      paragraphs: [
        "Throughout this exciting programme, students will step into the shoes of architects, designers and creative problem-solvers as they explore how the spaces around us are imagined, planned and built. Through a series of hands-on design challenges and collaborative projects, students will develop creativity, critical thinking and teamwork skills while bringing their ideas to life.",
        "Over the course of the week, participants will design exciting environments, create models, explore architectural concepts and learn how design can shape people’s experiences. Students will work independently and collaboratively to develop innovative solutions before presenting their creations during a special Little Architects Showcase.",
      ],
      learnHeading: "What students will learn",
      learn: [
        "Explore architecture and design concepts",
        "Learn how architects solve problems through design",
        "Develop creativity and innovation skills",
        "Design and build models and structures",
        "Work collaboratively with their peers",
        "Build confidence presenting ideas",
        "Showcase their learning and achievements",
      ],
      skillsHeading: "Key skills developed",
      skills: [
        "Creativity & Innovation",
        "Design Thinking",
        "Teamwork & Collaboration",
        "Problem-Solving",
        "Communication",
        "Leadership",
        "Critical Thinking",
        "Confidence & Presentation Skills",
      ],
      bringHeading: "What to bring",
      bringLead:
        "To support our model-building and design activities, students may be asked to bring a selection of clean recyclable materials from home, such as:",
      bring: [
        "Cardboard boxes",
        "Toilet roll tubes",
        "Plastic bottles",
        "Bottle caps",
        "Egg cartons",
        "Cereal boxes",
        "Plastic containers",
        "Scrap paper and other clean recyclable materials",
      ],
      bringNote: "Please make sure all materials are clean and safe for use in a classroom.",
      wearHeading: "What to wear",
      wear: "Comfortable clothing suitable for hands-on activities and creative projects.",
      closing: "We look forward to a fantastic week of creativity, collaboration and innovation!",
    },
  },
  {
    // DRAFT – confirm with camps team
    id: "invention-week",
    title: "Invention Week",
    ageTag: "Ages 5–11",
    summary:
      "Young inventors tackle real-world challenges, brainstorm original ideas, build prototypes and present their inventions at the end of the week.",
    image: { src: "/images/camps/invention-week.webp", alt: "", ready: false },
    details: null,
  },
  {
    // DRAFT – confirm with camps team
    id: "into-the-future",
    title: "Into the Future",
    ageTag: "Ages 5–11",
    summary:
      "Children explore the jobs and skills of the future, imagining what their own future could look like and bringing their ideas to life.",
    image: { src: "/images/camps/into-the-future.webp", alt: "", ready: false },
    details: null,
  },
  {
    // DRAFT – confirm with camps team
    id: "life-in-the-future",
    title: "Life in the Future",
    ageTag: "Ages 5–11",
    summary: "A week of designing the future – from homes and cities to everyday life – through creative, hands-on projects.",
    image: { src: "/images/camps/life-in-the-future.webp", alt: "", ready: false },
    details: null,
  },
];

export const campWeek = {
  heading: "A typical camp week",
  items: [
    { days: "Monday to Thursday", detail: "9:00am – 2:30pm" },
    { days: "Friday", detail: "9:00am – 11:30am, finishing with our family showcase" },
  ],
  // DRAFT – confirm with camps team
  timingNote: "Timings may vary by venue.",
  // DRAFT – confirm with camps team
  venues: "Camps run at partner schools in Dubai and across the wider Gulf.",
};

export const campsContact = {
  heading: "Upcoming camps",
  // DRAFT – confirm with camps team
  text: "New camp dates are coming soon. Prices vary by camp and venue, and sibling discounts are available.",
  panelHeading: "Get in touch",
  panelLead: "For dates, prices and bookings, contact the camps team:",
  emailLabel: "Email",
  phoneLabel: "Phone",
};
