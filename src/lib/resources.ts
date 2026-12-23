export type Resource = {
  slug: string;
  type: string;
  title: string;
  // The end of the title, word for word: shown in violet on /resources.
  titleEnd: string;
  // null renders nothing (no empty line or placeholder text).
  description: string | null;
  tags: string[] | null;
  included: string[] | null;
  cta: string;
  url: string;
  // null shows a clean placeholder on the Resources page.
  image: {
    src: string;
    alt: string;
    position: string;
    // "contain": a product shot, shown whole. "photo": a full photo, as a rounded 16:9 card.
    fit: "contain" | "photo";
    // "contain" only: the file's size and where the product sits in it, in pixels, so products whose
    // files have different empty margins are drawn at the same size.
    artwork?: { width: number; height: number; left: number; top: number; right: number; bottom: number };
    // "contain" only: the file has a white background rather than a transparent one.
    onWhite?: boolean;
    // Round the product itself, in the file's pixels: keeps what's behind an onWhite file from showing
    // through the product.
    outline?: [x: number, y: number][];
  } | null;
};

// Shown as alternating sections, in this order.
export const KITS: Resource[] = [
  {
    slug: "future-jobs-kit",
    type: "DIGITAL ASSET",
    title: "Future Jobs Kit 2.0",
    titleEnd: "Kit 2.0",
    description:
      "Help your students explore future careers through engaging classroom discussion and ready-to-use activities. The Future Jobs Kit 2.0 introduces 52 real and emerging career paths, giving students a glimpse into what the world of work could look like in the future.",
    tags: ["Free PDF", "Classroom ready", "Career exploration", "Printable activity"],
    included: [
      "52 future-focused career cards",
      "Five different worlds of work",
      "Skills linked to each career",
      "Education and preparation routes for each role",
    ],
    cta: "Download free resource",
    url: "https://page.8billionideas.com/future-jobs-kit-2.0",
    image: {
      src: "/images/resources/future-jobs-kit-2-mockup.webp",
      alt: "Future Jobs Kit 2.0 by 8billionideas: a box of illustrated future job cards, including a Commercial Space Pilot card.",
      position: "center center",
      fit: "contain",
      artwork: { width: 1600, height: 1280, left: 284, top: 256, right: 1260, bottom: 1054 },
    },
  },
  {
    slug: "my-first-job-kit",
    type: "DIGITAL ASSET",
    title: "My First Job Kit",
    titleEnd: "Kit",
    description:
      "Introduce younger students to the world of work through a fun collection of career cards and classroom activities. My First Job Kit helps students explore different professions, discover new interests and start thinking more confidently about the possibilities ahead.",
    tags: ["Free PDF", "Classroom ready", "Career exploration", "For younger students"],
    included: [
      "50 different jobs to explore",
      "56 cards including six activity cards",
      "Stories that bring each profession to life",
      "Activities designed to build curiosity, communication and critical thinking",
    ],
    cta: "Download free resource",
    url: "https://page.8billionideas.com/my-first-job-kit",
    image: {
      // 2026 mockup (my-first-job-kit-v2, 1600×1225, trimmed to a 4% margin); the old file is kept.
      src: "/images/resources/my-first-job-kit-v2.webp",
      alt: "My First Job Kit by 8billionideas: a box of 50 job cards with a Vet card in front",
      position: "center center",
      fit: "contain",
      artwork: { width: 1600, height: 1225, left: 59, top: 59, right: 1500, bottom: 1164 },
      onWhite: true,
      outline: [
        [509, 62], [1214, 320], [1405, 350], [1417, 362], [1409, 470], [1400, 474], [1372, 476], [1420, 558],
        [1478, 590], [1489, 606], [1485, 625], [1300, 912], [1285, 928], [1262, 934], [1200, 922], [1096, 890],
        [1092, 932], [1084, 935], [960, 838], [760, 768], [640, 960], [540, 1135], [520, 1154], [500, 1158],
        [480, 1152], [100, 975], [72, 955], [62, 930], [68, 905], [150, 765], [275, 558], [242, 550],
        [232, 396], [250, 375],
      ],
    },
  },
];

export type ClosingImage = {
  src: string;
  alt: string;
  position: string;
};

// Background for the /resources closing band. null renders a plain ink band.
export const closingImage: ClosingImage | null = {
  src: "/images/resources/closing.webp",
  alt: "A smiling secondary student working in a classroom with classmates",
  position: "right center",
};

// The kits' "Download free resource" pop-up (the HubSpot resources form; its workflow emails the
// download link). resource: the value sent with the generate_lead event.
export const KIT_DOWNLOADS: Record<string, { key: "futureJobsKit" | "myFirstJobKit"; resource: string }> = {
  "future-jobs-kit": { key: "futureJobsKit", resource: "future_jobs_kit" },
  "my-first-job-kit": { key: "myFirstJobKit", resource: "my_first_job_kit" },
};

// Direct PDF links for the pop-up's success message. When one is set, a "Download now" button also
// appears there (opening the PDF in a new tab); null shows only the "check your inbox" message.
export const KIT_DOWNLOAD_URLS: Record<"futureJobsKit" | "myFirstJobKit", string | null> = {
  futureJobsKit: null,
  myFirstJobKit: null,
};
