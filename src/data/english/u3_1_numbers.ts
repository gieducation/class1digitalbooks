import {UnitLesson} from '../../types/curriculum';

export const u3_1_numbers: UnitLesson = {
  id: 'en-u3-1',
  subject: 'english',
  number: 'Unit 3.1',
  title: 'Numbers',
  subtitle: 'Count 1–6, singular/plural, this/these & ordinals (1st–5th)',
  month: 'Nov',
  pages: 'Pages 68–78',
  focusBadge: '1–6 · CVC -o-',
  lang: 'en-IN',
  steps: [
    {
      id: 'rhyme',
      label: 'Rhyme & Tank',
      emoji: '🐟',
      block: {
        type: 'info-cards',
        title: 'Fish Tank 1 to 6 & Number Rhyme',
        subtitle: 'One, two, three, four, five — once I caught a fish alive!',
        cards: [
          {title: '1 — One', subtitle: 'One fish swimming', emoji: '🐟', speak: 'One fish'},
          {title: '2 — Two', subtitle: 'Two little fish', emoji: '🐟🐟', speak: 'Two fish'},
          {title: '3 — Three', subtitle: 'Three happy fish', emoji: '🐟🐟🐟', speak: 'Three fish'},
          {title: '4 — Four', subtitle: 'Four bright fish', emoji: '🐠🐠🐠🐠', speak: 'Four fish'},
          {title: '5 — Five', subtitle: 'Five dancing fish', emoji: '🐡🐡🐡🐡🐡', speak: 'Five fish'},
          {title: '6 — Six', subtitle: 'Six shiny fish', emoji: '🐠🐟🐠🐟🐠🐟', speak: 'Six fish'},
        ],
      },
    },
    {
      id: 'ordinals',
      label: '1st to 5th',
      emoji: '🏅',
      block: {
        type: 'match',
        title: 'Match Ordinals (1st to 5th)',
        instruction: 'Match each position number to its ordinal word.',
        pairs: [
          {id: 'p1', left: '1st', right: 'First', leftEmoji: '🥇'},
          {id: 'p2', left: '2nd', right: 'Second', leftEmoji: '🥈'},
          {id: 'p3', left: '3rd', right: 'Third', leftEmoji: '🥉'},
          {id: 'p4', left: '4th', right: 'Fourth', leftEmoji: '4️⃣'},
          {id: 'p5', left: '5th', right: 'Fifth', leftEmoji: '5️⃣'},
        ],
      },
    },
    {
      id: 'sort',
      label: 'This / These',
      emoji: '📦',
      block: {
        type: 'sort',
        title: 'Singular (This) vs Plural (These)',
        instruction: 'Sort one thing into "This is" and many things into "These are".',
        buckets: [
          {id: 'one', label: 'This is (One)', hint: 'Singular'},
          {id: 'many', label: 'These are (Many)', hint: 'Plural (-s)'},
        ],
        items: [
          {id: '1', label: 'a book', bucketId: 'one', emoji: '📕'},
          {id: '2', label: 'two books', bucketId: 'many', emoji: '📚'},
          {id: '3', label: 'a ball', bucketId: 'one', emoji: '⚽'},
          {id: '4', label: 'three balls', bucketId: 'many', emoji: '⚽⚽⚽'},
          {id: '5', label: 'a pen', bucketId: 'one', emoji: '🖊️'},
          {id: '6', label: 'four pens', bucketId: 'many', emoji: '🖊️🖊️'},
        ],
      },
    },
    {
      id: 'phonics',
      label: 'CVC -o-',
      emoji: '🔤',
      block: {
        type: 'word-builder',
        title: 'Build CVC Words (-ob, -og, -op, -ot)',
        instruction: 'Tap endings to blend and read short "o" words aloud.',
        branches: [
          {prefix: 'b / c / d / j', suffixes: ['ob', 'og', 'op', 'ot'], results: ['bob', 'dog', 'cop', 'jot']},
          {prefix: 'p / m / h / t', suffixes: ['op', 'ot', 'og'], results: ['pop', 'hot', 'hog']},
        ],
      },
    },
    {
      id: 'quiz',
      label: 'Quiz',
      emoji: '❓',
      block: {
        type: 'quiz',
        title: 'Numbers Quick Quiz',
        questions: [
          {id: 'q1', prompt: 'How many legs does a cow have?', emoji: '🐄', options: ['Two', 'Four', 'Six'], correctIndex: 1},
          {id: 'q2', prompt: 'Which word means more than one?', emoji: '📚', options: ['book', 'books', 'pen'], correctIndex: 1},
          {id: 'q3', prompt: 'Choose the correct sentence for 3 apples.', emoji: '🍎🍎🍎', options: ['This is apples.', 'These are apples.', 'These is apple.'], correctIndex: 1},
          {id: 'q4', prompt: 'Which word rhymes with "dog"?', emoji: '🐶', options: ['log', 'cat', 'pin'], correctIndex: 0},
        ],
      },
    },
    {
      id: 'trace',
      label: 'Trace Aa–Zz',
      emoji: '✍️',
      block: {
        type: 'trace',
        title: 'Trace Number Words & Letters',
        instruction: 'Trace carefully on the ruled lines.',
        words: [
          {text: 'One Two'},
          {text: 'Three Four'},
          {text: 'Five Six'},
        ],
      },
    },
  ],
};
