import {UnitLesson} from '../../types/curriculum';

export const u4_2_vegetables: UnitLesson = {
  id: 'en-u4-2',
  subject: 'english',
  number: 'Unit 4.2',
  title: 'Vegetables',
  subtitle: 'The Yummy Vegetables, CVC -i- & magic-e unscramble',
  month: 'Dec',
  pages: 'Pages 93–100',
  focusBadge: 'Vegetables · -i-',
  lang: 'en-IN',
  steps: [
    {
      id: 'reading',
      label: 'Story Time',
      emoji: '🥕',
      block: {
        type: 'reading',
        title: 'The Yummy Vegetables',
        passage: {
          title: 'The Yummy Vegetables',
          lines: [
            'Fresh vegetables keep us healthy and strong.',
            'Carrots are orange and good for our eyes.',
            'Tomatoes are red and juicy.',
            'Spinach and ladies finger are green and yummy!',
            'Let us eat vegetables every day.',
          ],
          questions: [
            {id: 'vq1', prompt: 'What keeps us healthy and strong?', options: ['Vegetables', 'Only chips', 'Paper'], correctIndex: 0},
            {id: 'vq2', prompt: 'Which vegetable is good for our eyes?', options: ['Carrot', 'Stone', 'Pencil'], correctIndex: 0},
            {id: 'vq3', prompt: 'What colour are tomatoes?', options: ['Blue', 'Red', 'Black'], correctIndex: 1},
          ],
        },
      },
    },
    {
      id: 'sort',
      label: 'Colour Sort',
      emoji: '🧺',
      block: {
        type: 'sort',
        title: 'Sort Vegetables by Colour',
        instruction: 'Place green vegetables and other colour vegetables in the right baskets.',
        buckets: [
          {id: 'green', label: 'Green Veggies', hint: 'Leafy & green'},
          {id: 'other', label: 'Red / Orange / Purple', hint: 'Colourful veggies'},
        ],
        items: [
          {id: '1', label: 'Ladies finger', bucketId: 'green', emoji: '🫛'},
          {id: '2', label: 'Tomato', bucketId: 'other', emoji: '🍅'},
          {id: '3', label: 'Spinach', bucketId: 'green', emoji: '🥬'},
          {id: '4', label: 'Carrot', bucketId: 'other', emoji: '🥕'},
          {id: '5', label: 'Cabbage', bucketId: 'green', emoji: '🥦'},
          {id: '6', label: 'Brinjal', bucketId: 'other', emoji: '🍆'},
        ],
      },
    },
    {
      id: 'phonics',
      label: 'CVC -i- & Magic e',
      emoji: '🛠️',
      block: {
        type: 'word-builder',
        title: 'Short "i" (-in, -id, -ip, -it) & Unscramble',
        instruction: 'Build CVC words and unscramble the magic-e words!',
        branches: [
          {prefix: 'p / t / b / w', suffixes: ['in', 'ip', 'it'], results: ['pin', 'tip', 'bit', 'win']},
          {prefix: 'k / l / h / s', suffixes: ['id', 'it', 'ip'], results: ['kid', 'lid', 'hit', 'sip']},
        ],
        unscramble: [
          {scrambled: 'm a n e', answer: 'name'},
          {scrambled: 'm a g e', answer: 'game'},
          {scrambled: 'p o r e', answer: 'rope'},
          {scrambled: 'p a t e', answer: 'tape'},
          {scrambled: 'b u c e', answer: 'cube'},
          {scrambled: 't i k e', answer: 'kite'},
          {scrambled: 'n o b e', answer: 'bone'},
        ],
      },
    },
    {
      id: 'quiz',
      label: 'Quiz',
      emoji: '❓',
      block: {
        type: 'quiz',
        title: 'Vegetables Quiz',
        questions: [
          {id: 'q1', prompt: 'Which vegetable makes your eyes water when cut?', emoji: '🧅', options: ['Onion', 'Potato', 'Carrot'], correctIndex: 0},
          {id: 'q2', prompt: 'Which vegetable is purple?', emoji: '🍆', options: ['Brinjal', 'Peas', 'Spinach'], correctIndex: 0},
          {id: 'q3', prompt: 'Which word rhymes with "pin"?', emoji: '📌', options: ['tin', 'pot', 'fan'], correctIndex: 0},
        ],
      },
    },
  ],
};
