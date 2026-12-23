import {UnitLesson} from '../../types/curriculum';

export const lesson16: UnitLesson = {
  id: 'te-l16',
  subject: 'telugu',
  number: 'పాఠం 16',
  title: 'శుభదాయిని',
  subtitle: 'ఫ, భ, శ, ష, హ, ళ, క్ష అక్షరాలతో ఆడుకుందాం',
  month: 'ఫిబ్రవరి',
  pages: 'పుటలు 44–49',
  focusBadge: 'ఫ, భ, శ, ష, హ, ళ, క్ష',
  lang: 'te-IN',
  steps: [
    {
      id: 'color',
      label: 'రంగు వేద్దాం',
      emoji: '🤡',
      block: {
        type: 'color-trace',
        title: 'బఫూన్ చిత్రానికి రంగులు వేయండి',
        instruction: 'అందంగా రంగు వేసి ఫ, భ, శ, ష, హ, ళ, క్ష అక్షరాలను చదవండి.',
        image: '/images/telugu/l16_clown.jpg',
        dotWords: ['ఫ', 'భ', 'శ', 'ష', 'హ', 'ళ', 'క్ష'],
      },
    },
    {
      id: 'sort',
      label: 'తాళం - తాళం చెవి',
      emoji: '🔑',
      block: {
        type: 'sort',
        title: 'పదాలను సరైన అక్షరంలో వేయండి',
        instruction: 'మొదటి అక్షరాన్ని బట్టి బుట్టలో వేయండి.',
        buckets: [
          {id: 'pb', label: 'ఫ / భ / హ', hint: 'ఫలం, భజన, హలం'},
          {id: 'ss', label: 'శ / ష / ళ / క్ష', hint: 'శంఖం, ఉష, తాళం, రక్ష'},
        ],
        items: [
          {id: '1', label: 'భజన', bucketId: 'pb', emoji: '🙏'},
          {id: '2', label: 'శంఖం', bucketId: 'ss', emoji: '🐚'},
          {id: '3', label: 'హలం', bucketId: 'pb', emoji: '🌾'},
          {id: '4', label: 'తాళం', bucketId: 'ss', emoji: '🔒'},
          {id: '5', label: 'ఫలం', bucketId: 'pb', emoji: '🍎'},
          {id: '6', label: 'అక్షరం', bucketId: 'ss', emoji: '🔤'},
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
          {id: 'p1', left: 'గుడిలో ఊదేది', right: 'శంఖం', leftEmoji: '🐚'},
          {id: 'p2', left: 'మందు', right: 'ఔషధం', leftEmoji: '💊'},
          {id: 'p3', left: 'సమావేశం', right: 'సభ', leftEmoji: '🧑‍🤝‍🧑'},
          {id: 'p4', left: 'రైతు నాగలి', right: 'హలం', leftEmoji: '🌾'},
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
        instruction: 'రెండు గళ్లలో సమానమైన పదాలను జతపరచండి.',
        gridA: ['హలం', 'ఉష', 'గళం', 'భజన', 'హంస', 'లక్ష'],
        gridB: ['ఉష', 'భజన', 'లక్ష', 'హలం', 'హంస', 'గళం'],
      },
    },
    {
      id: 'maze',
      label: 'దారి చూపుదాం',
      emoji: '🧭',
      block: {
        type: 'maze',
        title: 'భరణిని సీతాఫలం దగ్గరకు చేర్చండి',
        instruction: 'ఫ, భ, శ, ష, హ, ళ లేదా క్ష అక్షరాలపై నొక్కండి.',
        startLabel: 'భరణి',
        endLabel: 'సీతాఫలం',
        endEmoji: '🍏',
        targetRule: 'ఫ, భ, శ, ష, హ, ళ, క్ష ఎంచుకోండి',
        steps: [
          {row: [{label: 'భ', isValid: true}, {label: 'క', isValid: false}, {label: 'ర', isValid: false}]},
          {row: [{label: 'మ', isValid: false}, {label: 'శ', isValid: true}, {label: 'గ', isValid: false}]},
          {row: [{label: 'ప', isValid: false}, {label: 'హ', isValid: true}, {label: 'త', isValid: false}]},
          {row: [{label: 'న', isValid: false}, {label: 'ల', isValid: false}, {label: 'ఫ', isValid: true}]},
        ],
      },
    },
    {
      id: 'builder',
      label: 'పదాలు నిర్మిద్దాం',
      emoji: '🛠️',
      block: {
        type: 'word-builder',
        title: 'శ, భ తో కొత్త పదాలు',
        instruction: 'అక్షరాలను కలిపి పదాలు తయారు చేయండి.',
        branches: [
          {prefix: 'శ', suffixes: ['రం', 'కటం', 'తకం'], results: ['శరం', 'శకటం', 'శతకం']},
          {prefix: 'భ', suffixes: ['యం', 'జన', 'వనం'], results: ['భయం', 'భజన', 'భవనం']},
        ],
      },
    },
    {
      id: 'quiz',
      label: 'చిన్న పరీక్ష',
      emoji: '❓',
      block: {
        type: 'quiz',
        title: 'ఫ, భ, శ, ష, హ, ళ, క్ష క్విజ్',
        questions: [
          {id: 'q1', prompt: 'తెల్లని అందమైన పక్షి ఏది?', emoji: '🦢', options: ['హంస', 'శంఖం', 'హలం'], correctIndex: 0},
          {id: 'q2', prompt: 'తలుపుకు వేసేది ఏమిటి?', emoji: '🔒', options: ['సభ', 'తాళం', 'భజన'], correctIndex: 1},
          {id: 'q3', prompt: 'రైతు పొలంలో వాడే నాగలి?', emoji: '🌾', options: ['హలం', 'శంఖం', 'లక్ష'], correctIndex: 0},
          {id: 'q4', prompt: 'గుడిలో అందరూ కలిసి పాడేది?', emoji: '🙏', options: ['భజన', 'తళతళ', 'సరళ'], correctIndex: 0},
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
          {text: 'తళతళ'},
          {text: 'అక్షరం'},
          {text: 'తక్షణం'},
        ],
      },
    },
  ],
};
