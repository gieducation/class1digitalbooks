import {UnitLesson} from '../../types/curriculum';

export const lesson17: UnitLesson = {
  id: 'te-l17',
  subject: 'telugu',
  number: 'పాఠం 17',
  title: 'గలగల మాటలు',
  subtitle: 'పూర్తి తెలుగు అక్షరమాల పునశ్చరణ (అచ్చులు & హల్లులు)',
  month: 'ఫిబ్రవరి',
  pages: 'పుటలు 50–55',
  focusBadge: 'అక్షరమాల',
  lang: 'te-IN',
  steps: [
    {
      id: 'color',
      label: 'రంగు వేద్దాం',
      emoji: '🪴',
      block: {
        type: 'color-trace',
        title: 'పూల కుండీకి రంగులు వేయండి',
        instruction: 'రంగులు నింపి అ నుండి క్ష వరకు అక్షరమాల పాడండి.',
        image: '/images/telugu/l17_flowerpot.jpg',
        dotWords: ['అ', 'ఆ', 'ఇ', 'ఈ', 'ఉ', 'ఊ'],
      },
    },
    {
      id: 'sort',
      label: 'అచ్చులు - హల్లులు',
      emoji: '🔤',
      block: {
        type: 'sort',
        title: 'అచ్చులు మరియు హల్లులను వేరు చేయండి',
        instruction: 'అ–అః అచ్చుల బుట్టలో, క–ఱ హల్లుల బుట్టలో వేయండి.',
        buckets: [
          {id: 'vowel', label: 'అచ్చులు (అ–అః)', hint: 'అ, ఆ, ఇ, ఈ, ఉ, ఊ, ఎ, ఒ'},
          {id: 'cons', label: 'హల్లులు (క–ఱ)', hint: 'క, గ, చ, జ, ట, ప, మ'},
        ],
        items: [
          {id: '1', label: 'ఆ', bucketId: 'vowel', emoji: '🟢'},
          {id: '2', label: 'క', bucketId: 'cons', emoji: '🟡'},
          {id: '3', label: 'ఇ', bucketId: 'vowel', emoji: '🟢'},
          {id: '4', label: 'ప', bucketId: 'cons', emoji: '🟡'},
          {id: '5', label: 'ఊ', bucketId: 'vowel', emoji: '🟢'},
          {id: '6', label: 'జ', bucketId: 'cons', emoji: '🟡'},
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
          {id: 'p1', left: 'నీటి పడవ', right: 'పడవ', leftEmoji: '⛵'},
          {id: 'p2', left: 'ఆట ఆడటం', right: 'ఆట', leftEmoji: '⚽'},
          {id: 'p3', left: 'ఆభరణం', right: 'నగ', leftEmoji: '💍'},
          {id: 'p4', left: 'ఊగేది', right: 'ఊయల', leftEmoji: '🎠'},
          {id: 'p5', left: 'పూల జడ', right: 'జడ', leftEmoji: '🎀'},
          {id: 'p6', left: 'పడుకునేది', right: 'మంచం', leftEmoji: '🛏️'},
        ],
      },
    },
    {
      id: 'maze',
      label: 'అచ్చుల దారి',
      emoji: '🏫',
      block: {
        type: 'maze',
        title: 'రిషిక్-గీతికను పాఠశాలకు చేర్చండి',
        instruction: 'కేవలం అచ్చులు (అ–అః) ఉన్న గడులపై నొక్కండి.',
        startLabel: 'రిషిక్-గీతిక',
        endLabel: 'పాఠశాల',
        endEmoji: '🏫',
        targetRule: 'అచ్చులు మాత్రమే ఎంచుకోండి',
        steps: [
          {row: [{label: 'అ', isValid: true}, {label: 'క', isValid: false}, {label: 'ప', isValid: false}]},
          {row: [{label: 'త', isValid: false}, {label: 'ఈ', isValid: true}, {label: 'మ', isValid: false}]},
          {row: [{label: 'న', isValid: false}, {label: 'ఉ', isValid: true}, {label: 'ర', isValid: false}]},
          {row: [{label: 'గ', isValid: false}, {label: 'ల', isValid: false}, {label: 'ఓ', isValid: true}]},
        ],
      },
    },
    {
      id: 'quiz',
      label: 'చిన్న పరీక్ష',
      emoji: '❓',
      block: {
        type: 'quiz',
        title: 'అక్షరమాల క్విజ్',
        questions: [
          {id: 'q1', prompt: 'రాసే పలక?', emoji: '📋', options: ['పలక', 'గంట', 'ఆవడ'], correctIndex: 0},
          {id: 'q2', prompt: 'జాతీయ పుష్పం ఏది?', emoji: '🪷', options: ['ఎడమ', 'కమలం', 'పకపక'], correctIndex: 1},
          {id: 'q3', prompt: 'నవ్వు ఎలా ఉంటుంది?', emoji: '😄', options: ['పకపక', 'గణగణ', 'ధగధగ'], correctIndex: 0},
          {id: 'q4', prompt: 'మెరుపు ఎలా మెరుస్తుంది?', emoji: '✨', options: ['జలజల', 'ధగధగ', 'గజగజ'], correctIndex: 1},
        ],
      },
    },
    {
      id: 'trace',
      label: 'దిద్దాం రాద్దాం',
      emoji: '✍️',
      block: {
        type: 'trace',
        title: 'అచ్చులు దిద్దండి',
        instruction: 'అ, ఆ, ఇ, ఈ, ఉ, ఊ అందంగా రాయండి.',
        words: [
          {text: 'అ ఆ ఇ'},
          {text: 'ఈ ఉ ఊ'},
          {text: 'కమలం'},
        ],
      },
    },
  ],
};
