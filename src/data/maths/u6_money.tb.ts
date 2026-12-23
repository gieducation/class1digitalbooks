import type {TextbookLesson} from '../../types/textbook';

export const maU6MoneyTb: TextbookLesson = {
  id: 'ma-u6',
  subject: 'maths',
  number: 'Unit 6',
  title: 'Money · ద్రవ్యం (డబ్బు)',
  subtitle: "Laya's Birthday at Orphanage Home — Coins & Notes (Part 11 → 12)",
  pages: 'Page 208 (continues in Part 12)',
  focusBadge: 'Money ₹',
  lang: 'en-IN',
  partStatus: 'partial',
  continuedInPart: 'Part 12',
  steps: [
    {
      id: 'intro-orphanage',
      label: 'Birthday Story',
      emoji: '🪙',
      card: {
        type: 'listen-story',
        title: "Unit 6 — Money · Laya's Birthday at Orphanage Home (p. 208)",
        prompts: [
          'Laya plans to celebrate her birthday at an orphanage home.',
          'She wants to buy fruits, pencils etc. to give them with the money saved in her piggy bank.',
          'She broke her piggy bank. It has notes and coins — let us see them in Part 12!',
          'Learning Outcomes: • Identify upto ₹100 rupees (coins and notes). (CG-8)  • Apply money to buy things. (CG-7, CG-8)  • Able to tendering up to 20 Rupees. (CG-8)',
        ],
        image: '/images/textbook/maths/u6/laya_orphanage_scene.jpg',
        imageAlt: 'Laya sharing apples, notebooks, pencils and biscuits with children at an orphanage home',
      },
    },
    {
      id: 'continued',
      label: 'Continued in Part 12',
      emoji: '➡️',
      card: {
        type: 'continued',
        nextPartLabel: 'Part 12',
        pendingPages: 'Pages 209+ (Telugu mirror, piggy bank notes & coins, shopping & money exercises)',
        note: 'Upload Part 12 PDF to continue Maths Unit 6: Money!',
      },
    },
  ],
};
