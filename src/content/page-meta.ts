// Every page's browser title and search description, in one place (tests/page-meta.test.mjs checks that
// they're unique and short enough: about 60 and 155 characters). Used through pageMetadata()
// (src/lib/page-metadata.ts), which also builds the canonical address and the sharing tags.
export interface PageMeta {
  title: string;
  description: string;
}

export const PAGE_META = {
  "/": {
    title: "Future skills curriculum for schools | 8billionideas",
    description:
      "Ready-to-teach, project-based lessons for Years 1 to 13, and the OxfordAQA International GCSE Global Skills Projects. Trusted by more than 350 schools.",
  },
  "/curriculum": {
    title: "The Critical Curriculum for schools | 8billionideas",
    description:
      "Explore flexible, ready-to-teach lessons across our eight pillars, and see how they connect to the subjects you already teach and fit into your timetable.",
  },
  "/qualifications": {
    title: "International GCSE Global Skills Projects | 8billionideas",
    description:
      "The OxfordAQA International GCSE Global Skills Projects: a recognised qualification built on two practical projects, with lessons and teacher support.",
  },
  "/pricing": {
    title: "Pricing for schools | 8billionideas",
    description:
      "Estimate what The Critical Curriculum and the OxfordAQA International GCSE Global Skills Projects would cost your school, then ask for a tailored quote.",
  },
  "/case-studies": {
    title: "Case studies | 8billionideas",
    description:
      "See how schools around the world use 8billionideas to build future skills, from primary programmes to the OxfordAQA International GCSE.",
  },
  "/case-studies/harrow-sustainability450": {
    title: "Harrow Sustainability450 case study | 8billionideas",
    description:
      "How the Harrow Family of Schools marked Harrow School’s 450th anniversary with sustainability challenges set in partnership with five universities.",
  },
  "/case-studies/nord-anglia-education-india": {
    title: "Nord Anglia Education India case study | 8billionideas",
    description: 
      "A strategic entrepreneurship pathway for KS3 to KS5, delivered with 8billionideas across all five Nord Anglia schools in India.",
  },
  "/case-studies/the-internship": {
    title: "Esher Sixth Form College case study | 8billionideas",
    description:
      "The Internship: a virtual three-day programme that gave sixth formers at Esher Sixth Form College meaningful work experience at scale.",
  },
  "/case-studies/chelsea-fc-academy": {
    title: "Chelsea FC Academy case study | 8billionideas",
    description:
      "How sessions built around questioning, critical thinking and discussion supported the personal development of Chelsea FC Academy players.",
  },
  "/case-studies/severn-academies": {
    title: "Severn Academies case study | 8billionideas",
    description:
      "One BIG Idea: a trust-wide competition that brought students from every Severn Academies school together around their own entrepreneurial ideas.",
  },
  "/about": {
    title: "About us | 8billionideas",
    description:
      "Our story since 2021, what we believe, and why we want every student on the planet to have the skills, belief and values to change the world.",
  },
  "/resources": {
    title: "Free classroom resources | 8billionideas",
    description:
      "Free career kits and a CV workshop for schools – practical, ready-to-use activities that help students explore future careers and the world of work.",
  },
  "/contact": {
    title: "Contact us | 8billionideas",
    description:
      "Get in touch with the 8billionideas team to arrange a demonstration, ask about pricing or talk through what would work for your school.",
  },
  "/careers": {
    title: "Careers | 8billionideas",
    description:
      "Join the 8billionideas team. See our open roles in Dubai and join our freelance pool of facilitators for schools across the UAE.",
  },
  "/roar": {
    title: "ROAR 2026 with Lions Clubs | 8billionideas",
    description:
      "ROAR is a free PSHE competition supported by Lions Clubs and delivered by 8billionideas, challenging students to create a World Changing Idea.",
  },
  "/cv-workshop": {
    title: "Free CV workshop for students | 8billionideas",
    description: "A free video workshop and printable activity book to help your students create their first CV.",
  },
  "/privacy-policy": {
    title: "Privacy policy | 8billionideas",
    description: "How 8billionideas collects, uses and protects your personal information, and how we use cookies.",
  },
  "/minerva": {
    title: "Minerva Virtual Academy × 8billionideas",
    description:
      "How Minerva Virtual Academy students can take the OxfordAQA International GCSE Global Skills Projects and The Critical Curriculum with 8billionideas.",
  },
  "/gec-academy": {
    title: "GEC Academy × 8billionideas | Global Skills Projects",
    description:
      "GEC Academy brings the OxfordAQA International GCSE Global Skills Projects, delivered by 8billionideas, to students across China and Asia.",
  },
  // Offline (the site's 404) while SHOW_MONEY_MASTERS is false.
  "/money-masters": {
    title: "Money Masters | 8billionideas",
    description: "How to play Money Masters, the card game by Zoud and 8billionideas that teaches good money habits.",
  },
  // The families side, written for parents (docs/voice-guide.md, part B).
  "/families": {
    title: "Learning that prepares your child for life | 8billionideas",
    description:
      "Flexible learning for ages 5 to 18, including the OxfordAQA International GCSE Global Skills Projects. Tell us about your child and we’ll help you choose.",
  },
  "/families/international-gcse": {
    title: "An International GCSE from home | 8billionideas",
    description:
      "Your child can earn the OxfordAQA International GCSE Global Skills Projects through two projects, not exams – even if their school doesn’t offer it.",
  },
  "/families/online-academy": {
    title: "Online learning that fits around your family | 8billionideas",
    description:
      "Online learning from home that helps your child build confidence, creativity and real-world skills – wherever you live.",
  },
  "/families/about": {
    title: "About us | 8billionideas for families",
    description:
      "Who we are, how 8billionideas started and what we believe about preparing your child for life – and what happens when you get in touch.",
  },
  "/families/contact": {
    title: "Talk to us about your child’s learning | 8billionideas",
    description:
      "Tell us a little about your child and where you’re based. We’ll arrange a call to talk through the options and recommend the right route.",
  },
  // Hidden (the families 404) while SHOW_PARENT_CAMPS is false.
  "/families/camps": {
    title: "Holiday camps for ages 5–11 | 8billionideas",
    description:
      "Hands-on holiday camps for children aged 5–11, where they invent, design, build and present – building creativity, confidence and real-world skills.",
  },
} as const satisfies Record<string, PageMeta>;

export type PagePath = keyof typeof PAGE_META;

export const NOT_FOUND_META: PageMeta = {
  title: "Page not found | 8billionideas",
  description: "Sorry, we can’t find that page. Here are some good places to start instead.",
};

export const FAMILIES_NOT_FOUND_META: PageMeta = {
  title: "Page not found | 8billionideas for families",
  description: "Sorry, we can’t find that page. Here are some good places for families to start instead.",
};

// The branded sharing images, 1200 × 630: the logo and tagline on navy for the schools side, and the
// /families heading in the families colours for every /families page.
export interface ShareImage {
  url: string;
  width: number;
  height: number;
  alt: string;
}

export const SHARE_IMAGE: ShareImage = {
  url: "/images/share/8billionideas-share.png",
  width: 1200,
  height: 630,
  alt: "8billionideas – we give every student on the planet the skills, belief and values to change the world",
};

export const FAMILIES_SHARE_IMAGE: ShareImage = {
  url: "/images/share/8billionideas-families-share.png",
  width: 1200,
  height: 630,
  alt: "8billionideas for families – an education that prepares your child for life",
};
