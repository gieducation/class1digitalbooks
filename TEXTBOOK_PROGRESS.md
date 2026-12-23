# Digital Mana Badi — Class 1 Sem 2 Textbook Rollout Tracker

## Status (After Part 5)
- **Front Matter (Part 1, PDF pp. 1–12):** COMPLETE (`src/data/frontMatter.ts`)
- **Telugu లోగిలి – 1 (Lessons 9–18 + Back Matter, pp. 1–58):** **100% COMPLETE!**
- **English – Blossoms – 1 Front Matter (pp. 59–62):** COMPLETE (`src/data/frontMatter.ts`: `en-index`, `en-nipun`)
- **English Unit 3.1 (`en-u3-1` — Numbers, pp. 63–73):** **COMPLETE** (`src/data/english/u3_1_numbers.tb.ts`)
- **English Unit 3.2 (`en-u3-2` — Colours, pp. 74–81):** **COMPLETE** (`src/data/english/u3_2_colours.tb.ts`)
- **English Unit 4.1 (`en-u4-1` — Fruits, pp. 82–88):** **COMPLETE** (`src/data/english/u4_1_fruits.tb.ts`)
- **Next part needed:** **Part 6** starting at English Unit 4.2 Vegetables (pp. 89–94), Unit 5.1 Animals Around Us (pp. 95–101), Unit 5.2 Birds (pp. 102–109).
- **Remaining:** Parts 6–15 (rest of English Blossoms, Maths Magic).

## Rules for Every New Part
1. Process **1 PDF (20 pages)** at a time so zero lines, rhymes, stories, questions, or images are missed.
2. Link seamlessly to any partial lesson from the previous part (replace its `continued` card and set `partStatus: 'complete'`).
3. Keep modular small files (`src/data/<subject>/<lesson>.tb.ts`) and register them in `src/data/textbookIndex.ts`.
4. Render & crop lightweight JPG illustrations into `public/images/textbook/<subject>/<lesson>/`.
5. **Delete the raw uploaded PDF immediately** after cropping (`public/assets/aistudio/*.pdf` is also ignored in `.gitignore`) so GitHub pushes stay fast and lightweight.
6. Update `/TEXTBOOK_PROGRESS.md` after every part.
7. Run `compile_applet` + `lint_applet` before finishing each part.

## How to Resume After Break
Open this same project (or pull from `gieducation/class1workbook`), attach **Part 6**, and send:
> "Read TEXTBOOK_PROGRESS.md and continue with Part 6 (follow the same modular flow, update TEXTBOOK_PROGRESS.md, delete the raw PDF after cropping)."
