# Digital Mana Badi — Class 1 Sem 2 Textbook Rollout Tracker

## Status (After Part 11)
- **Front Matter (Part 1, PDF pp. 1–12):** COMPLETE (`src/data/frontMatter.ts`)
- **Telugu లోగిలి – 1 (Lessons 9–18 + Back Matter, pp. 1–58):** **100% COMPLETE!**
- **English – Blossoms – 1 (Front Matter + Units 3.1–6.2 + Mind Map, pp. 59–128):** **100% COMPLETE!**
- **Maths Magic – 1 Front Matter (pp. 129–133):** **COMPLETE** (`src/data/frontMatter.ts`: `ma-index`, `ma-nipun`)
- **Maths Unit 4 (`ma-u4` — Numbers 10 to 20 / సంఖ్యలు 10–20, pp. 134–159):** **COMPLETE** (`src/data/maths/u4_numbers10_20.tb.ts`)
- **Maths Unit 5 (`ma-u5` — Numbers 21 to 100 / సంఖ్యలు 21–100, pp. 160–207):** **COMPLETE** (`src/data/maths/u5_numbers21_100.tb.ts`)
- **Maths Unit 6 (`ma-u6` — Money / ద్రవ్యం, p. 208):** **PARTIAL** (`src/data/maths/u6_money.tb.ts` — awaiting **Part 12** for p. 209+)
- **Next part needed:** **Part 12** starting at page 209 (rest of Maths Unit 6: Money — Telugu mirror, coins & notes, shopping activities & exercises).
- **Remaining:** Parts 12–15 (rest of Maths Magic – 1).

## Rules for Every New Part
1. Process **1 PDF (20 pages)** at a time so zero lines, rhymes, stories, questions, or images are missed.
2. Link seamlessly to any partial lesson from the previous part (replace its `continued` card and set `partStatus: 'complete'`).
3. Keep modular small files (`src/data/<subject>/<lesson>.tb.ts`) and register them in `src/data/textbookIndex.ts`.
4. Render & crop lightweight JPG illustrations into `public/images/textbook/<subject>/<lesson>/`.
5. **Delete the raw uploaded PDF immediately** after cropping (`public/assets/aistudio/*.pdf` is also ignored in `.gitignore`) so GitHub pushes stay fast and lightweight.
6. Update `/TEXTBOOK_PROGRESS.md` after every part.
7. Run `compile_applet` + `lint_applet` before finishing each part.

## How to Resume After Break
Open this same project (or pull from `gieducation/class1workbook`), attach **Part 12**, and send:
> "Read TEXTBOOK_PROGRESS.md and continue with Part 12 (follow the same modular flow, update TEXTBOOK_PROGRESS.md, delete the raw PDF after cropping)."
