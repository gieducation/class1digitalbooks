# Digital Mana Badi — Class 1 Sem 2 Textbook Rollout Tracker

## Status (After Part 7)
- **Front Matter (Part 1, PDF pp. 1–12):** COMPLETE (`src/data/frontMatter.ts`)
- **Telugu లోగిలి – 1 (Lessons 9–18 + Back Matter, pp. 1–58):** **100% COMPLETE!**
- **English – Blossoms – 1 (Front Matter + Units 3.1–6.2 + Mind Map, pp. 59–128):** **100% COMPLETE!**
  - Front Matter (`en-index`, `en-nipun`) & Back Matter (`en-mindmap`, p. 128) in `src/data/frontMatter.ts`
  - Unit 3.1 (`en-u3-1` Numbers, pp. 63–73) · Unit 3.2 (`en-u3-2` Colours, pp. 74–81)
  - Unit 4.1 (`en-u4-1` Fruits, pp. 82–88) · Unit 4.2 (`en-u4-2` Vegetables, pp. 89–94)
  - Unit 5.1 (`en-u5-1` Animals Around Us, pp. 95–101) · Unit 5.2 (`en-u5-2` Birds, pp. 102–109)
  - Unit 6.1 (`en-u6-1` Days of the Week, pp. 110–117) · Unit 6.2 (`en-u6-2` Seasons and Months, pp. 118–127)
- **Next part needed:** **Part 8** starting **Maths Magic – 1 (గణితంతో గమ్మత్తు)** at page 129!
- **Remaining:** Parts 8–15 (Maths Magic – 1).

## Rules for Every New Part
1. Process **1 PDF (20 pages)** at a time so zero lines, rhymes, stories, questions, or images are missed.
2. Link seamlessly to any partial lesson from the previous part (replace its `continued` card and set `partStatus: 'complete'`).
3. Keep modular small files (`src/data/<subject>/<lesson>.tb.ts`) and register them in `src/data/textbookIndex.ts`.
4. Render & crop lightweight JPG illustrations into `public/images/textbook/<subject>/<lesson>/`.
5. **Delete the raw uploaded PDF immediately** after cropping (`public/assets/aistudio/*.pdf` is also ignored in `.gitignore`) so GitHub pushes stay fast and lightweight.
6. Update `/TEXTBOOK_PROGRESS.md` after every part.
7. Run `compile_applet` + `lint_applet` before finishing each part.

## How to Resume After Break
Open this same project (or pull from `gieducation/class1workbook`), attach **Part 8**, and send:
> "Read TEXTBOOK_PROGRESS.md and continue with Part 8 (follow the same modular flow, update TEXTBOOK_PROGRESS.md, delete the raw PDF after cropping)."
