import {UnitLesson} from '../../types/curriculum';

export const lesson15: UnitLesson = {
  id: 'te-l15',
  subject: 'telugu',
  number: 'పాఠం 15',
  title: 'పాఠశాల పండుగ',
  subtitle: 'ఆనందంగా జరుపుకుందాం — ఠ, ఢ, ణ, థ, ధ',
  month: 'జనవరి',
  pages: 'పుటలు 38–43',
  focusBadge: 'ఠ, ఢ, ణ, థ, ధ',
  lang: 'te-IN',
  steps: [
    {
      id: 'color',
      label: 'రంగు వేద్దాం',
      emoji: '🐢',
      block: {
        type: 'color-trace',
        title: 'తాబేలు (కమఠం) కు రంగులు వేయండి',
        instruction: 'తాబేలుకు రంగు నింపి ఠ, ఢ, ణ, థ, ధ అక్షరాలను చదవండి.',
        image: '/images/telugu/l15_tortoise.jpg',
        dotWords: ['ఠ', 'ఢ', 'ణ', 'థ', 'ధ'],
      },
    },
    {
      id: 'sort',
      label: 'వేరు చేద్దాం',
      emoji: '🛞',
      block: {
        type: 'sort',
        title: 'రథం చక్రాలను వేరు చేయండి',
        instruction: 'అక్షరాన్ని బట్టి సరైన బుట్టలో వేయండి.',
        buckets: [
          {id: 'td', label: 'ఠ / ఢ / ణ', hint: 'కంఠం, ఢంకా, వీణ'},
          {id: 'thdh', label: 'థ / ధ', hint: 'రథం, ధనం'},
        ],
        items: [
          {id: '1', label: 'కంఠం', bucketId: 'td', emoji: '🧣'},
          {id: '2', label: 'రథం', bucketId: 'thdh', emoji: '🛞'},
          {id: '3', label: 'ఢంకా', bucketId: 'td', emoji: '🥁'},
          {id: '4', label: 'ధనం', bucketId: 'thdh', emoji: '💰'},
          {id: '5', label: 'వీణ', bucketId: 'td', emoji: '🪕'},
          {id: '6', label: 'కథ', bucketId: 'thdh', emoji: '📖'},
        ],
      },
    },
    {
      id: 'match',
      label: 'జతపరుద్దాం',
      emoji: '🧩',
      block: {
        type: 'match',
        title: 'చిత్రం - పదం జతపరచండి',
        instruction: 'సరైన పదాన్ని కలపండి.',
        pairs: [
          {id: 'p1', left: 'డబ్బు / సొమ్ము', right: 'ధనం', leftEmoji: '💰'},
          {id: 'p2', left: 'గొంతు', right: 'కంఠం', leftEmoji: '🗣️'},
          {id: 'p3', left: 'తాబేలు', right: 'కమఠం', leftEmoji: '🐢'},
          {id: 'p4', left: 'దేవుని బండి', right: 'రథం', leftEmoji: '🛞'},
        ],
      },
    },
    {
      id: 'maze',
      label: 'దారి చూపుదాం',
      emoji: '🧭',
      block: {
        type: 'maze',
        title: 'ధాత్రిని వీణ దగ్గరకు చేర్చండి',
        instruction: 'ఠ, ఢ, ణ, థ, ధ అక్షరాలపై మాత్రమే నొక్కండి.',
        startLabel: 'ధాత్రి',
        endLabel: 'వీణ',
        endEmoji: '🪕',
        targetRule: 'ఠ, ఢ, ణ, థ లేదా ధ ఎంచుకోండి',
        steps: [
          {row: [{label: 'ఠ', isValid: true}, {label: 'క', isValid: false}, {label: 'ప', isValid: false}]},
          {row: [{label: 'మ', isValid: false}, {label: 'ఢ', isValid: true}, {label: 'ర', isValid: false}]},
          {row: [{label: 'గ', isValid: false}, {label: 'ణ', isValid: true}, {label: 'ల', isValid: false}]},
          {row: [{label: 'త', isValid: false}, {label: 'వ', isValid: false}, {label: 'ధ', isValid: true}]},
        ],
      },
    },
    {
      id: 'builder',
      label: 'పదాలు నిర్మిద్దాం',
      emoji: '🛠️',
      block: {
        type: 'word-builder',
        title: 'పదాలు కట్టండి',
        instruction: 'అక్షరాలను కలిపి పదాలు చదవండి.',
        branches: [
          {prefix: 'ధ', suffixes: ['నం', 'ర'], results: ['ధనం', 'ధర']},
          {prefix: 'క', suffixes: ['ణం', 'మఠం'], results: ['కణం', 'కమఠం']},
        ],
      },
    },
    {
      id: 'quiz',
      label: 'చిన్న పరీక్ష',
      emoji: '❓',
      block: {
        type: 'quiz',
        title: 'ఠ, ఢ, ణ, థ, ధ క్విజ్',
        questions: [
          {id: 'q1', prompt: 'డబ్బును ఏమంటారు?', emoji: '💰', options: ['ధనం', 'రథం', 'కమఠం'], correctIndex: 0},
          {id: 'q2', prompt: 'వాయిద్యం పేరు ఏమిటి?', emoji: '🪕', options: ['వీణ', 'కంఠం', 'ధర'], correctIndex: 0},
          {id: 'q3', prompt: 'గంట ఎలా మోగుతుంది?', emoji: '🔔', options: ['గణగణ', 'పకపక', 'జలజల'], correctIndex: 0},
          {id: 'q4', prompt: 'అమ్మమ్మ చెప్పేది ఏమిటి?', emoji: '📖', options: ['ఢంకా', 'కథ', 'ధనం'], correctIndex: 1},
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
          {text: 'కమఠం'},
          {text: 'గణగణ'},
          {text: 'పతనం'},
        ],
      },
    },
  ],
};
