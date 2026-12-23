import {UnitLesson} from '../../types/curriculum';

export const u5_numbers21_100: UnitLesson = {
  id: 'ma-u5',
  subject: 'maths',
  number: 'Unit 5',
  title: 'Numbers 21 to 100',
  subtitle: '21 నుండి 100 వరకు — Number Strip Jumps & Names',
  month: 'Dec',
  pages: 'Pages 147–161',
  focusBadge: '21–100 · + / −',
  lang: 'te-IN',
  steps: [
    {
      id: 'match',
      label: 'పదుల జత',
      emoji: '🔟',
      block: {
        type: 'match',
        title: 'పదులను తెలుగు & ఇంగ్లీష్ పేర్లతో జతపరచండి',
        instruction: 'సరైన సంఖ్యను దాని పేరుతో కలపండి.',
        pairs: [
          {id: 'm1', left: '30', right: 'Thirty (ముప్పై)'},
          {id: 'm2', left: '40', right: 'Forty (నలభై)'},
          {id: 'm3', left: '50', right: 'Fifty (యాభై)'},
          {id: 'm4', left: '60', right: 'Sixty (అరవై)'},
          {id: 'm5', left: '80', right: 'Eighty (ఎనభై)'},
          {id: 'm6', left: '100', right: 'Hundred (వంద)'},
        ],
      },
    },
    {
      id: 'strip',
      label: 'Number Strip (+ / −)',
      emoji: '🦘',
      block: {
        type: 'number-strip',
        title: 'నంబర్ స్ట్రిప్‌పై గంతులు వేద్దాం (1–20)',
        instruction: 'కూడిక (+) కు ముందుకు, తీసివేత (−) కు వెనక్కి గెంతండి.',
        max: 20,
        tasks: [
          {start: 6, delta: 4, prompt: '6 నుండి 4 ముందుకు వెళ్ళండి (6 + 4 = ?)'},
          {start: 11, delta: 5, prompt: '11 నుండి 5 ముందుకు వెళ్ళండి (11 + 5 = ?)'},
          {start: 14, delta: -4, prompt: '14 నుండి 4 వెనక్కి వెళ్ళండి (14 − 4 = ?)'},
          {start: 18, delta: -6, prompt: '18 నుండి 6 వెనక్కి వెళ్ళండి (18 − 6 = ?)'},
        ],
      },
    },
    {
      id: 'quiz',
      label: 'చిన్న పరీక్ష',
      emoji: '❓',
      block: {
        type: 'quiz',
        title: 'Addition, Subtraction & Number Names Quiz',
        questions: [
          {id: 'q1', prompt: 'రాము దగ్గర 12 మామిడి పండ్లు ఉన్నాయి. ఇంకా 5 ఇచ్చారు. మొత్తం ఎన్ని?', emoji: '🥭', options: ['16', '17', '18'], correctIndex: 1},
          {id: 'q2', prompt: '15 బెలూన్లలో 3 పగిలిపోయాయి. ఎన్ని మిగిలాయి?', emoji: '🎈', options: ['12', '13', '18'], correctIndex: 0},
          {id: 'q3', prompt: '45 ను ఇంగ్లీష్‌లో ఏమంటారు?', emoji: '🔢', options: ['Fifty-four', 'Forty-five', 'Forty-four'], correctIndex: 1},
          {id: 'q4', prompt: '99 తర్వాత వచ్చే సంఖ్య ఏది?', emoji: '💯', options: ['98', '100', '90'], correctIndex: 1},
        ],
      },
    },
  ],
};
