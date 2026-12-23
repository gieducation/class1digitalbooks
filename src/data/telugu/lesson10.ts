import {UnitLesson} from '../../types/curriculum';

export const lesson10: UnitLesson = {
  id: 'te-l10',
  subject: 'telugu',
  number: 'పాఠం 10',
  title: 'జడ - దండ',
  subtitle: 'పూల దండ కట్టాం — జ, ద అక్షరాలు నేర్చుకుందాం',
  month: 'నవంబర్',
  pages: 'పుటలు 8–13',
  focusBadge: 'జ, ద',
  lang: 'te-IN',
  steps: [
    {
      id: 'color',
      label: 'రంగు వేద్దాం',
      emoji: '🌹',
      block: {
        type: 'color-trace',
        title: 'గులాబీ పువ్వుకు రంగులు వేయండి',
        instruction: 'చిత్రాన్ని చూసి అందంగా రంగు నింపి, జడ - దండ అని పలకండి.',
        image: '/images/telugu/l10_rose.jpg',
        dotWords: ['జ', 'ద', 'జడ', 'దండ'],
      },
    },
    {
      id: 'sort',
      label: 'దండ వేరు చేద్దాం',
      emoji: '🌸',
      block: {
        type: 'sort',
        title: 'జ, ద పూలను వేరు చేయండి',
        instruction: 'ప్రతి పువ్వు అక్షరాన్ని సరైన బుట్టలో వేయండి.',
        buckets: [
          {id: 'ja', label: 'జ పూలు', hint: 'జ అక్షరం'},
          {id: 'da', label: 'ద పూలు', hint: 'ద అక్షరం'},
        ],
        items: [
          {id: '1', label: 'జ', bucketId: 'ja', emoji: '🌼'},
          {id: '2', label: 'ద', bucketId: 'da', emoji: '🌸'},
          {id: '3', label: 'జ', bucketId: 'ja', emoji: '🌺'},
          {id: '4', label: 'ద', bucketId: 'da', emoji: '🌹'},
          {id: '5', label: 'జ', bucketId: 'ja', emoji: '🌻'},
          {id: '6', label: 'ద', bucketId: 'da', emoji: '🌷'},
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
        instruction: 'అర్థాన్ని సరైన పదంతో కలపండి.',
        pairs: [
          {id: 'p1', left: 'ప్రజలు / మంది', right: 'జనం', leftEmoji: '👨‍👩‍👧‍👦'},
          {id: 'p2', left: 'జంట / జోడీ', right: 'జత', leftEmoji: '👟'},
          {id: 'p3', left: 'పక్షి ఇల్లు', right: 'పంజరం', leftEmoji: '🐦'},
          {id: 'p4', left: 'నోటిలోని పన్ను', right: 'దంతం', leftEmoji: '🦷'},
          {id: 'p5', left: 'నమస్కారం', right: 'దండం', leftEmoji: '🙏'},
          {id: 'p6', left: 'ఆయుధం (గద)', right: 'గద', leftEmoji: '🏏'},
        ],
      },
    },
    {
      id: 'pairs',
      label: 'పద జంటలు',
      emoji: '🔤',
      block: {
        type: 'pair-grids',
        title: 'జత పదాలను కనుక్కోండి',
        instruction: 'రెండు గళ్లలో ఒకేలా ఉన్న పదాలను జతచేయండి.',
        gridA: ['జత', 'గద', 'దయ', 'జలం'],
        gridB: ['దయ', 'జలం', 'జత', 'గద'],
      },
    },
    {
      id: 'maze',
      label: 'దారి చూపుదాం',
      emoji: '🧭',
      block: {
        type: 'maze',
        title: 'జలజను పూల దండ దగ్గరకు చేర్చండి',
        instruction: 'కేవలం "జ" లేదా "ద" అక్షరాలపై నొక్కుతూ వెళ్ళండి.',
        startLabel: 'జలజ',
        endLabel: 'దండ',
        endEmoji: '💐',
        targetRule: 'జ లేదా ద అక్షరాన్ని ఎంచుకోండి',
        steps: [
          {row: [{label: 'జ', isValid: true}, {label: 'వ', isValid: false}, {label: 'ల', isValid: false}]},
          {row: [{label: 'ప', isValid: false}, {label: 'ద', isValid: true}, {label: 'ర', isValid: false}]},
          {row: [{label: 'క', isValid: false}, {label: 'జ', isValid: true}, {label: 'మ', isValid: false}]},
          {row: [{label: 'ట', isValid: false}, {label: 'న', isValid: false}, {label: 'ద', isValid: true}]},
        ],
      },
    },
    {
      id: 'builder',
      label: 'పదాలు నిర్మిద్దాం',
      emoji: '🛠️',
      block: {
        type: 'word-builder',
        title: 'జ, ద తో పదాలు కట్టండి',
        instruction: 'అక్షరాలను కలిపి పదాలు ఏర్పరచండి.',
        branches: [
          {prefix: 'జ', suffixes: ['లగ', 'రజర', 'లజల'], results: ['జలగ', 'జరజర', 'జలజల']},
          {prefix: 'ద', suffixes: ['య', 'వనం', 'డదడ'], results: ['దయ', 'దవనం', 'దడదడ']},
        ],
      },
    },
    {
      id: 'quiz',
      label: 'చిన్న పరీక్ష',
      emoji: '❓',
      block: {
        type: 'quiz',
        title: 'జ, ద క్విజ్',
        questions: [
          {id: 'q1', prompt: 'పంటిని ఏమంటారు?', emoji: '🦷', options: ['దంతం', 'గద', 'జత'], correctIndex: 0},
          {id: 'q2', prompt: 'చిలుక ఉండే ఇల్లు ఏది?', emoji: '🐦', options: ['దవనం', 'పంజరం', 'జలగ'], correctIndex: 1},
          {id: 'q3', prompt: 'చలిగా ఉన్నప్పుడు ఎలా వణుకుతారు?', emoji: '🥶', options: ['గజగజ', 'పకపక', 'ధగధగ'], correctIndex: 0},
          {id: 'q4', prompt: 'పూలతో కట్టేది ఏమిటి?', emoji: '💐', options: ['జత', 'దండ', 'గద'], correctIndex: 1},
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
          {text: 'జలగ'},
          {text: 'దవనం'},
          {text: 'జలజల'},
        ],
      },
    },
  ],
};
