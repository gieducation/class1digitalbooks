import {UnitLesson} from '../../types/curriculum';

export const u4_numbers10_20: UnitLesson = {
  id: 'ma-u4',
  subject: 'maths',
  number: 'Unit 4',
  title: 'Numbers 10 to 20',
  subtitle: '10 నుండి 20 వరకు సంఖ్యలు — Ten-frame, Bonds & Tens/Ones',
  month: 'Nov',
  pages: 'Pages 136–146',
  focusBadge: '10–20 · పదులు/ఒకట్లు',
  lang: 'te-IN',
  steps: [
    {
      id: 'tenframe',
      label: 'Ten-Frame (10–20)',
      emoji: '🔢',
      block: {
        type: 'ten-frame',
        title: '10 నుండి 20 వరకు Ten-Frame చిత్రాలు',
        instruction: 'ప్రతి సంఖ్యను నొక్కి ఇంగ్లీష్ మరియు తెలుగు పేర్లను వినండి.',
        items: [
          {number: 10, word: 'Ten', wordTe: 'పది', emoji: '🔟'},
          {number: 11, word: 'Eleven', wordTe: 'పదకొండు', emoji: '🍎'},
          {number: 12, word: 'Twelve', wordTe: 'పన్నెండు', emoji: '🍌'},
          {number: 13, word: 'Thirteen', wordTe: 'పదమూడు', emoji: '🥭'},
          {number: 14, word: 'Fourteen', wordTe: 'పద్నాలుగు', emoji: '⭐'},
          {number: 15, word: 'Fifteen', wordTe: 'పదిహేను', emoji: '🎈'},
          {number: 16, word: 'Sixteen', wordTe: 'పదహారు', emoji: '🌸'},
          {number: 17, word: 'Seventeen', wordTe: 'పదిహేడు', emoji: '🐦'},
          {number: 18, word: 'Eighteen', wordTe: 'పద్దెనిమిది', emoji: '🐟'},
          {number: 19, word: 'Nineteen', wordTe: 'పందొమ్మిది', emoji: '🍬'},
          {number: 20, word: 'Twenty', wordTe: 'ఇరవై', emoji: '💎'},
        ],
      },
    },
    {
      id: 'bonds',
      label: 'Number Bonds (10)',
      emoji: '🧩',
      block: {
        type: 'number-bonds',
        title: '10 వచ్చేలా సంఖ్యలను నింపండి (Make 10)',
        instruction: 'మొత్తం 10 కావడానికి ఖాళీ బాక్స్‌లో సరైన సంఖ్య రాయండి.',
        rows: [
          {total: 10, a: 7},
          {total: 10, a: 4},
          {total: 10, b: 6},
          {total: 10, a: 5},
          {total: 10, a: 2},
          {total: 10, b: 1},
        ],
      },
    },
    {
      id: 'tens',
      label: 'పదులు & ఒకట్లు',
      emoji: '🥢',
      block: {
        type: 'match',
        title: 'పుల్లల కట్టలు — పదులు & ఒకట్లు జతపరచండి',
        instruction: '1 పది + ఒకట్ల సంఖ్యను సరైన అంకెతో కలపండి.',
        pairs: [
          {id: 't1', left: '1 పది + 2 ఒకట్లు', right: '12'},
          {id: 't2', left: '1 పది + 5 ఒకట్లు', right: '15'},
          {id: 't3', left: '1 పది + 8 ఒకట్లు', right: '18'},
          {id: 't4', left: '2 పదులు + 0 ఒకట్లు', right: '20'},
          {id: 't5', left: '1 పది + 4 ఒకట్లు', right: '14'},
        ],
      },
    },
    {
      id: 'quiz',
      label: 'చిన్న పరీక్ష',
      emoji: '❓',
      block: {
        type: 'quiz',
        title: 'Before / Between / After & Bigger/Smaller',
        questions: [
          {id: 'q1', prompt: '14 కు ముందు వచ్చే సంఖ్య ఏది? (Before 14)', emoji: '⬅️', options: ['13', '15', '12'], correctIndex: 0},
          {id: 'q2', prompt: '16 మరియు 18 మధ్య సంఖ్య? (Between)', emoji: '↔️', options: ['15', '17', '19'], correctIndex: 1},
          {id: 'q3', prompt: 'వీటిలో పెద్ద సంఖ్య ఏది? (12, 19)', emoji: '🐘', options: ['12', '19'], correctIndex: 1},
          {id: 'q4', prompt: 'వీటిలో చిన్న సంఖ్య ఏది? (11, 17)', emoji: '🐜', options: ['11', '17'], correctIndex: 0},
        ],
      },
    },
  ],
};
