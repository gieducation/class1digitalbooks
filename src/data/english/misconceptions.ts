import {MisconceptionPoster} from '../../types/curriculum';

export const ENGLISH_MISCONCEPTIONS: MisconceptionPoster[] = [
  {
    id: 'en-misc-1',
    subject: 'english',
    subjectLabel: 'Blossoms – 1 (English)',
    question: 'Look at the action of the boy holding a book. What is he doing?',
    visualHint: '👦📖 Boy reading a book',
    options: [
      {label: 'A', text: 'READING', pct: 75.5, isCorrect: true},
      {label: 'B', text: 'WRITING', pct: 14.7},
      {label: 'C', text: 'RIDING', pct: 6},
    ],
    mistakeSummary: 'Some children confused similar-sounding action words: reading vs writing vs riding.',
    explanation: 'Looking at a book means READING. Holding a pencil to write is WRITING. Riding a cycle is RIDING.',
    correctionTips: [
      'Act out each verb in class: pretend to open a book (reading), hold a pencil (writing), pedal a bike (riding).',
      'Always connect the starting letter sound: /r/ with book = reading, /w/ with pencil = writing.',
    ],
  },
  {
    id: 'en-misc-2',
    subject: 'english',
    subjectLabel: 'Blossoms – 1 (English)',
    question: 'Which word rhymes with "jug"?',
    visualHint: '🏺 jug  →  ?',
    options: [
      {label: 'A', text: 'hug', pct: 55, isCorrect: true},
      {label: 'B', text: 'jog', pct: 25},
      {label: 'C', text: 'cub', pct: 14},
    ],
    mistakeSummary: 'Nearly 39% of students picked "jog" or "cub" because they share the first letter or middle vowel only.',
    explanation: 'Rhyming words must share the SAME ending sound (-ug). "jug" and "hug" both end with -ug!',
    correctionTips: [
      'Clap on the ending rhyme: j-UG, h-UG, m-UG, r-UG.',
      'Highlight the last two letters with a colour crayon so children spot matching endings instantly.',
    ],
  },
];
