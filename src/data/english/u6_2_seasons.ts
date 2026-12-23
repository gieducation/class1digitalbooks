import {UnitLesson} from '../../types/curriculum';

export const u6_2_seasons: UnitLesson = {
  id: 'en-u6-2',
  subject: 'english',
  number: 'Unit 6.2',
  title: 'Seasons and Months',
  subtitle: 'Four Seasons, 12 Months Train, Word Search & -ch- Phonics',
  month: 'Mar',
  pages: 'Pages 123–132',
  focusBadge: 'Seasons · -ch-',
  lang: 'en-IN',
  steps: [
    {
      id: 'match',
      label: 'Weather & Clothes',
      emoji: '🌦️',
      block: {
        type: 'match',
        title: 'Match Clothes to the Season',
        instruction: 'Pair each weather season with what we use or wear.',
        pairs: [
          {id: 'w1', left: 'Summer (Hot)', right: 'Cotton shirt & cap', leftEmoji: '☀️'},
          {id: 'w2', left: 'Rainy (Wet)', right: 'Umbrella & raincoat', leftEmoji: '🌧️'},
          {id: 'w3', left: 'Winter (Cold)', right: 'Sweater & muffler', leftEmoji: '❄️'},
          {id: 'w4', left: 'Spring (Flowers)', right: 'Garden blooms', leftEmoji: '🌸'},
        ],
      },
    },
    {
      id: 'reading',
      label: 'Four Seasons',
      emoji: '📖',
      block: {
        type: 'reading',
        title: 'The Four Seasons & Siddu',
        passage: {
          title: 'The Four Seasons',
          lines: [
            'Summer is hot and sunny. We eat sweet mangoes.',
            'Monsoon brings cool rain and green trees.',
            'Autumn sheds golden leaves gently.',
            'Winter is cold, so we wear warm sweaters.',
            'Spring brings colourful flowers everywhere!',
          ],
          questions: [
            {id: 'sq1', prompt: 'When do we wear warm sweaters?', options: ['Winter', 'Summer', 'Rainy'], correctIndex: 0},
            {id: 'sq2', prompt: 'Which season brings cool rain?', options: ['Monsoon / Rainy', 'Winter', 'Summer'], correctIndex: 0},
            {id: 'sq3', prompt: 'When do we eat sweet mangoes?', options: ['Summer', 'Winter', 'Autumn'], correctIndex: 0},
          ],
        },
      },
    },
    {
      id: 'months',
      label: '12 Months Train',
      emoji: '🚂',
      block: {
        type: 'info-cards',
        title: 'Month Train — All 12 Months',
        subtitle: 'Tap each coach to hear the month name!',
        cards: [
          {title: '1. January', emoji: '❄️', speak: 'January'},
          {title: '2. February', emoji: '🌸', speak: 'February'},
          {title: '3. March', emoji: '🌻', speak: 'March'},
          {title: '4. April', emoji: '☀️', speak: 'April'},
          {title: '5. May', emoji: '🥭', speak: 'May'},
          {title: '6. June', emoji: '🏫', speak: 'June'},
          {title: '7. July', emoji: '🌧️', speak: 'July'},
          {title: '8. August', emoji: '🇮🇳', speak: 'August'},
          {title: '9. September', emoji: '🍃', speak: 'September'},
          {title: '10. October', emoji: '🪔', speak: 'October'},
          {title: '11. November', emoji: '👧', speak: 'November'},
          {title: '12. December', emoji: '🎄', speak: 'December'},
        ],
      },
    },
    {
      id: 'search',
      label: 'Word Search',
      emoji: '🔍',
      block: {
        type: 'word-search',
        title: 'Find Season Words',
        spec: {
          prompt: 'Tap letters to find: HOT, COLD, WARM, RAIN',
          grid: [
            ['H', 'O', 'T', 'P', 'K'],
            ['C', 'O', 'L', 'D', 'X'],
            ['W', 'A', 'R', 'M', 'Z'],
            ['R', 'A', 'I', 'N', 'Q'],
            ['S', 'U', 'N', 'B', 'V'],
          ],
          words: ['HOT', 'COLD', 'WARM', 'RAIN'],
        },
      },
    },
    {
      id: 'phonics',
      label: '-ch- Phonics',
      emoji: '🛠️',
      block: {
        type: 'word-builder',
        title: 'Words with "ch" Sound',
        instruction: 'Blend "ch" words: chat, chop, chin, chess, bench, lunch!',
        branches: [
          {prefix: 'ch', suffixes: ['at', 'op', 'in', 'ess', 'eek'], results: ['chat', 'chop', 'chin', 'chess', 'cheek']},
          {prefix: 'ben / lun', suffixes: ['ch'], results: ['bench', 'lunch']},
        ],
      },
    },
    {
      id: 'quiz',
      label: 'Quiz',
      emoji: '❓',
      block: {
        type: 'quiz',
        title: 'Seasons & Months Quiz',
        questions: [
          {id: 'q1', prompt: 'How many months are in a year?', emoji: '📅', options: ['7', '10', '12'], correctIndex: 2},
          {id: 'q2', prompt: 'Which is the first month of the year?', emoji: '🎉', options: ['January', 'December', 'June'], correctIndex: 0},
          {id: 'q3', prompt: 'Which word starts with "ch"?', emoji: '♟️', options: ['chess', 'ship', 'fish'], correctIndex: 0},
        ],
      },
    },
  ],
};
