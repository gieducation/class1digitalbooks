import {UnitLesson} from '../../types/curriculum';

export const u4_1_fruits: UnitLesson = {
  id: 'en-u4-1',
  subject: 'english',
  number: 'Unit 4.1',
  title: 'Fruits',
  subtitle: 'Fruit vs Veg, like/don’t like, CVC -e- & secret code',
  month: 'Dec',
  pages: 'Pages 86–92',
  focusBadge: 'Fruits · -e-',
  lang: 'en-IN',
  steps: [
    {
      id: 'sort',
      label: 'Fruit / Veg',
      emoji: '🧺',
      block: {
        type: 'sort',
        title: 'Sort Fruits and Vegetables',
        instruction: 'Put each item into the Fruits or Vegetables basket.',
        buckets: [
          {id: 'fruit', label: 'Fruits', hint: 'Sweet & juicy'},
          {id: 'veg', label: 'Vegetables', hint: 'Used in curries'},
        ],
        items: [
          {id: '1', label: 'Mango', bucketId: 'fruit', emoji: '🥭'},
          {id: '2', label: 'Potato', bucketId: 'veg', emoji: '🥔'},
          {id: '3', label: 'Banana', bucketId: 'fruit', emoji: '🍌'},
          {id: '4', label: 'Brinjal', bucketId: 'veg', emoji: '🍆'},
          {id: '5', label: 'Grapes', bucketId: 'fruit', emoji: '🍇'},
          {id: '6', label: 'Carrot', bucketId: 'veg', emoji: '🥕'},
        ],
      },
    },
    {
      id: 'match',
      label: 'Match Fruits',
      emoji: '🍎',
      block: {
        type: 'match',
        title: 'Match Fruit Names & Colours',
        instruction: 'Match each fruit to its colour/clue.',
        pairs: [
          {id: 'p1', left: 'Apple', right: 'Red & crunchy', leftEmoji: '🍎'},
          {id: 'p2', left: 'Mango', right: 'King of fruits', leftEmoji: '🥭'},
          {id: 'p3', left: 'Banana', right: 'Yellow & soft', leftEmoji: '🍌'},
          {id: 'p4', left: 'Orange', right: 'Juicy & orange', leftEmoji: '🍊'},
          {id: 'p5', left: 'Watermelon', right: 'Green out, red in', leftEmoji: '🍉'},
        ],
      },
    },
    {
      id: 'phonics',
      label: 'CVC -e-',
      emoji: '🛠️',
      block: {
        type: 'word-builder',
        title: 'Short "e" Rhyming Words (-et, -eg, -en, -ed)',
        instruction: 'Build rhyming words and listen carefully.',
        branches: [
          {prefix: 'p / n / j / w', suffixes: ['et', 'en'], results: ['pet', 'net', 'jet', 'wet']},
          {prefix: 'b / r / l / p', suffixes: ['ed', 'eg'], results: ['bed', 'red', 'leg', 'peg']},
        ],
        unscramble: [
          {scrambled: 'E D B', answer: 'BED'},
          {scrambled: 'O G D', answer: 'DOG'},
          {scrambled: 'G G E', answer: 'EGG'},
          {scrambled: 'T I K E', answer: 'KITE'},
        ],
      },
    },
    {
      id: 'quiz',
      label: 'Quiz',
      emoji: '❓',
      block: {
        type: 'quiz',
        title: 'Fruits & Secret Code Quiz',
        questions: [
          {id: 'q1', prompt: 'I like mangoes. I ______ like bitter gourd.', emoji: '🥭', options: ['do', "don't", 'am'], correctIndex: 1},
          {id: 'q2', prompt: 'Which fruit is called the King of Fruits?', emoji: '👑', options: ['Mango', 'Onion', 'Potato'], correctIndex: 0},
          {id: 'q3', prompt: 'Which word rhymes with "pen"?', emoji: '🖊️', options: ['hen', 'cat', 'cup'], correctIndex: 0},
          {id: 'q4', prompt: 'Secret code word: 10-21-13-16 (J-U-M-P)', emoji: '🦘', options: ['JUMP', 'GAME', 'KITE'], correctIndex: 0},
        ],
      },
    },
  ],
};
