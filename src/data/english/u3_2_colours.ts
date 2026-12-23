import {UnitLesson} from '../../types/curriculum';

export const u3_2_colours: UnitLesson = {
  id: 'en-u3-2',
  subject: 'english',
  number: 'Unit 3.2',
  title: 'Colours',
  subtitle: 'Rainbow colours, The Dolphin story & CVC -a- words',
  month: 'Nov',
  pages: 'Pages 79–85',
  focusBadge: 'Colours · -a-',
  lang: 'en-IN',
  steps: [
    {
      id: 'rhyme',
      label: 'Rainbow Rhyme',
      emoji: '🌈',
      block: {
        type: 'info-cards',
        title: 'The Sky is Blue — Colours Around Us',
        subtitle: 'Tap each card to hear the colour aloud!',
        cards: [
          {title: 'Red', subtitle: 'Apple is red', emoji: '🍎', speak: 'Red. Apple is red.'},
          {title: 'Orange', subtitle: 'Orange is orange', emoji: '🍊', speak: 'Orange. Orange is orange.'},
          {title: 'Yellow', subtitle: 'Sun is yellow', emoji: '☀️', speak: 'Yellow. Sun is yellow.'},
          {title: 'Green', subtitle: 'Leaf is green', emoji: '🍃', speak: 'Green. Leaf is green.'},
          {title: 'Blue', subtitle: 'Sky is blue', emoji: '☁️', speak: 'Blue. Sky is blue.'},
          {title: 'Violet / Purple', subtitle: 'Brinjal is purple', emoji: '🍆', speak: 'Purple. Brinjal is purple.'},
          {title: 'Pink', subtitle: 'Lotus is pink', emoji: '🪷', speak: 'Pink. Lotus is pink.'},
        ],
      },
    },
    {
      id: 'match',
      label: 'Crayon Match',
      emoji: '🖍️',
      block: {
        type: 'match',
        title: 'Match Colours & Things',
        instruction: 'Pair each colour with its matching object.',
        pairs: [
          {id: 'p1', left: 'Red', right: 'Tomato', leftEmoji: '🔴', rightEmoji: '🍅'},
          {id: 'p2', left: 'Yellow', right: 'Banana', leftEmoji: '🟡', rightEmoji: '🍌'},
          {id: 'p3', left: 'Green', right: 'Parrot', leftEmoji: '🟢', rightEmoji: '🦜'},
          {id: 'p4', left: 'Blue', right: 'Sky', leftEmoji: '🔵', rightEmoji: '🌤️'},
          {id: 'p5', left: 'Orange', right: 'Carrot', leftEmoji: '🟠', rightEmoji: '🥕'},
          {id: 'p6', left: 'White', right: 'Milk', leftEmoji: '⚪', rightEmoji: '🥛'},
          {id: 'p7', left: 'Black', right: 'Crow', leftEmoji: '⚫', rightEmoji: '🐦‍⬛'},
        ],
      },
    },
    {
      id: 'reading',
      label: 'The Dolphin',
      emoji: '🐬',
      block: {
        type: 'reading',
        title: 'Reading: THE DOLPHIN',
        passage: {
          title: 'THE DOLPHIN',
          image: '/images/english/dolphin.jpg',
          lines: [
            'Look at the dolphin in the blue sea.',
            'It is grey and blue in colour.',
            'It loves to swim and jump high.',
            'Dolphins are friendly and smart animals!',
          ],
          questions: [
            {id: 'dq1', prompt: 'Does a dolphin live in the sea?', options: ['Yes', 'No'], correctIndex: 0},
            {id: 'dq2', prompt: 'What colour is the sea?', options: ['Blue', 'Red', 'Yellow'], correctIndex: 0},
            {id: 'dq3', prompt: 'Is the dolphin friendly?', options: ['Yes', 'No'], correctIndex: 0},
          ],
        },
      },
    },
    {
      id: 'letters',
      label: 'A–a Match',
      emoji: '🔤',
      block: {
        type: 'match',
        title: 'Uppercase to Lowercase Match',
        instruction: 'Match each capital letter with its small letter.',
        pairs: [
          {id: 'l1', left: 'R', right: 'r'},
          {id: 'l2', left: 'B', right: 'b'},
          {id: 'l3', left: 'G', right: 'g'},
          {id: 'l4', left: 'Y', right: 'y'},
          {id: 'l5', left: 'P', right: 'p'},
        ],
      },
    },
    {
      id: 'phonics',
      label: 'CVC -a-',
      emoji: '🛠️',
      block: {
        type: 'word-builder',
        title: 'Build Short "a" Words (-at, -ad, -an, -ap)',
        instruction: 'Tap endings to make new words.',
        branches: [
          {prefix: 'c / m / b / p', suffixes: ['at', 'an', 'ap'], results: ['cat', 'man', 'cap']},
          {prefix: 's / d / f / t', suffixes: ['ad', 'an', 'ap'], results: ['sad', 'fan', 'tap']},
        ],
      },
    },
    {
      id: 'quiz',
      label: 'Quiz',
      emoji: '❓',
      block: {
        type: 'quiz',
        title: 'Colours & Rainbow Quiz',
        questions: [
          {id: 'q1', prompt: 'How many colours are in a rainbow?', emoji: '🌈', options: ['5', '7', '10'], correctIndex: 1},
          {id: 'q2', prompt: 'What is the colour of fresh grass?', emoji: '🌿', options: ['Green', 'Red', 'Black'], correctIndex: 0},
          {id: 'q3', prompt: 'Which word rhymes with "cat"?', emoji: '🐱', options: ['mat', 'sun', 'pen'], correctIndex: 0},
        ],
      },
    },
  ],
};
