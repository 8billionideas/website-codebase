# assets-private

Images that must not be reachable on the website. Next.js only serves files in `public/`, so nothing here has a web address. Don't import these files in the code either: importing an image publishes it.

- `families/school-logos.webp`: the partner-school logos for the hidden band on /families (`SHOW_FAMILIES_SCHOOL_LOGOS` in `src/content/families.ts`). It still includes two GEMS crests ("JPS" and "JC"). Before showing it again: take those two out, confirm the logo permissions, put the clean image in `public/images/families/` and set `whyUs.schools.image.src` to its path.
