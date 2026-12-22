# Families copy review

**Status: step 2 applied (December 2026).** The approved suggestions were applied on the parents branch (commit "Families copy: apply voice review"). The Status column says which rows are **done**, **done in part**, **keep** or **held – needs sign-off**. The texts in the Suggested column are the original suggestions; where the applied wording differs, the Status column quotes it.

This reviews every families page against docs/voice-guide.md:
- /families
- /families/international-gcse
- /families/online-academy
- /families/about
- /families/contact
- the enquiry form

The pages were read section by section, as rendered on the parents branch. The source copy is in src/content/families.ts (and, for /families/about, src/content/about.ts, about-story.ts and the shared AboutContent component).

Rule numbers refer to the voice guide (A = our voice, B = writing for families). Where the current copy already fits, the row says **keep**.

Guardrails for every suggestion:
- No partner names, prices, new claims, statistics or promises.
- OxfordAQA lines, "No exams", the ages and the timeline keep their facts; only the phrasing may change.
- Rows marked **sign-off** touch agreed or approved wording, or legal and consent text. Each needs your OK even though only the phrasing changes.
- **⚑ School** marks copy that reads as if it's written for a school rather than a parent.

---

## Top 10 suggested changes

**Step 2 (December 2026):** all ten done, with these exceptions:
- **1:** "work with us" was rewritten from what the FAQs already say, rather than hidden.
- **7:** card 01 is unchanged, and the first fact was changed instead.
- **10:** the marketing opt-in is held – needs sign-off.

The smaller themes listed after the ten were done too.

1. **/families/about reads as a schools page (⚑ School).**
   - "We want working with us to feel easy" and "We're proud of the trust schools place in us" talk to school leaders: "your school", "fit around your school", "we're part of their team".
   - The page also shows eight school-leader testimonials, although testimonials aren't meant to appear on families pages.
   - Suggestion: hide both sections and the testimonials on /families/about (as the mission band already is), or write family versions once we know what families get.
2. **"YEAR 1 / YEAR 2" labels on the GCSE projects.** A parent reads "Year 1" as the school year for 5–6-year-olds. Use "FIRST YEAR / SECOND YEAR".
3. **/families uses "Find the right path *for your child*" twice** (the learning options heading and the closing band). Rename the learning options heading "Two ways *to learn with us*".
4. **The OxfordAQA first-mention rule is missed** on /families (hero) and /families/international-gcse (hero). The first mention should be "OxfordAQA International GCSE Global Skills Projects".
5. **"Global Skills GCSE" and the third-person sentence in "Studying from home"** (agreed key message, sign-off). Use the proper name and speak to the parent: "…we can help your child take it online through one of our virtual school partners".
6. **"Students…" in the GCSE project and assessment copy.** Change only the subject to "your child". It's approved /qualifications wording, so this needs sign-off.
7. **GCSE "Why it matters" repeats itself.** The three quick facts repeat cards 01–03 almost word for word, and card 06 repeats the "Studying from home" section above. Trim the cards so each fact appears once.
8. **The Online Academy names "Critical Curriculum"** (the schools product) in the timeline and FAQ, without "The" or italics. Use "Online Academy" and "the eight learning areas".
9. **The closing band on the GCSE and Online Academy pages:**
   - Its heading has no italic payoff and ends with a full stop.
   - Its 49-word paragraph doesn't say plainly what happens next.
   - Rewrite both.
10. **Enquiry form:**
    - "Tell us a bit more" opens the form (more than what?).
    - The opt-in mentions "resources for schools" (⚑ School; consent wording, so sign-off).
    - "year group" is UK-only. Use "year group or grade", as the schools side's Years / Grades toggle does.

Smaller themes that recur in the tables below:
- **"Engaging" describes our own learning** (A6: let the reader judge).
- **"skills, beliefs and values"** sits next to the mission's "skills, belief and values".
- **"virtual school partner" is never explained** (B6).
- **The equipment line differs:** "a computer and an internet connection" vs "a computer or tablet and a reliable internet connection".

---

## /families

