import {UnitLesson} from '../../types/curriculum';

export const lesson13: UnitLesson = {
  id: 'te-l13',
  subject: 'telugu',
  number: 'పాఠం 13',
  title: 'అమ్మఒడి',
  subtitle: 'అమ్మ ప్రేమ — ఒ, ఓ, ఔ అక్షరాలు నేర్చుకుందాం',
  month: 'డిసెంబర్',
  pages: 'పుటలు 26–31',
  focusBadge: 'ఒ, ఓ, ఔ',
  lang: 'te-IN',
  steps: [
    {
      id: 'color',
      label: 'రంగు వేద్దాం',
      emoji: '🤱',
      block: {
        type: 'color-trace',
        title: 'అమ్మఒడి చిత్రానికి రంగులు వేయండి',
        instruction: 'ప్రేమగా చూసుకునే అమ్మను గుర్తుచేసుకుంటూ "ఒ, ఓ, ఔ" పలకండి.',
        image: '/images/telugu/l13_mother.jpg',
        dotWords: ['ఒ', 'ఓ', 'ఔ'],
      },
    },
    {
      id: 'sort',
      label: 'వేరు చేద్దాం',
      emoji: '✨',
      block: {
        type: 'sort',
        title: 'ఒ, ఓ, ఔ పదాలను వేరు చేయండి',
        instruction: 'మొదటి అక్షరాన్ని బట్టి సరైన బుట్టలో వేయండి.',
        buckets: [
          {id: 'o', label: 'ఒ', hint: 'ఒకటి, ఒర'},
          {id: 'oo', label: 'ఓ', hint: 'ఓడ, ఓటు'},
          {id: 'au', label: 'ఔ', hint: 'ఔటు, ఔషధం'},
        ],
        items: [
          {id: '1', label: 'ఒకటి', bucketId: 'o', emoji: '1️⃣'},
          {id: '2', label: 'ఓడ', bucketId: 'oo', emoji: '🚢'},
          {id: '3', label: 'ఔషధం', bucketId: 'au', emoji: '💊'},
          {id: '4', label: 'ఒర', bucketId: 'o', emoji: '🗡️'},
          {id: '5', label: 'ఓటు', bucketId: 'oo', emoji: '🗳️'},
          {id: '6', label: 'ఔటు', bucketId: 'au', emoji: '🎆'},
        ],
      },
    },
    {
      id: 'match',
      label: 'జతపరుద్దాం',
      emoji: '🧩',
      block: {
        type: 'match',
        title: 'చిత్రం - పదం జతపరుద్దాం',
        instruction: 'సరైన పదాన్ని కలపండి.',
        pairs: [
          {id: 'p1', left: 'సముద్రం మీద ప్రయాణం', right: 'ఓడ', leftEmoji: '🚢'},
          {id: 'p2', left: 'సంఖ్య 1', right: 'ఒకటి', leftEmoji: '1️⃣'},
          {id: 'p3', left: 'మందు', right: 'ఔషధం', leftEmoji: '💊'},
          {id: 'p4', left: 'ఎన్నికల్లో వేసేది', right: 'ఓటు', leftEmoji: '🗳️'},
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
        instruction: 'రెండు గళ్లలో ఒకే పదాలను ఎంచుకోండి.',
        gridA: ['ఒర', 'ఓనం', 'ఓడ', 'ఔనట'],
        gridB: ['ఔనట', 'ఓడ', 'ఒర', 'ఓనం'],
      },
    },
    {
      id: 'maze',
      label: 'దారి చూపుదాం',
      emoji: '🧭',
      block: {
        type: 'maze',
        title: 'ఒమన్‌ను ఒంటె దగ్గరకు చేర్చండి',
        instruction: '"ఒ, ఓ, ఔ" ఉన్న గడులపై మాత్రమే నొక్కుతూ వెళ్ళండి.',
        startLabel: 'ఒమన్',
        endLabel: 'ఒంటె',
        endEmoji: '🐪',
        targetRule: 'ఒ, ఓ లేదా ఔ ఎంచుకోండి',
        steps: [
          {row: [{label: 'ఒ', isValid: true}, {label: 'క', isValid: false}, {label: 'మ', isValid: false}]},
          {row: [{label: 'ర', isValid: false}, {label: 'ఓ', isValid: true}, {label: 'త', isValid: false}]},
          {row: [{label: 'ల', isValid: false}, {label: 'ఔ', isValid: true}, {label: 'న', isValid: false}]},
          {row: [{label: 'వ', isValid: false}, {label: 'గ', isValid: false}, {label: 'ఒ', isValid: true}]},
        ],
      },
    },
    {
      id: 'builder',
      label: 'పదాలు నిర్మిద్దాం',
      emoji: '🛠️',
      block: {
        type: 'word-builder',
        title: 'ఒ, ఓ తో పదాలు కట్టండి',
        instruction: 'అక్షరాలను కలిపి పదాలు తయారు చేయండి మరియు తిరగబడిన అక్షరాలను సరిచేయండి.',
        branches: [
          {prefix: 'ఒ', suffixes: ['ర', 'క'], results: ['ఒర', 'ఒక']},
          {prefix: 'ఓ', suffixes: ['డ', 'నం', 'దనం'], results: ['ఓడ', 'ఓనం', 'ఓదనం']},
        ],
        unscramble: [
          {scrambled: 'ర ఒ', answer: 'ఒర'},
          {scrambled: 'నం ఓ', answer: 'ఓనం'},
          {scrambled: 'డ ఓ', answer: 'ఓడ'},
          {scrambled: 'క ఒ', answer: 'ఒక'},
        ],
      },
    },
    {
      id: 'quiz',
      label: 'చిన్న పరీక్ష',
      emoji: '❓',
      block: {
        type: 'quiz',
        title: 'ఒ, ఓ, ఔ క్విజ్',
        questions: [
          {id: 'q1', prompt: 'నీటిపై వెళ్లే పెద్ద వాహనం ఏది?', emoji: '🚢', options: ['ఓడ', 'ఒర', 'ఔటు'], correctIndex: 0},
          {id: 'q2', prompt: 'జ్వరం వచ్చినప్పుడు డాక్టర్ ఇచ్చేది ఏమిటి?', emoji: '💊', options: ['ఓటు', 'ఔషధం', 'ఒకటి'], correctIndex: 1},
          {id: 'q3', prompt: '1 ను తెలుగులో ఏమంటారు?', emoji: '1️⃣', options: ['ఒకటి', 'రెండు', 'ఐదు'], correctIndex: 0},
          {id: 'q4', prompt: 'అన్నానికి మరొక పేరు ఏమిటి?', emoji: '🍚', options: ['ఓదనం', 'ఒర', 'ఓడ'], correctIndex: 0},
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
        instruction: 'చుక్కలపై వేలితో దిద్దండి.',
        words: [
          {text: 'ఒక'},
          {text: 'ఓడ'},
          {text: 'ఔర'},
        ],
      },
    },
  ],
};
