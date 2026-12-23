import {UnitLesson} from '../../types/curriculum';

export const lesson14: UnitLesson = {
  id: 'te-l14',
  subject: 'telugu',
  number: 'పాఠం 14',
  title: 'మేఘం - ఛత్రం',
  subtitle: 'వర్షపు చినుకులు — ఋ, ఖ, ఘ, ఛ, ఝ అక్షరాలు',
  month: 'జనవరి',
  pages: 'పుటలు 32–37',
  focusBadge: 'ఋ, ఖ, ఘ, ఛ, ఝ',
  lang: 'te-IN',
  steps: [
    {
      id: 'color',
      label: 'రంగు వేద్దాం',
      emoji: '☂️',
      block: {
        type: 'color-trace',
        title: 'గొడుగు (ఛత్రం) కు రంగులు వేయండి',
        instruction: 'చిత్రానికి అందంగా రంగు వేసి, ఋ, ఖ, ఘ, ఛ, ఝ అక్షరాలను పలకండి.',
        image: '/images/telugu/l14_umbrella.jpg',
        dotWords: ['ఋ', 'ఖ', 'ఘ', 'ఛ', 'ఝ'],
      },
    },
    {
      id: 'sort',
      label: 'చినుకులు వేరు చేద్దాం',
      emoji: '🌧️',
      block: {
        type: 'sort',
        title: 'ఖ, ఘ, ఛ, ఝ, ఋ చినుకులను వేరు చేయండి',
        instruction: 'సరైన బుట్టలో అక్షరాలను వేయండి.',
        buckets: [
          {id: 'ru', label: 'ఋ / ఖ', hint: 'ఋషి, ఖగం'},
          {id: 'gh', label: 'ఘ / ఛ / ఝ', hint: 'ఘటం, ఛత్రం, ఝషం'},
        ],
        items: [
          {id: '1', label: 'ఋషి', bucketId: 'ru', emoji: '🧘'},
          {id: '2', label: 'ఘటం', bucketId: 'gh', emoji: '🏺'},
          {id: '3', label: 'ఖగం', bucketId: 'ru', emoji: '🐦'},
          {id: '4', label: 'ఛత్రం', bucketId: 'gh', emoji: '☂️'},
          {id: '5', label: 'ఖరం', bucketId: 'ru', emoji: '🫏'},
          {id: '6', label: 'ఝషం', bucketId: 'gh', emoji: '🐟'},
        ],
      },
    },
    {
      id: 'match',
      label: 'జతపరుద్దాం',
      emoji: '🧩',
      block: {
        type: 'match',
        title: 'చిత్రం - పదం జతచేయండి',
        instruction: 'అర్థాన్ని సరైన తెలుగు పదంతో కలపండి.',
        pairs: [
          {id: 'p1', left: 'గోరు', right: 'నఖం', leftEmoji: '💅'},
          {id: 'p2', left: 'గాడిద', right: 'ఖరం', leftEmoji: '🫏'},
          {id: 'p3', left: 'పక్షి', right: 'ఖగం', leftEmoji: '🐦'},
          {id: 'p4', left: 'కుండ', right: 'ఘటం', leftEmoji: '🏺'},
        ],
      },
    },
    {
      id: 'pairs',
      label: 'పద జంటలు',
      emoji: '🔤',
      block: {
        type: 'pair-grids',
        title: 'ఒకే పదాలను జతచేయండి',
        instruction: 'రెండు గళ్లలో ఒకే పదాన్ని ఎంచుకోండి.',
        gridA: ['ఖగం', 'ఘనం', 'ఘటం', 'ఖరం'],
        gridB: ['ఘటం', 'ఖరం', 'ఖగం', 'ఘనం'],
      },
    },
    {
      id: 'maze',
      label: 'దారి చూపుదాం',
      emoji: '🧭',
      block: {
        type: 'maze',
        title: 'అమృతను ఖర్జూరం దగ్గరకు చేర్చండి',
        instruction: 'ఋ, ఖ, ఘ, ఛ లేదా ఝ అక్షరాలపై నొక్కుతూ వెళ్ళండి.',
        startLabel: 'అమృత',
        endLabel: 'ఖర్జూరం',
        endEmoji: '🌴',
        targetRule: 'ఋ, ఖ, ఘ, ఛ, ఝ ఎంచుకోండి',
        steps: [
          {row: [{label: 'ఋ', isValid: true}, {label: 'క', isValid: false}, {label: 'గ', isValid: false}]},
          {row: [{label: 'మ', isValid: false}, {label: 'ఖ', isValid: true}, {label: 'ప', isValid: false}]},
          {row: [{label: 'ర', isValid: false}, {label: 'ఘ', isValid: true}, {label: 'ల', isValid: false}]},
          {row: [{label: 'త', isValid: false}, {label: 'చ', isValid: false}, {label: 'ఝ', isValid: true}]},
        ],
      },
    },
    {
      id: 'builder',
      label: 'పదాలు నిర్మిద్దాం',
      emoji: '🛠️',
      block: {
        type: 'word-builder',
        title: 'పదాలు కట్టండి & సరిచేయండి',
        instruction: 'భాగాలను కలిపి పదాలు చదవండి, అక్షరాలను సరిగా అమర్చండి.',
        branches: [
          {prefix: 'ఖ', suffixes: ['రం', 'గం'], results: ['ఖరం', 'ఖగం']},
          {prefix: 'ఘ', suffixes: ['టం', 'నం', 'నత'], results: ['ఘటం', 'ఘనం', 'ఘనత']},
          {prefix: 'న', suffixes: ['ఖం', 'రం'], results: ['నఖం', 'నరం']},
        ],
        unscramble: [
          {scrambled: 'గం ఖ', answer: 'ఖగం'},
          {scrambled: 'నం ఘ', answer: 'ఘనం'},
          {scrambled: 'టం ఘ', answer: 'ఘటం'},
          {scrambled: 'రం ఝ', answer: 'ఝరం'},
        ],
      },
    },
    {
      id: 'quiz',
      label: 'చిన్న పరీక్ష',
      emoji: '❓',
      block: {
        type: 'quiz',
        title: 'ఋ, ఖ, ఘ, ఛ, ఝ క్విజ్',
        questions: [
          {id: 'q1', prompt: '"నఖం" అంటే ఏమిటి?', emoji: '💅', options: ['గోరు', 'చేయి', 'తల'], correctIndex: 0},
          {id: 'q2', prompt: 'కుండను ఏమంటారు?', emoji: '🏺', options: ['ఖరం', 'ఘటం', 'నఖం'], correctIndex: 1},
          {id: 'q3', prompt: 'చేపను ఏమంటారు?', emoji: '🐟', options: ['ఝషం', 'ఖగం', 'ఛత్రం'], correctIndex: 0},
          {id: 'q4', prompt: 'గొడుగుకు మరో పేరు ఏమిటి?', emoji: '☂️', options: ['ఘనం', 'ఛత్రం', 'ఋషి'], correctIndex: 1},
        ],
      },
    },
    {
      id: 'trace',
      label: 'దిద్దాం రాద్దాం',
      emoji: '✍️',
      block: {
        type: 'trace',
        title: 'పదాలను దిద్దండి',
        instruction: 'చుక్కలపై అందంగా రాయండి.',
        words: [
          {text: 'నఖం'},
          {text: 'ఘనం'},
          {text: 'ఘనత'},
        ],
      },
    },
  ],
};