| Page | Section | Current text | Suggested text | Why (which rule) | Status |
|---|---|---|---|---|---|
| /families | Hero – eyebrow | FOR FAMILIES | keep | A3 | keep |
| /families | Hero – heading | An education that prepares your child *for life*. | Learning that prepares your child *for life* | B9: "An education" can read as full-time schooling, which we don't offer on our own; "Learning…" matches the page title. A2: no full stop. | held – needs sign-off |
| /families | Hero – lead | 8billionideas helps young people build the skills, beliefs and values to thrive – through our Online Academy and the International GCSE Global Skills Projects, available wherever you live. | We help your child build the skills, belief and values to thrive – through our Online Academy and the OxfordAQA International GCSE Global Skills Projects, wherever you live. | B1 ("your child"); B7 (first mention names OxfordAQA); "belief" as in the mission line. | done |
| /families | Hero – buttons | Explore learning options · Discover 8billionideas | keep | A8 | keep |
| /families | Our mission – line | Give every student on the planet the skills, belief and values *to change the world*. | keep (it's /about's mission, word for word) | A7 | keep |
| /families | Our mission – paragraph | We believe developing the right skills, beliefs and values matters just as much as academic knowledge. Our learning is practical and project-based, helping young people build confidence and the skills they'll use for life. | We believe the right skills, belief and values matter just as much as academic knowledge. Our learning is practical and project-based, so your child builds confidence and skills they'll use for life. | A4 ("We believe…" as on /); B1; matches the mission's "belief". | done in part – "belief" applied; the rest of the rewording held – needs sign-off |
| /families | Learning that works – eyebrow + heading | WHY FAMILIES COME TO US · Learning that works *for your family* | keep | A2, A3, B4 | keep |
| /families | Card – Home education | A structured, skills-based programme that complements learning at home. | keep | B4 | keep |
| /families | Card – Learning alongside school | Extra learning that builds practical skills alongside your child's school studies. | keep | B2, B4 | keep |
| /families | Card – International families | Learning that moves with you, wherever you live in the world. | keep | B4 | keep |
| /families | Card – Skills for the future | Confidence, creativity and real-world skills that prepare your child for what's next. | keep | B2 | keep |
| /families | Learning options – heading | Find the right path *for your child* | Two ways *to learn with us* | B8: the closing band's heading is "Let's find the right path *for your child*". | done |
| /families | Learning options – line | Two ways to learn with 8billionideas – a recognised qualification, or flexible online learning across eight learning areas. | A recognised qualification, or flexible online learning across eight learning areas. | B8 (the new heading says "two ways"); A1. | done (with the heading, so the line doesn't repeat it) |
| /families | GCSE card – text | A skills-based, project-led qualification developed and awarded by OxfordAQA. Your child can study it from home, even if their school doesn't offer it. | A qualification your child earns through two projects rather than exams, developed and awarded by OxfordAQA. They can study it from home, even if their school doesn't offer it. | B6: explains "project-led" in a phrase; the facts are unchanged. | held – needs sign-off |
| /families | GCSE card – points | Two practical projects · Awarded by OxfordAQA · Studied from home | Two practical projects · No written exams · Studied from home | B8: "Awarded by OxfordAQA" is already the card's label and in its text, so it appears three times. "No written exams" is approved wording. | held – needs sign-off |
| /families | Online Academy card – text | Flexible online learning for ages 5 to 18, helping your child build confidence, creativity and real-world skills. | keep | B1, B2 | keep |
| /families | Online Academy card – points | Eight learning areas · Learn from home · A pathway to the International GCSE | keep | B4 | keep |
| /families | Learning areas – heading | Eight areas. *A lifetime of possibilities.* | Eight learning areas *to explore* | A6: "A lifetime of possibilities" is hype, and the only heading that's two sentences with full stops. **Note:** this is the Online Academy page's heading, so if this changes, /families/online-academy's should become something like "What your child *will explore*" to avoid the same heading on both pages. | held – needs sign-off |
| /families | Learning areas – lead | Your child explores eight learning areas, building the skills they'll use at school, at work and in life. | keep | B1, B2 | keep |
| /families | Learning areas – panel lines | e.g. "Your child learns to spot problems worth solving, develop ideas and pitch them with confidence." | keep (all eight) | B1, B2 | keep |
| /families | Learning areas – link | See how the Online Academy works → | keep | A8 | keep |
| /families | Why families choose us | 350+ schools have partnered with us · 1 million+ students have learned with us · OxfordAQA's teaching and learning partner for Global Skills Projects | keep | A7 (approved figures, exact role) | keep |
| /families | Partner schools band | Schools we've *worked with* · A selection of the more than 350 schools we've worked with | keep | A7. Logo permissions are still open. | keep |
| /families | FAQ – Who is 8billionideas? | We're a global education company helping young people build the skills, beliefs and values to thrive. We've partnered with more than 350 schools and reached more than 1 million students. | …build the skills, belief and values to thrive… (rest unchanged) | Consistent with the mission line. | done |
| /families | FAQ – Do I need to choose a course…? | No. Tell us a little about your child and we'll recommend the right path. | keep | A5 (plain answer first), B3 | keep |
| /families | FAQ – What ages do you cover? | Our learning is for children and young people aged 5 to 18. We'll talk you through the options for your child's age. | keep | B3 | keep |
| /families | FAQ – Can my child learn alongside school? | Yes. Our learning can fit around your child's existing education, whether they're at school or learning at home. | keep | B4 | keep |
| /families | FAQ – Can we join from anywhere? | Yes. Tell us where you are and we'll find the right route for your family. | keep | B4 | keep |
| /families | FAQ – How much does it cost? | Fees depend on your child's route – we'll talk you through them on a call. | keep | B9 | keep |
| /families | FAQ – What happens after I enquire? | A member of our team will be in touch to arrange a call, talk through your child's options and recommend the right route. | keep | B3. If this stays, see the closing band row: drop the repeat there. | keep |
| /families | Closing band – heading | Let's find the right path *for your child* | keep | A2 | keep |
| /families | Closing band – text | Tell us a little about your child and where you're based, and a member of our team will be in touch. | Tell us a little about your child and where you're based, and we'll arrange a call to talk through the options. | B8 ("a member of our team will be in touch" is also the last FAQ answer just above); B3 (says what happens). | held – needs sign-off |
| /families | Closing band – button | Find the right path | keep | A8 | keep |

## /families/international-gcse

| Page | Section | Current text | Suggested text | Why (which rule) | Status |
|---|---|---|---|---|---|
| /families/international-gcse | Hero – heading | The International GCSE your child can take *from home* | keep | A2, B4 | keep |
| /families/international-gcse | Hero – lead | A skills-based, project-led qualification, developed and awarded by OxfordAQA. | The OxfordAQA International GCSE Global Skills Projects: a qualification your child earns through two projects, not exams – developed and awarded by OxfordAQA. | B7 (the first mention on the page should be the full name); B6 (explains "project-led"). **Sign-off** (approved facts, new phrasing). | done – applied as: "The OxfordAQA International GCSE Global Skills Projects: a skills-based qualification your child earns through two projects rather than exams." (no second "OxfordAQA" in the sentence) |
| /families/international-gcse | Studying from home – heading | Your child's school *doesn't need to offer it* | keep | A2, B3 | keep |
| /families/international-gcse | Studying from home – message | Your child doesn't need to attend a school that offers the Global Skills GCSE to study the qualification. Through 8billionideas, families can explore how their child can access the qualification remotely through one of our virtual school partners. | Your child doesn't need to attend a school that offers Global Skills Projects to study for the qualification. Through 8billionideas, they can take it online with one of our virtual school partners – online schools we work with. | B7 (never "Global Skills GCSE"); B1 ("families can explore how their child can" → speak to the parent); B6 (explains "virtual school partner"). **Sign-off** (the agreed key message). | done – applied as: "Your child doesn't need to attend a school that offers the Global Skills Projects to study for the qualification. Through 8billionideas, they can take it online with one of our virtual school partners – online schools we work with." |
| /families/international-gcse | Step card 01 | Studied from home – Your child takes the qualification remotely, wherever you live. | keep | B4 | keep |
| /families/international-gcse | Step card 02 | Supported by a virtual school partner – We'll arrange access through one of our virtual school partners. | keep (if the message above explains the term) | B6 | keep |
| /families/international-gcse | Step card 03 | The same qualification – Developed and awarded by OxfordAQA. | keep | A7 | keep |
| /families/international-gcse | Why it matters – heading + eyebrow | WHY THE INTERNATIONAL GCSE · Why it matters *for your child* | keep | A2, A3 | keep |
| /families/international-gcse | Why it matters – intro | A new kind of International GCSE, built around the skills young people need now. Your child learns by doing – researching real issues, working with others and presenting their ideas – and earns a recognised qualification along the way. | keep | B2. A good model for the families voice. | keep |
| /families/international-gcse | Why it matters – facts | Awarded by OxfordAQA · First taught in September 2026 · No exams – assessed through two projects | keep | – | done – changed so they don't repeat cards 01–03: "First taught in September 2026 · No exams – assessed through project work · Fits alongside your child's other studies" (the last is the FAQ's answer on other studies) |
| /families/international-gcse | Card 01 | Internationally recognised – An International GCSE, developed and awarded by OxfordAQA. | keep the title; text: "Recognised as an International GCSE." (still to confirm with OxfordAQA) | B8: "developed and awarded by OxfordAQA" is in the hero, step card 03 and the first fact. | held – needs sign-off ("Internationally recognised" and its OxfordAQA line unchanged; the first fact no longer repeats it) |
| /families/international-gcse | Card 02 | A new kind of GCSE – First taught from September 2026, and designed around the skills young people need for the future. | A new kind of GCSE – Designed around the skills young people need for the future. | B8: the date is already the second fact. | done |
| /families/international-gcse | Card 03 | Real issues, real projects – Your child explores issues that matter to them through two practical projects – with no exams. | Real issues, real projects – Your child explores issues that matter to them through two practical projects. | B8: "No exams" is already the third fact. A9: also avoids two dashes in one sentence. | done |
| /families/international-gcse | Card 04 | Skills that last – Critical thinking, problem-solving, leadership, collaboration, research and report-writing – skills valued well beyond school. | keep | B2 | keep |
| /families/international-gcse | Card 05 | A head start – Students can start from 13–14, building confidence early, with a clear route on to A-levels and the International EPQ. | A head start – Your child can start at 13–14, building confidence early, with a clear route on to A-levels and the International EPQ (Extended Project Qualification). | B1, B6. The route claim is still to confirm before launch. | held – needs sign-off (the A-levels / International EPQ line) |
| /families/international-gcse | Card 06 | Available wherever you live – Your child can study for it online through one of our virtual school partners. | Replace with a different reason, or remove (five cards) | B8: the "Studying from home" section just above says this. | done – reworded, six cards kept: "One project a year – Two years, with an individual project first and a group project in the second." (the FAQ's "Two years, with one project each year") |
| /families/international-gcse | How the qualification works – labels | YEAR 1 · YEAR 2 | FIRST YEAR · SECOND YEAR | B5/B6: parents read "Year 1" as the school year for ages 5–6. | done |
| /families/international-gcse | Individual project – line | Students choose a topic that interests them and develop their own research question to investigate. | Your child chooses a topic that interests them and develops their own research question to investigate. | B1. **Sign-off** (approved /qualifications wording; subject only). | done |
| /families/international-gcse | Individual project – points | Researches a topic of their own choice · Plans, creates, presents and reflects on their work · Produces an individual project that shows their understanding and ideas · Builds the ability to work independently | keep | B2 | keep |
| /families/international-gcse | Group project – line | Students work together on a student-led sustainability project, identifying a challenge that matters to them and developing solutions collaboratively. | Your child works with others on a student-led sustainability project, identifying a challenge that matters to them and developing solutions together. | B1. **Sign-off** (approved wording; subject only). | done – applied as: "Your child works with others on a student-led sustainability project, identifying a challenge that matters to them and developing solutions collaboratively." (subject only) |
| /families/international-gcse | Group project – points | Explores a real-world sustainability issue as part of a team · … · Builds teamwork by developing solutions together | keep | B2 | keep |
| /families/international-gcse | Project themes – heading + lead | Topics your child can explore *in their individual project* · In the individual project (60% of the qualification), your child chooses a topic that matters to them. Here are some of the areas they can explore. | keep | B1, B2 | keep |
| /families/international-gcse | Project themes – labels | Project themes · Example research question | keep | – | keep |
| /families/international-gcse | How it's assessed – text | The Global Skills Projects qualification is assessed through two projects rather than a traditional written exam. Students explore real-world topics, research their ideas, work independently and collaboratively, and demonstrate what they've learned through practical work. | …rather than a traditional written exam. Your child explores real-world topics, researches their ideas, works independently and with others, and shows what they've learned through practical work. | B1. **Sign-off** (approved wording; subject only). | done – subject only: "…Your child explores real-world topics, researches their ideas, works independently and collaboratively, and demonstrates what they've learned through practical work." |
| /families/international-gcse | How it's assessed – parts | Students choose a topic to investigate… · Students work together to explore a sustainability issue… | Your child chooses a topic to investigate… · Your child works with others to explore a sustainability issue… | B1. **Sign-off** (approved wording; subject only). | done – subject only: "Your child chooses a topic to investigate, carries out research and develops…" · "Your child works with others to explore a sustainability issue…" |
| /families/international-gcse | How it's assessed – no exam | No written examination. Students are assessed through their project work, giving them the opportunity to demonstrate their learning in a different way. | No written exams. Your child is assessed on their project work, so they can show what they've learned in a different way. | B1, B3. **Sign-off** (approved wording). | done in part – subject only: "Your child is assessed through their project work, giving them the opportunity to demonstrate their learning in a different way." The title and the rest held – needs sign-off |
| /families/international-gcse | FAQ – What ages is it for? | Students aged 11–12 can start with our foundation course, then move on to the International GCSE Global Skills Projects at 13–14. Younger children aged 5–11 can join the Online Academy. | Your child can start the International GCSE Global Skills Projects at 13–14. From 11–12, they can take our foundation course first, and children aged 5–11 can join the Online Academy. | A5 (answer the question first); B1. Same facts. | held – needs sign-off |
| /families/international-gcse | FAQ – Does my child's school need to offer it? | No. Families can access the qualification through 8billionideas, even if their child's school doesn't offer it. | No. Your child can take it through 8billionideas, even if their school doesn't offer it. | B1 | held – needs sign-off |
| /families/international-gcse | FAQ – Can my child study from home? | Yes, through one of our virtual school partners. | Yes. Your child studies online with one of our virtual school partners, and we'll help arrange it. | B6; B3. "We'll help arrange it" repeats step card 02's "We'll arrange access", so no new promise. | done – applied as: "Yes. Your child studies online with one of the online schools we work with, and we'll help arrange it." |
| /families/international-gcse | FAQ – How long / How is it assessed / Alongside other studies / Who awards it | Two years, with one project each year. · Through your child's two projects – there are no exams. · Yes – it's designed to sit alongside… · OxfordAQA – with 8billionideas as… | keep | A5, A7 | keep |
| /families/international-gcse | FAQ – weekly time / cost / after we enquire | It depends on your child's route… · Fees depend on your child's route… · A member of our team will be in touch… | keep | B9, B3 | keep |
| /families/international-gcse | FAQ – How do we get started? | Get in touch and we'll set up a call to talk you through the next steps. | Remove, or merge into "What happens after we enquire?" | B8: says the same as the answer above it. | held – needs sign-off |
| /families/international-gcse | Closing band – heading | Find the right learning pathway for your child. | Not sure which route is right? *We'll help you choose* | A2 (italic payoff, no full stop); B3. Also differs from /families' "Let's find the right path…", which some families will just have read. | done |
| /families/international-gcse | Closing band – text | Whether you're exploring the International GCSE or looking for a flexible online learning experience, our team can help you understand the options available. Tell us a little about your child and where you're based, and a member of our team will be in touch to discuss the next steps. | Tell us a little about your child and where you're based. We'll arrange a call to talk through the options and recommend the right route – there's no need to choose one first. | A1 (49 → 33 words); B3; B8 (the FAQ above already says "a member of our team will be in touch"). Same facts as the FAQs. | done |
| /families/international-gcse | Closing band – button | Enquire now | keep | A8 | keep |

## /families/online-academy

| Page | Section | Current text | Suggested text | Why (which rule) | Status |
|---|---|---|---|---|---|
| /families/online-academy | Hero – heading | Online learning that fits *around your family* | keep | A2, B4 | keep |
| /families/online-academy | Hero – lead | Engaging online learning from home, helping your child build confidence, creativity and real-world skills – wherever you live. | Online learning from home that helps your child build confidence, creativity and real-world skills – wherever you live. | A6: "Engaging" praises ourselves; let the reader judge. | done |
| /families/online-academy | Who it's for – heading, intro | Is the Online Academy *right for your child?* · Families come to us for different reasons. Choose the one that sounds most like you. | keep | B1, B3 | keep |
| /families/online-academy | Who it's for – facts | Ages 5 to 18 · Learn from anywhere in the world · A route to the International GCSE | Ages 5 to 18 · Learn from anywhere in the world · Can lead on to the International GCSE | B8: "A route to the International GCSE" is also option 4's headline. | held – needs sign-off |
| /families/online-academy | Picker – option labels | We travel or are relocating · My child wants more than school offers · We home-school · We want a recognised qualification | keep | B1 (in the parent's own voice) | keep |
| /families/online-academy | Picker – option 1 text | …All they need is a computer and an internet connection. | …All they need is a computer or tablet and a reliable internet connection. | Matches the FAQ "What does my child need?" word for word. | done – applied as: "…All they need is a computer and a reliable internet connection." (the FAQ now says the same) |
| /families/online-academy | Picker – options 2 to 4 | Go beyond the classroom… · Structure for learning at home… · A route to the International GCSE… | keep | B2, B4 | keep |
| /families/online-academy | Picker – links | Talk to us about your move → · Explore the eight learning areas → · See how learning works → · Explore the International GCSE → | keep | A8 | keep |
| /families/online-academy | How learning works – lead | Your child works through structured content and activities that develop confidence, creativity and future-ready skills. | Your child learns through online sessions, practical projects and feedback along the way – building confidence, creativity and skills for the future. | B5 ("content" is platform language); A6 ("future-ready"); it now previews the three steps. | held – needs sign-off |
| /families/online-academy | Step 1 | Your child joins engaging online sessions from home. They explore new topics through discussion, activities and challenges. | Your child joins online sessions from home, exploring new topics through discussion, activities and challenges. | A6 ("engaging"); A1 (one sentence). | done in part – "engaging" removed: "Your child joins online sessions from home. They explore new topics through discussion, activities and challenges." Joining the two sentences held – needs sign-off |
| /families/online-academy | Step 2 | Learning is put into practice through hands-on projects. Your child researches real issues, develops ideas and presents what they've created. | Your child puts their learning into practice through hands-on projects – researching real issues, developing ideas and presenting what they've created. | B1 (active, about the child). | held – needs sign-off |
| /families/online-academy | Step 3 | Your child receives guidance and feedback along the way. It helps them reflect, improve and stay on track. | Your child gets guidance and feedback along the way, so they can reflect, improve and stay on track. | A1 | held – needs sign-off |
| /families/online-academy | Learning areas – heading + lead | Eight learning areas *to explore* · Through the Online Academy, your child explores eight learning areas, each building skills they'll use for life. | keep (see the /families learning areas row) | B2 | keep |
| /families/online-academy | Skills – heading + lead | Eight skills *your child will build* · The skills that help young people thrive – at school, at university and in work. | keep | B2 | keep |
| /families/online-academy | Skills – flip cards | e.g. "Questions what they read and hear, and forms their own views." / "They start asking 'why?'…" | keep (all eight) | B2. The "You'll notice it when…" backs are a strong parent-facing idea. | keep |
| /families/online-academy | Qualification – heading + text | Work towards *the International GCSE* · The Online Academy can lead on to the International GCSE Global Skills Projects, developed and awarded by OxfordAQA. | The Online Academy can lead on to the OxfordAQA International GCSE Global Skills Projects. | B7: the first full mention on this page should be the full name; "developed and awarded by OxfordAQA" then follows in stage 3. | held – needs sign-off |
| /families/online-academy | Timeline – stage 1 | Online Academy: Critical Curriculum | Online Academy | B7 (the schools product name, without *The* or italics); B5. The text underneath already describes it. | done |
| /families/online-academy | Timeline – stages 2 to 4 | Foundation course · International GCSE Global Skills Projects · Career and life skills | keep | B9 (timeline unchanged) | keep |
| /families/online-academy | FAQ – What ages is it for? | From age 5 to 18. Children aged 5–11 follow our Critical Curriculum, students aged 11–12 can take our foundation course, students aged 13–14 can work towards the International GCSE Global Skills Projects, and students aged 14–18 can continue building career and life skills. | From age 5 to 18. Children aged 5–11 learn across our eight learning areas; at 11–12 your child can take our foundation course, at 13–14 work towards the International GCSE Global Skills Projects, and from 14 to 18 keep building career and life skills. | B7, B5 (no "Critical Curriculum"); B1. Same ages and stages. | done in part – "follow our Critical Curriculum" → "learn across our eight learning areas"; the other rewording held – needs sign-off |
| /families/online-academy | FAQ – What will my child learn? | Your child explores eight learning areas – from entrepreneurship and leadership to wellbeing and financial literacy – building eight skills they'll use for life. | keep | B2 | keep |
| /families/online-academy | FAQ – anywhere in the world | Yes. Tell us where you are and we'll recommend the right virtual school partner for your family. | keep | B4 | done – "virtual school partner" explained: "Yes. Tell us where you are and we'll recommend the right virtual school partner – one of the online schools we work with – for your family." |
| /families/online-academy | FAQ – weekly time / qualification / what does my child need / cost / after we enquire | (as written) | keep | B3, B9 | keep, except "What does my child need?" – done: "A computer and a reliable internet connection." |
| /families/online-academy | FAQ – How do we get started? | Get in touch and we'll set up a call to talk you through everything. | Remove, or merge into "What happens after we enquire?" | B8 (same answer twice) | held – needs sign-off |
| /families/online-academy | Closing band | (as on the GCSE page) | (as suggested for the GCSE page) | A1, A2, B3, B8 | done |

## /families/about

/families/about shows /about's content (shared AboutContent) without the mission band. The story works well for parents – it's warm, and the parents' reaction in chapter 02 is a strong moment. But three parts are written for school leaders.

| Page | Section | Current text | Suggested text | Why (which rule) | Status |
|---|---|---|---|---|---|
| /families/about | Hero | We believe education should prepare students for the world they're actually going into · We're a team of educators, creators and people who care deeply about what happens to young people beyond the classroom… | keep | A4. It works for parents as it is. | keep |
| /families/about | Why we care | We care about the parts of education *that are hardest to measure* · …harder to teach, harder to timetable and harder to measure… | keep | A4. "Timetable" is school-flavoured, but it reads naturally. | keep |
| /families/about | Our story (six chapters) | It all started with a slightly crazy idea. … And the crazy thing? We're only getting started. | keep | A1 (the storytelling register). Chapter 02 ("it was the parents that really got us") speaks directly to families. | keep |
| /families/about | The trust schools place in us | We're proud of the trust *schools place in us* · Schools don't choose partners lightly, and we've never taken that trust for granted… | ⚑ School. Hide on /families/about, or keep only the figures with a family heading such as "Trusted by *more than 350 schools*" (approved figure) | B5: addressed to schools choosing a partner. The figures themselves are useful proof for parents. | done – rewritten for parents: "WHO WE'VE WORKED WITH" · "Trusted by *more than 350 schools*" · no paragraph · the figures kept · "For OxfordAQA's Global Skills Projects" · "Schools and organisations we've worked with include" (/about unchanged) |
| /families/about | Testimonials | Eight quotes from school leaders (e.g. Silas Edmonds, Tom Penny, Andrew Elias) | ⚑ School. Hide on /families/about until family-facing testimonials are approved | B9 and the families content rule (no testimonials on families pages). They also praise us to other schools ("I would recommend to any school…"). | done – hidden (the carousel's code kept, not rendered; /about unchanged) |
| /families/about | What it's like to work with us | We want working with us *to feel easy* · We know schools have enough complexity already… a real person who knows your school… Listen first · Fit around your school · Solve what matters · We want schools to feel like we're part of their team | ⚑ School. Hide on /families/about. A family version needs facts we haven't confirmed (e.g. whether families have a named contact), so don't rewrite it until they are | B5 and B9: "your school", "fit around your school", a named contact. Rewriting would create a new promise. | done – rewritten for parents rather than hidden, using only what the families FAQs already say: "WHAT HAPPENS WHEN YOU GET IN TOUCH" · "We want getting started *to feel easy*" · "Choosing the right learning for your child is a big decision, so we try to keep it simple." · 01 Tell us about your child · 02 We talk it through · 03 We recommend the right route · no tags or closing line (/about unchanged) |

## /families/contact

| Page | Section | Current text | Suggested text | Why (which rule) | Status |
|---|---|---|---|---|---|
| /families/contact | Hero – heading | Get in touch | Get in *touch* | A2 (as on /contact) | held – needs sign-off |
| /families/contact | Hero – lead | Tell us a little about your child and where you're based, and a member of our team will be in touch to discuss the next steps. | Tell us a little about your child and where you're based. We'll arrange a call to talk through the options and recommend the right route. | B3 (says what "next steps" means, using the FAQ's own facts); A1. | held – needs sign-off |

## Enquiry form (pop-up and /families/contact)

| Page | Section | Current text | Suggested text | Why (which rule) | Status |
|---|---|---|---|---|---|
| Enquiry form | Title | Tell us a bit more | Tell us about your child | B1, B3: it's the first thing in the pop-up, so "more" has nothing to refer to. | done |
| Enquiry form | Labels | Parent first name · Last name · Email · Phone / WhatsApp (optional) · Country · Child's age | keep | B1. "Parent first name" usefully separates the parent's details from the child's. | keep |
| Enquiry form | Year group label | Child's current year group (optional) | Child's current year group or grade (optional) | B4/B5: many international families use grades (the schools side has a Years / Grades toggle). | done – applied as "Year group or grade (optional)" |
| Enquiry form | Schooling options | Attends a school · Home-schooled · Other | keep | B4 | keep |
| Enquiry form | Interest options | International GCSE · Online Academy · Not sure yet | keep | B3 | keep |
| Enquiry form | Marketing opt-in | Send me updates from 8billionideas, including programmes, events, resources for schools and our newsletter. | Send me updates from 8billionideas, including news about our learning for families and our newsletter. | ⚑ School ("resources for schools"). **Sign-off**: this is consent wording for the Contact form's HubSpot subscription, so check with the HubSpot admin. | held – needs sign-off (not changed, as asked) |
| Enquiry form | Consent line | By clicking submit below, you consent to allow 8billionideas to store and process the personal information submitted above to provide you the content requested. | By sending this enquiry, you agree that 8billionideas can store and process the details above to respond to you. | The button says "Send enquiry", not "submit", and "the content requested" is a downloads phrase. **Sign-off** (legal wording, shared with /contact). | held – needs sign-off |
| Enquiry form | Unsubscribe and privacy lines | You can unsubscribe from our emails at any time… For more information on how we use your data, please see our Privacy Policy. | keep | – | keep |
| Enquiry form | Button, success, failure | Send enquiry · Thanks, [name]! A member of our team will be in touch soon. · Something went wrong sending your message. Please try again, or email hello@8billionideas.com. | keep | A8, B3 | keep |
| Enquiry form | Errors | Please enter your first name · Please choose your country from the list · … | keep | A1 | keep |

## Shared parts of every families page

| Page | Section | Current text | Suggested text | Why (which rule) | Status |
|---|---|---|---|---|---|
| All families pages | Footer | EXPLORE: Our Curriculum · Qualifications · Pricing · Case Studies · RESOURCES: Future Jobs Kit 2.0 · My First Job Kit · First CV Workshop · COMPANY: About us · Careers · Contact us · Log in | ⚑ School. A families footer: Home · International GCSE · Online Academy · About us (/families/about) · Contact us (/families/contact), plus the legal links. No Pricing. | B5: the footer links to schools pages, including £ prices on /pricing and the schools contact form. A layout change rather than copy; also in the site audit. | done – Explore: Families home · International GCSE · Online Academy; Company: About us · Contact us · For schools; the logo goes to /families; the schools footer is unchanged |
| All families pages | Footer – mission line | We give every student on the planet the skills, belief and values to change the world. | keep | A7 | keep |
| All families pages | Nav | Home · International GCSE · Online Academy · About us · Contact us · Enquire now | keep | A8 | keep |
| /families, /families/online-academy | Skill names | Critical thinking, Problem-solving… (sentence case) | keep sentence case on the families side and note it in CLAUDE.md, or switch to the schools side's Title Case | A9: pick one per side. | held – needs sign-off |
