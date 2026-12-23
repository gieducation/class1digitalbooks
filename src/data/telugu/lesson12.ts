import {UnitLesson} from '../../types/curriculum';

export const lesson12: UnitLesson = {
  id: 'te-l12',
  subject: 'telugu',
  number: 'పాఠం 12',
  title: 'ఎలుకమ్మ',
  subtitle: 'ఎ, ఏ, ఐ అక్షరాలతో ఆడుతూ నేర్చుకుందాం',
  month: 'డిసెంబర్',
  pages: 'పుటలు 20–25',
  focusBadge: 'ఎ, ఏ, ఐ',
  lang: 'te-IN',
  steps: [
    {
      id: 'color',
      label: 'రంగు వేద్దాం',
      emoji: '🐘',
      block: {
        type: 'color-trace',
        title: 'ఏనుగుకు రంగులు వేయండి',
        instruction: 'ఏనుగు చిత్రానికి రంగు నింపి, ఎ, ఏ, ఐ పదాలు చదవండి.',
        image: '/images/telugu/l12_elephant.jpg',
        dotWords: ['ఎ', 'ఏ', 'ఐ', 'ఏనుగు'],
      },
    },
    {
      id: 'sort',
      label: 'వేరు చేద్దాం',
      emoji: '🍦',
      block: {
        type: 'sort',
        title: 'ఎ, ఏ, ఐ పదాలను వేరు చేయండి',
        instruction: 'మొదటి అక్షరాన్ని బట్టి సరైన బుట్టలో వేయండి.',
        buckets: [
          {id: 'e', label: 'ఎ', hint: 'ఎలుక, ఎద్దు'},
          {id: 'ee', label: 'ఏ', hint: 'ఏనుగు, ఏతం'},
          {id: 'ai', label: 'ఐ', hint: 'ఐదు, ఐరావతం'},
        ],
        items: [
          {id: '1', label: 'ఎలుక', bucketId: 'e', emoji: '🐭'},
          {id: '2', label: 'ఏనుగు', bucketId: 'ee', emoji: '🐘'},
          {id: '3', label: 'ఐదు (5)', bucketId: 'ai', emoji: '5️⃣'},
          {id: '4', label: 'ఎద్దు', bucketId: 'e', emoji: '🐂'},
          {id: '5', label: 'ఏతం', bucketId: 'ee', emoji: '💧'},
          {id: '6', label: 'ఐరావతం', bucketId: 'ai', emoji: '🤍'},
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
        instruction: 'సరైన పదాన్ని జతపరచండి.',
        pairs: [
          {id: 'p1', left: 'వ్యవసాయ జంతువు', right: 'ఎద్దు', leftEmoji: '🐂'},
          {id: 'p2', left: 'బావి నీటి సాధనం', right: 'ఏతం', leftEmoji: '🪣'},
          {id: 'p3', left: 'తెల్ల ఏనుగు', right: 'ఐరావతం', leftEmoji: '🐘'},
          {id: 'p4', left: 'పెద్ద జంతువు', right: 'ఏనుగు', leftEmoji: '🐘'},
          {id: 'p5', left: 'సంఖ్య 5', right: 'ఐదు', leftEmoji: '5️⃣'},
          {id: 'p6', left: 'చిన్న ఎలుక', right: 'ఎలుక', leftEmoji: '🐭'},
        ],
      },
    },
    {
      id: 'pairs',
      label: 'పద జంటలు',
      emoji: '🔤',
      block: {
        type: 'pair-grids',
        title: 'ఒకే పదాలను గుర్తించండి',
        instruction: 'రెండు గళ్లలోని సమాన పదాలను జతచేయండి.',
        gridA: ['ఎడమ', 'ఎంత', 'ఎకరం', 'ఏతం'],
        gridB: ['ఏతం', 'ఎడమ', 'ఎకరం', 'ఎంత'],
      },
    },
    {
      id: 'maze',
      label: 'దారి చూపుదాం',
      emoji: '🧭',
      block: {
        type: 'maze',
        title: 'ఐశ్వర్యను ఐస్‌క్రీం దగ్గరకు చేర్చండి',
        instruction: 'ఎ, ఏ లేదా ఐ అక్షరాలపై నొక్కుతూ వెళ్ళండి.',
        startLabel: 'ఐశ్వర్య',
        endLabel: 'ఐస్‌క్రీం',
        endEmoji: '🍦',
        targetRule: 'ఎ, ఏ లేదా ఐ ఎంచుకోండి',
        steps: [
          {row: [{label: 'ఎ', isValid: true}, {label: 'ర', isValid: false}, {label: 'త', isValid: false}]},
          {row: [{label: 'మ', isValid: false}, {label: 'ఏ', isValid: true}, {label: 'ల', isValid: false}]},
          {row: [{label: 'వ', isValid: false}, {label: 'ఐ', isValid: true}, {label: 'ప', isValid: false}]},
          {row: [{label: 'ద', isValid: false}, {label: 'క', isValid: false}, {label: 'ఏ', isValid: true}]},
        ],
      },
    },
    {
      id: 'builder',
      label: 'పదాలు నిర్మిద్దాం',
      emoji: '🛠️',
      block: {
        type: 'word-builder',
        title: 'ఎ, ఏ తో కొత్త పదాలు',
        instruction: 'అక్షరాలను కలిపి పదాలు చేయండి.',
        branches: [
          {prefix: 'ఎ', suffixes: ['డమ', 'చట', 'కరం'], results: ['ఎడమ', 'ఎచట', 'ఎకరం']},
          {prefix: 'ఏ', suffixes: ['కం', 'తం', 'డవ'], results: ['ఏకం', 'ఏతం', 'ఏడవ']},
        ],
      },
    },
    {
      id: 'quiz',
      label: 'చిన్న పరీక్ష',
      emoji: '❓',
      block: {
        type: 'quiz',
        title: 'ఎ, ఏ, ఐ క్విజ్',
        questions: [
          {id: 'q1', prompt: '5 ను తెలుగులో ఏమంటారు?', emoji: '5️⃣', options: ['మూడు', 'నాలుగు', 'ఐదు'], correctIndex: 2},
          {id: 'q2', prompt: 'వారంలో 5వ రోజు ఏది?', emoji: '📅', options: ['గురువారం', 'సోమవారం', 'ఆదివారం'], correctIndex: 0},
          {id: 'q3', prompt: 'తొండం ఉన్న పెద్ద జంతువు ఏది?', emoji: '🐘', options: ['ఎలుక', 'ఏనుగు', 'ఎద్దు'], correctIndex: 1},
          {id: 'q4', prompt: '"ఎలుక" లో మొదటి అక్షరం ఏది?', emoji: '🐭', options: ['ఎ', 'ఏ', 'ఐ'], correctIndex: 0},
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
          {text: 'ఎడమ'},
          {text: 'ఏడవ'},
          {text: 'ఐదవ'},
        ],
      },
    },
  ],
};
