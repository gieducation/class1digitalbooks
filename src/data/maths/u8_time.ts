import {UnitLesson} from '../../types/curriculum';

export const u8_time: UnitLesson = {
  id: 'ma-u8',
  subject: 'maths',
  number: 'Unit 8',
  title: 'Time (కాలం)',
  subtitle: 'పగలు/రాత్రి, ఉదయం నుండి రాత్రి వరకు & వారపు రోజులు',
  month: 'Feb',
  pages: 'Pages 177–184',
  focusBadge: 'కాలం · రోజులు',
  lang: 'te-IN',
  steps: [
    {
      id: 'sort',
      label: 'పగలు / రాత్రి',
      emoji: '🌗',
      block: {
        type: 'sort',
        title: 'పగలు vs రాత్రి పనులు వేరు చేయండి',
        instruction: 'ఏ పని పగలు చేస్తాం, ఏది రాత్రి చేస్తాం?',
        buckets: [
          {id: 'day', label: 'పగలు (Day)', hint: 'సూర్యుడు ఉన్నప్పుడు'},
          {id: 'night', label: 'రాత్రి (Night)', hint: 'చంద్రుడు, నక్షత్రాలు'},
        ],
        items: [
          {id: '1', label: 'పాఠశాలకు వెళ్లడం', bucketId: 'day', emoji: '🏫'},
          {id: '2', label: 'నిద్రపోవడం', bucketId: 'night', emoji: '😴'},
          {id: '3', label: 'సూర్యుడు ఉదయించడం', bucketId: 'day', emoji: '☀️'},
          {id: '4', label: 'నక్షత్రాలు చూడడం', bucketId: 'night', emoji: '⭐'},
          {id: '5', label: 'ఆడుకోవడం', bucketId: 'day', emoji: '⚽'},
          {id: '6', label: 'చంద్రుడు కనిపించడం', bucketId: 'night', emoji: '🌙'},
        ],
      },
    },
    {
      id: 'days',
      label: 'వారపు రోజులు',
      emoji: '📅',
      block: {
        type: 'match',
        title: 'తెలుగు & ఇంగ్లీష్ వారపు రోజులు జతపరచండి',
        instruction: 'ప్రతి రోజును దాని తెలుగు పేరుతో కలపండి.',
        pairs: [
          {id: 'w1', left: 'Sunday', right: 'ఆదివారం'},
          {id: 'w2', left: 'Monday', right: 'సోమవారం'},
          {id: 'w3', left: 'Tuesday', right: 'మంగళవారం'},
          {id: 'w4', left: 'Wednesday', right: 'బుధవారం'},
          {id: 'w5', left: 'Thursday', right: 'గురువారం'},
          {id: 'w6', left: 'Friday', right: 'శుక్రవారం'},
          {id: 'w7', left: 'Saturday', right: 'శనివారం'},
        ],
      },
    },
    {
      id: 'quiz',
      label: 'సమయం క్విజ్',
      emoji: '❓',
      block: {
        type: 'quiz',
        title: 'ఎక్కువ/తక్కువ సమయం & నిన్న/నేడు/రేపు',
        questions: [
          {id: 'q1', prompt: 'ఏ పనికి ఎక్కువ సమయం పడుతుంది?', emoji: '⏱️', options: ['పళ్ళు తోముకోవడం', 'నిద్రపోవడం (రాత్రి)'], correctIndex: 1},
          {id: 'q2', prompt: 'ఏ పనికి తక్కువ సమయం పడుతుంది?', emoji: '⚡', options: ['చేతులు కడుక్కోవడం', 'సెలవుల్లో ఊరు వెళ్లడం'], correctIndex: 0},
          {id: 'q3', prompt: 'నేడు బుధవారం అయితే, నిన్న ఏ వారం?', emoji: '⬅️', options: ['మంగళవారం', 'గురువారం', 'ఆదివారం'], correctIndex: 0},
          {id: 'q4', prompt: 'నేడు శనివారం అయితే, రేపు ఏ వారం?', emoji: '➡️', options: ['శుక్రవారం', 'ఆదివారం', 'సోమవారం'], correctIndex: 1},
        ],
      },
    },
  ],
};
