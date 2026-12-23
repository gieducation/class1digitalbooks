import {UnitLesson} from '../../types/curriculum';

export const u5_1_animals: UnitLesson = {
  id: 'en-u5-1',
  subject: 'english',
  number: 'Unit 5.1',
  title: 'Animals Around Us',
  subtitle: 'Domestic, wild & aquatic animals, sounds & in/on',
  month: 'Jan',
  pages: 'Pages 101–106',
  focusBadge: 'Animals · Sounds',
  lang: 'en-IN',
  steps: [
    {
      id: 'sort',
      label: 'Animal Homes',
      emoji: '🦁',
      block: {
        type: 'sort',
        title: 'Domestic, Wild & Water Animals',
        instruction: 'Sort each animal into where it lives.',
        buckets: [
          {id: 'dom', label: 'Domestic', hint: 'At home / farm'},
          {id: 'wild', label: 'Wild', hint: 'In the forest'},
          {id: 'water', label: 'Water', hint: 'In rivers / sea'},
        ],
        items: [
          {id: '1', label: 'Cow', bucketId: 'dom', emoji: '🐄'},
          {id: '2', label: 'Lion', bucketId: 'wild', emoji: '🦁'},
          {id: '3', label: 'Fish', bucketId: 'water', emoji: '🐟'},
          {id: '4', label: 'Dog', bucketId: 'dom', emoji: '🐶'},
          {id: '5', label: 'Tiger', bucketId: 'wild', emoji: '🐯'},
          {id: '6', label: 'Frog', bucketId: 'water', emoji: '🐸'},
        ],
      },
    },
    {
      id: 'sounds',
      label: 'Animal Sounds',
      emoji: '🔊',
      block: {
        type: 'match',
        title: 'Match Animals to Their Sounds',
        instruction: 'Pair each animal with the sound it makes.',
        pairs: [
          {id: 's1', left: 'Dog', right: 'bow wow', leftEmoji: '🐶'},
          {id: 's2', left: 'Duck', right: 'quack quack', leftEmoji: '🦆'},
          {id: 's3', left: 'Hen', right: 'cluck cluck', leftEmoji: '🐔'},
          {id: 's4', left: 'Pig', right: 'oink oink', leftEmoji: '🐷'},
          {id: 's5', left: 'Cat', right: 'meow meow', leftEmoji: '🐱'},
        ],
      },
    },
    {
      id: 'abilities',
      label: 'What Can They Do?',
      emoji: '🦘',
      block: {
        type: 'match',
        title: 'Match Animals & Actions',
        instruction: 'Match each animal to what it can do.',
        pairs: [
          {id: 'a1', left: 'Fish', right: 'swim', leftEmoji: '🐟'},
          {id: 'a2', left: 'Monkey', right: 'climb', leftEmoji: '🐒'},
          {id: 'a3', left: 'Rabbit', right: 'hop', leftEmoji: '🐰'},
          {id: 'a4', left: 'Horse', right: 'run', leftEmoji: '🐴'},
        ],
      },
    },
    {
      id: 'quiz',
      label: 'In / On Quiz',
      emoji: '❓',
      block: {
        type: 'quiz',
        title: 'Animals & Prepositions (in / on)',
        questions: [
          {id: 'q1', prompt: 'The cat is sitting ______ the mat.', emoji: '🐱', options: ['on', 'in'], correctIndex: 0},
          {id: 'q2', prompt: 'The fish is swimming ______ the water.', emoji: '🐟', options: ['on', 'in'], correctIndex: 1},
          {id: 'q3', prompt: 'Who says "meow meow"?', emoji: '🔊', options: ['Dog', 'Cat', 'Duck'], correctIndex: 1},
          {id: 'q4', prompt: 'Which animal lives in the forest?', emoji: '🌳', options: ['Lion', 'Cow', 'Cat'], correctIndex: 0},
        ],
      },
    },
  ],
};
