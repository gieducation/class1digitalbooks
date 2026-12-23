import {UnitLesson} from '../../types/curriculum';

export const lesson11: UnitLesson = {
  id: 'te-l11',
  subject: 'telugu',
  number: 'పాఠం 11',
  title: 'ఇల్లు - ఈగ',
  subtitle: 'ఈల ఊదాం — ఇ, ఈ అక్షరాలను నేర్చుకుందాం',
  month: 'డిసెంబర్',
  pages: 'పుటలు 14–19',
  focusBadge: 'ఇ, ఈ',
  lang: 'te-IN',
  steps: [
    {
      id: 'color',
      label: 'రంగు వేద్దాం',
      emoji: '🪶',
      block: {
        type: 'color-trace',
        title: 'ఈకకు రంగులు వేద్దాం',
        instruction: 'ఈక చిత్రానికి రంగులు నింపండి, "ఇ - ఈ" అని స్పష్టంగా పలకండి.',
        image: '/images/telugu/l11_feather.jpg',
        dotWords: ['ఇ', 'ఈ', 'ఇల్లు', 'ఈగ'],
      },
    },
    {
      id: 'sort',
      label: 'ఈలలు వేరు చేద్దాం',
      emoji: '🎶',
      block: {
        type: 'sort',
        title: 'ఇ, ఈ అక్షరాలను వేరు చేయండి',
        instruction: 'ప్రతి అక్షరాన్ని సరైన బుట్టలో ఉంచండి.',
        buckets: [
          {id: 'i', label: 'ఇ (పొట్టి శబ్దం)', hint: 'ఇల్లు, ఇసుక'},
          {id: 'ii', label: 'ఈ (పొడుగు శబ్దం)', hint: 'ఈగ, ఈల, ఈక'},
        ],
        items: [
          {id: '1', label: 'ఇల్లు', bucketId: 'i', emoji: '🏠'},
          {id: '2', label: 'ఈగ', bucketId: 'ii', emoji: '🪰'},
          {id: '3', label: 'ఇసుక', bucketId: 'i', emoji: '🏖️'},
          {id: '4', label: 'ఈల', bucketId: 'ii', emoji: '😗'},
          {id: '5', label: 'ఇవతల', bucketId: 'i', emoji: '👉'},
          {id: '6', label: 'ఈక', bucketId: 'ii', emoji: '🪶'},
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
        instruction: 'సరైన పదాన్ని ఎంచుకుని జతపరచండి.',
        pairs: [
          {id: 'p1', left: 'నోటితో ఊదేది', right: 'ఈల', leftEmoji: '🎵'},
          {id: 'p2', left: 'నీటిలో ఈదడం', right: 'ఈత', leftEmoji: '🏊'},
          {id: 'p3', left: 'తిరిగే పురుగు', right: 'ఈగ', leftEmoji: '🪰'},
          {id: 'p4', left: 'పక్షి రెక్క ఈక', right: 'ఈక', leftEmoji: '🪶'},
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
        instruction: 'రెండు గళ్లలో ఒకే పదాన్ని గుర్తించండి.',
        gridA: ['ఈదర', 'ఇచట', 'ఈదడం', 'ఇవతల'],
        gridB: ['ఇవతల', 'ఈదర', 'ఇచట', 'ఈదడం'],
      },
    },
    {
      id: 'maze',
      label: 'దారి చూపుదాం',
      emoji: '🧭',
      block: {
        type: 'maze',
        title: 'ఇషాన్‌ను ఈల దగ్గరకు చేర్చండి',
        instruction: '"ఇ" లేదా "ఈ" ఉన్న గడులపై మాత్రమే నొక్కుతూ వెళ్ళండి.',
        startLabel: 'ఇషాన్',
        endLabel: 'ఈల',
        endEmoji: '🎶',
        targetRule: 'ఇ లేదా ఈ అక్షరాన్ని ఎంచుకోండి',
        steps: [
          {row: [{label: 'ఇ', isValid: true}, {label: 'క', isValid: false}, {label: 'చ', isValid: false}]},
          {row: [{label: 'ర', isValid: false}, {label: 'ఈ', isValid: true}, {label: 'మ', isValid: false}]},
          {row: [{label: 'ల', isValid: false}, {label: 'ఇ', isValid: true}, {label: 'త', isValid: false}]},
          {row: [{label: 'ప', isValid: false}, {label: 'వ', isValid: false}, {label: 'ఈ', isValid: true}]},
        ],
      },
    },
    {
      id: 'builder',
      label: 'పదాలు నిర్మిద్దాం',
      emoji: '🛠️',
      block: {
        type: 'word-builder',
        title: 'ఇ, ఈ తో పదాలు చేద్దాం',
        instruction: 'ప్రతి భాగాన్ని కలిపి కొత్త పదం చదవండి.',
        branches: [
          {prefix: 'ఇ', suffixes: ['చట', 'వతల', 'రగడం'], results: ['ఇచట', 'ఇవతల', 'ఇరగడం']},
          {prefix: 'ఈ', suffixes: ['దర', 'దడం', 'గతల'], results: ['ఈదర', 'ఈదడం', 'ఈగతల']},
        ],
      },
    },
    {
      id: 'quiz',
      label: 'చిన్న పరీక్ష',
      emoji: '❓',
      block: {
        type: 'quiz',
        title: 'ఇ, ఈ క్విజ్',
        questions: [
          {id: 'q1', prompt: 'నీటిలో చేతులు, కాళ్లతో చేసేది ఏమిటి?', emoji: '🏊', options: ['ఈత', 'ఇసుక', 'ఈగ'], correctIndex: 0},
          {id: 'q2', prompt: 'మనం నివసించే స్థలం ఏది?', emoji: '🏠', options: ['ఈల', 'ఇల్లు', 'ఈక'], correctIndex: 1},
          {id: 'q3', prompt: '"ఈల" లో మొదటి అక్షరం ఏది?', emoji: '🎵', options: ['ఇ', 'ఈ', 'ఉ'], correctIndex: 1},
          {id: 'q4', prompt: 'ఏటి ఒడ్డున ఉండే మట్టిని ఏమంటారు?', emoji: '🏖️', options: ['ఈగ', 'ఇసుక', 'ఈదర'], correctIndex: 1},
        ],
      },
    },
    {
      id: 'trace',
      label: 'దిద్దాం రాద్దాం',
      emoji: '✍️',
      block: {
        type: 'trace',
        title: 'వాక్యం దిద్దండి',
        instruction: 'ఇ, ఈ పదాలను అందంగా రాయండి.',
        words: [
          {text: 'ఈత'},
          {text: 'ఇల్లు'},
          {text: 'ఈ ఈల కమల ఈల'},
        ],
      },
    },
  ],
};
