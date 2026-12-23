import {UnitLesson} from '../../types/curriculum';

export const u5_2_birds: UnitLesson = {
  id: 'en-u5-2',
  subject: 'english',
  number: 'Unit 5.2',
  title: 'Birds',
  subtitle: 'Bird actions, Latha & the thirsty bird, drawing steps & -u- CVC',
  month: 'Feb',
  pages: 'Pages 107–114',
  focusBadge: 'Birds · -u-',
  lang: 'en-IN',
  steps: [
    {
      id: 'actions',
      label: 'Bird Actions',
      emoji: '🦚',
      block: {
        type: 'match',
        title: 'Match Birds & Their Actions',
        instruction: 'Pair each bird with what it is doing.',
        pairs: [
          {id: 'b1', left: 'Peacock', right: 'Dancing', leftEmoji: '🦚'},
          {id: 'b2', left: 'Cuckoo', right: 'Singing', leftEmoji: '🐦'},
          {id: 'b3', left: 'Duck', right: 'Swimming', leftEmoji: '🦆'},
          {id: 'b4', left: 'Parrot', right: 'Talking', leftEmoji: '🦜'},
        ],
      },
    },
    {
      id: 'sort',
      label: 'Birds / Animals',
      emoji: '🦜',
      block: {
        type: 'sort',
        title: 'Sort Birds and Animals',
        instruction: 'Birds have wings and feathers; animals walk on four legs.',
        buckets: [
          {id: 'bird', label: 'Birds', hint: 'Feathers & wings'},
          {id: 'animal', label: 'Animals', hint: 'Four legs'},
        ],
        items: [
          {id: '1', label: 'Parrot', bucketId: 'bird', emoji: '🦜'},
          {id: '2', label: 'Cow', bucketId: 'animal', emoji: '🐄'},
          {id: '3', label: 'Crow', bucketId: 'bird', emoji: '🐦‍⬛'},
          {id: '4', label: 'Goat', bucketId: 'animal', emoji: '🐐'},
          {id: '5', label: 'Pigeon', bucketId: 'bird', emoji: '🕊️'},
          {id: '6', label: 'Dog', bucketId: 'animal', emoji: '🐶'},
        ],
      },
    },
    {
      id: 'draw',
      label: 'Draw a Bird',
      emoji: '🎨',
      block: {
        type: 'color-trace',
        title: '4-Step Easy Bird Drawing',
        instruction: 'Follow the 4 easy steps shown above to draw your own cute bird!',
        image: '/images/english/bird_steps.jpg',
        dotWords: ['Bird', 'Fly'],
      },
    },
    {
      id: 'reading',
      label: 'Latha’s Story',
      emoji: '📖',
      block: {
        type: 'reading',
        title: 'Latha and the Thirsty Bird',
        passage: {
          title: 'Latha and the Thirsty Bird',
          image: '/images/english/latha_bird.jpg',
          lines: [
            'One hot sunny day, Latha saw a little thirsty bird.',
            'The bird could not find water anywhere.',
            'Kind Latha quickly brought a bowl of cool water.',
            'The bird drank the water happily and flew away singing!',
          ],
          questions: [
            {id: 'lq1', prompt: 'Who was thirsty?', options: ['A little bird', 'A lion', 'A fish'], correctIndex: 0},
            {id: 'lq2', prompt: 'What did Latha give the bird?', options: ['Water', 'Stones', 'Paper'], correctIndex: 0},
            {id: 'lq3', prompt: 'How did the bird feel after drinking?', options: ['Happy', 'Sad', 'Angry'], correctIndex: 0},
          ],
        },
      },
    },
    {
      id: 'phonics',
      label: 'CVC -u-',
      emoji: '🛠️',
      block: {
        type: 'word-builder',
        title: 'Build Short "u" Words (-ut, -ug, -ub, -un)',
        instruction: 'Tap endings to blend short "u" words.',
        branches: [
          {prefix: 'b / c / h / n', suffixes: ['ut', 'ug', 'un'], results: ['but', 'hug', 'sun']},
          {prefix: 't / r / j / c', suffixes: ['ub', 'ug', 'un'], results: ['tub', 'jug', 'run']},
        ],
      },
    },
    {
      id: 'quiz',
      label: 'Quiz',
      emoji: '❓',
      block: {
        type: 'quiz',
        title: 'Birds & This/That/These/Those Quiz',
        questions: [
          {id: 'q1', prompt: 'Which is our national bird?', emoji: '🦚', options: ['Peacock', 'Crow', 'Hen'], correctIndex: 0},
          {id: 'q2', prompt: 'A bird far away: ______ is a parrot.', emoji: '👉', options: ['This', 'That'], correctIndex: 1},
          {id: 'q3', prompt: 'Many birds near you: ______ are sparrows.', emoji: '🐦🐦', options: ['These', 'Those'], correctIndex: 0},
        ],
      },
    },
  ],
};
