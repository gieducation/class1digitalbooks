# Digital Mana Badi — Class 1 Sem 2 Textbook Rollout Tracker

## Status (After Part 3)
- **Front Matter (Part 1, PDF pp. 1–12):** COMPLETE (`src/data/frontMatter.ts`)
  - Cover spread, subject overview table, clickable Telugu Index, Constitution Preamble/Duties/RTE 2009, Maa Telugu Talli, Telugu & English Vande Mataram / Anthem / Pledge, NEP-2020 & Gandhi's Talisman, 5 Holistic Domains, NIPUN Lakshyas, CG 9/10/12, Competencies.
- **Telugu Lesson 9 (`te-l09` — ఆట, pp. 1–5):** COMPLETE (`src/data/telugu/lesson09.tb.ts`)
- **Telugu Lesson 10 (`te-l10` — జడ – దండ, pp. 6–10):** COMPLETE (`src/data/telugu/lesson10.tb.ts`)
- **Telugu Lesson 11 (`te-l11` — ఇల్లు – ఈగ, pp. 11–15):** COMPLETE (`src/data/telugu/lesson11.tb.ts`)
- **Telugu Lesson 12 (`te-l12` — ఎలుకమ్మ, pp. 16–20):** COMPLETE (`src/data/telugu/lesson12.tb.ts`)
- **Telugu Lesson 13 (`te-l13` — అమ్మ ఒడి, pp. 21–25):** COMPLETE (`src/data/telugu/lesson13.tb.ts`)
- **Telugu Lesson 14 (`te-l14` — మేఘం – ఛత్రం, pp. 26–30):** COMPLETE (`src/data/telugu/lesson14.tb.ts`)
- **Telugu Lesson 15 (`te-l15` — పాఠశాల పండుగ, pp. 31–35):** COMPLETE (`src/data/telugu/lesson15.tb.ts`)
- **Telugu Lesson 16 (`te-l16` — శుభదాయిని, pp. 36–40):** COMPLETE (`src/data/telugu/lesson16.tb.ts`)
- **Telugu Lesson 17 (`te-l17` — గలగల మాటలు, pp. 41–46):** COMPLETE (`src/data/telugu/lesson17.tb.ts`)
- **Telugu Lesson 18 (`te-l18` — గుణింతాలం, pp. 47–48 / 52):** PARTIAL (`src/data/telugu/lesson18.tb.ts`)
  - **Next part needed:** **Part 4** to finish Lesson 18 (pp. 49–52) and add Telugu back matter (`పద్యరత్నాలు`, `సూక్తులు`, `గుణింతాల పట్టికలు`, `భావనాపటం`, pp. 53–58), then continue into English Blossoms.
- **Remaining:** Parts 4–15 (end of Telugu, English Blossoms, Maths Magic).

## Rules for Every New Part
1. Process **1 PDF (20 pages)** at a time so zero lines, rhymes, stories, questions, or images are missed.
2. Link seamlessly to any partial lesson from the previous part (replace its `continued` card and set `partStatus: 'complete'`).
3. Keep modular small files (`src/data/<subject>/<lesson>.tb.ts`) and register them in `src/data/textbookIndex.ts`.
4. Render & crop lightweight JPG illustrations into `public/images/textbook/<subject>/<lesson>/`.
5. **Delete the raw uploaded PDF immediately** after cropping (`public/assets/aistudio/*.pdf` is also ignored in `.gitignore`) so GitHub pushes stay fast and lightweight.
6. Update `/TEXTBOOK_PROGRESS.md` after every part.
7. Run `compile_applet` + `lint_applet` before finishing each part.

## How to Resume After Break
Open this same project (or pull from `gieducation/class1workbook`), attach **Part 4**, and send:
> "Read TEXTBOOK_PROGRESS.md and continue with Part 4 (finish Lesson 18 first, follow the same modular flow, update TEXTBOOK_PROGRESS.md, delete the raw PDF after cropping)."
