import {UnitLesson} from '../../types/curriculum';

export const u6_1_days: UnitLesson = {
  id: 'en-u6-1',
  subject: 'english',
  number: 'Unit 6.1',
  title: 'Days of the Week',
  subtitle: 'AP MDM Menu, Yesterday/Today/Tomorrow, Word Search & -sh-',
  month: 'Feb',
  pages: 'Pages 115–122',
  focusBadge: '7 Days · -sh-',
  lang: 'en-IN',
  steps: [
    {
      id: 'mdm',
      label: 'MDM Menu',
      emoji: '🍽️',
      block: {
        type: 'info-cards',
        title: 'AP School MDM Menu (Mon–Sat)',
        subtitle: 'Tap each day to hear the name & tasty menu!',
        cards: [
          {title: 'Monday', subtitle: 'Chikki + Boiled Egg', emoji: '🥚', speak: 'Monday. Chikki and egg.'},
          {title: 'Tuesday', subtitle: 'Ragi Malt + Boiled Egg', emoji: '🥣', speak: 'Tuesday. Ragi malt and egg.'},
          {title: 'Wednesday', subtitle: 'Chikki + Boiled Egg', emoji: '🥚', speak: 'Wednesday. Chikki and egg.'},
          {title: 'Thursday', subtitle: 'Ragi Malt + Boiled Egg', emoji: '🥣', speak: 'Thursday. Ragi malt and egg.'},
          {title: 'Friday', subtitle: 'Chikki + Boiled Egg', emoji: '🥚', speak: 'Friday. Chikki and egg.'},
          {title: 'Saturday', subtitle: 'Ragi Malt', emoji: '🥤', speak: 'Saturday. Ragi malt.'},
          {title: 'Sunday', subtitle: 'Holiday! Play & read!', emoji: '🎉', speak: 'Sunday. Holiday.'},
        ],
      },
    },
    {
      id: 'match',
      label: 'Order Match',
      emoji: '📅',
      block: {
        type: 'match',
        title: 'Match Day Order (1st to 7th)',
        instruction: 'Match each number position to its day of the week.',
        pairs: [
          {id: 'd1', left: '1st day', right: 'Sunday'},
          {id: 'd2', left: '2nd day', right: 'Monday'},
          {id: 'd3', left: '3rd day', right: 'Tuesday'},
          {id: 'd4', left: '4th day', right: 'Wednesday'},
          {id: 'd5', left: '5th day', right: 'Thursday'},
          {id: 'd6', left: '6th day', right: 'Friday'},
          {id: 'd7', left: '7th day', right: 'Saturday'},
        ],
      },
    },
    {
      id: 'search',
      label: 'Word Search',
      emoji: '🔍',
      block: {
        type: 'word-search',
        title: 'Find Days in the Grid',
        spec: {
          prompt: 'Tap letters to find these words: SUN, MON, FRI, DAY',
          grid: [
            ['S', 'U', 'N', 'P', 'Q'],
            ['A', 'M', 'O', 'N', 'R'],
            ['T', 'F', 'R', 'I', 'X'],
            ['D', 'A', 'Y', 'Z', 'K'],
            ['B', 'C', 'L', 'W', 'V'],
          ],
          words: ['SUN', 'MON', 'FRI', 'DAY'],
        },
      },
    },
    {
      id: 'phonics',
      label: '-sh- Phonics',
      emoji: '🐚',
      block: {
        type: 'word-builder',
        title: 'Words with "sh" Sound',
        instruction: 'Tap to blend "sh" at the start or end of words.',
        branches: [
          {prefix: 'sh', suffixes: ['ip', 'op', 'oe', 'ell'], results: ['ship', 'shop', 'shoe', 'shell']},
          {prefix: 'fi / di / wa / bru', suffixes: ['sh'], results: ['fish', 'dish', 'wash', 'brush']},
        ],
      },
    },
    {
      id: 'quiz',
      label: 'Quiz',
      emoji: '❓',
      block: {
        type: 'quiz',
        title: 'Days of the Week Quiz',
        questions: [
          {id: 'q1', prompt: 'If today is Tuesday, what was yesterday?', emoji: '⬅️', options: ['Monday', 'Wednesday', 'Friday'], correctIndex: 0},
          {id: 'q2', prompt: 'If today is Friday, what is tomorrow?', emoji: '➡️', options: ['Thursday', 'Saturday', 'Sunday'], correctIndex: 1},
          {id: 'q3', prompt: 'How many days are there in a week?', emoji: '📅', options: ['5', '7', '12'], correctIndex: 1},
          {id: 'q4', prompt: 'Which word starts with "sh"?', emoji: '🚢', options: ['ship', 'chat', 'bat'], correctIndex: 0},
        ],
      },
    },
    {
      id: 'trace',
      label: 'Trace Days',
      emoji: '✍️',
      block: {
        type: 'trace',
        title: 'Trace Days of the Week',
        instruction: 'Practice neat handwriting on the lines.',
        words: [
          {text: 'Sunday'},
          {text: 'Monday'},
          {text: 'Friday'},
        ],
      },
    },
  ],
};
