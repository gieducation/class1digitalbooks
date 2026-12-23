import {UnitLesson} from '../../types/curriculum';

export const u7_measure: UnitLesson = {
  id: 'ma-u7',
  subject: 'maths',
  number: 'Unit 7',
  title: 'Let us Measure (మనం కొలుద్దాం)',
  subtitle: 'పొడవు (మూర, జాన), బరువు (బరువు/తేలిక), పరిమాణం (ఎక్కువ/తక్కువ)',
  month: 'Jan',
  pages: 'Pages 171–176',
  focusBadge: 'కొలతలు · బరువు',
  lang: 'te-IN',
  steps: [
    {
      id: 'length',
      label: 'పొడవు కొలతలు',
      emoji: '📏',
      block: {
        type: 'match',
        title: 'సాంప్రదాయ కొలతలను జతపరచండి',
        instruction: 'ఇంగ్లీష్ మరియు తెలుగు కొలతల పేర్లను కలపండి.',
        pairs: [
          {id: 'l1', left: 'Cubit', right: 'మూర', leftEmoji: '💪'},
          {id: 'l2', left: 'Finger span', right: 'బెత్త', leftEmoji: '✋'},
          {id: 'l3', left: 'Hand span', right: 'జాన', leftEmoji: '🖐️'},
          {id: 'l4', left: 'Foot span', right: 'అడుగు', leftEmoji: '🦶'},
        ],
      },
    },
    {
      id: 'weight',
      label: 'బరువు / తేలిక',
      emoji: '⚖️',
      block: {
        type: 'sort',
        title: 'బరువైనవి vs తేలికైనవి (Heavy vs Light)',
        instruction: 'ప్రతి వస్తువును సరైన బుట్టలో వేయండి.',
        buckets: [
          {id: 'heavy', label: 'బరువు (Heavy)', hint: 'ఎత్తడం కష్టం'},
          {id: 'light', label: 'తేలిక (Light)', hint: 'సులభంగా ఎత్తవచ్చు'},
        ],
        items: [
          {id: '1', label: 'పుచ్చకాయ', bucketId: 'heavy', emoji: '🍉'},
          {id: '2', label: 'ఈక', bucketId: 'light', emoji: '🪶'},
          {id: '3', label: 'ఏనుగు', bucketId: 'heavy', emoji: '🐘'},
          {id: '4', label: 'ఆకు', bucketId: 'light', emoji: '🍃'},
          {id: '5', label: 'ఇటుక', bucketId: 'heavy', emoji: '🧱'},
          {id: '6', label: 'బెలూన్', bucketId: 'light', emoji: '🎈'},
        ],
      },
    },
    {
      id: 'quiz',
      label: 'చిన్న పరీక్ష',
      emoji: '❓',
      block: {
        type: 'quiz',
        title: 'పొడవు, బరువు & పరిమాణం క్విజ్',
        questions: [
          {id: 'q1', prompt: 'బకెట్ vs గ్లాసు — దేనిలో నీళ్లు ఎక్కువ పడతాయి?', emoji: '🪣', options: ['బకెట్ (Bucket)', 'గ్లాసు (Glass)'], correctIndex: 0},
          {id: 'q2', prompt: 'బంతి vs ఆపిల్ — ఏది ఎక్కువ బరువుగా ఉంటుంది?', emoji: '⚖️', options: ['పుచ్చకాయ', 'కాగితం'], correctIndex: 0},
          {id: 'q3', prompt: 'చెంచా vs కప్పు — దేనిలో తక్కువ పాలు పడతాయి?', emoji: '🥄', options: ['చెంచా (Spoon)', 'కప్పు (Cup)'], correctIndex: 0},
          {id: 'q4', prompt: 'నల్లబల్ల పొడవు కొలవడానికి దేనిని వాడతాం?', emoji: '🖐️', options: ['జాన (Hand span)', 'బకెట్'], correctIndex: 0},
        ],
      },
    },
  ],
};
