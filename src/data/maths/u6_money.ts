import {UnitLesson} from '../../types/curriculum';

export const u6_money: UnitLesson = {
  id: 'ma-u6',
  subject: 'maths',
  number: 'Unit 6',
  title: 'Money (డబ్బు)',
  subtitle: 'నాణేలు, నోట్లు, School Shop & Snack Shop లెక్కలు',
  month: 'Jan',
  pages: 'Pages 162–170',
  focusBadge: '₹ నాణేలు · నోట్లు',
  lang: 'te-IN',
  steps: [
    {
      id: 'sort',
      label: 'నాణేలు / నోట్లు',
      emoji: '💰',
      block: {
        type: 'sort',
        title: 'నాణేలు (Coins) & నోట్లు (Notes) వేరు చేయండి',
        instruction: 'భారత రూపాయి నాణేలను, కాగితపు నోట్లను వేరుగా ఉంచండి.',
        buckets: [
          {id: 'coin', label: 'నాణేలు (Coins)', hint: '₹1, ₹2, ₹5, ₹10, ₹20'},
          {id: 'note', label: 'నోట్లు (Notes)', hint: '₹10, ₹20, ₹50, ₹100'},
        ],
        items: [
          {id: '1', label: '₹1 నాణెం', bucketId: 'coin', emoji: '🪙'},
          {id: '2', label: '₹50 నోటు', bucketId: 'note', emoji: '💵'},
          {id: '3', label: '₹2 నాణెం', bucketId: 'coin', emoji: '🪙'},
          {id: '4', label: '₹100 నోటు', bucketId: 'note', emoji: '💵'},
          {id: '5', label: '₹5 నాణెం', bucketId: 'coin', emoji: '🪙'},
          {id: '6', label: '₹20 నోటు', bucketId: 'note', emoji: '💵'},
        ],
      },
    },
    {
      id: 'school-shop',
      label: 'School Shop',
      emoji: '🏫',
      block: {
        type: 'shop',
        title: 'పాఠశాల దుకాణం (School Shop)',
        instruction: 'ధరలను చూసి మొత్తం ఎంత అవుతుందో లెక్కించండి!',
        image: '/images/maths/school_shop.jpg',
        catalog: [
          {name: 'పెన్', price: 3, emoji: '🖊️'},
          {name: 'షార్పనర్', price: 5, emoji: '🔪'},
          {name: 'పెన్సిల్', price: 5, emoji: '✏️'},
          {name: 'రబ్బరు', price: 5, emoji: '🧽'},
          {name: 'చిక్కీ', price: 5, emoji: '🥜'},
          {name: 'కేక్', price: 10, emoji: '🧁'},
          {name: 'బెలూన్', price: 2, emoji: '🎈'},
          {name: 'చాక్లెట్', price: 1, emoji: '🍫'},
        ],
        questions: [
          {prompt: 'ఒక పెన్సిల్ + ఒక రబ్బరు మొత్తం ధర ఎంత?', items: ['✏️ ₹5', '🧽 ₹5'], answer: 10},
          {prompt: 'ఒక పెన్ + ఒక బెలూన్ మొత్తం ధర ఎంత?', items: ['🖊️ ₹3', '🎈 ₹2'], answer: 5},
          {prompt: 'ఒక కేక్ + ఒక చిక్కీ మొత్తం ధర ఎంత?', items: ['🧁 ₹10', '🥜 ₹5'], answer: 15},
        ],
      },
    },
    {
      id: 'snack-shop',
      label: 'Snack Shop',
      emoji: '🍦',
      block: {
        type: 'shop',
        title: 'చిరుతిళ్ల దుకాణం (Snack Shop)',
        instruction: 'మీరు కొన్న వస్తువుల మొత్తం వెల చెప్పండి.',
        image: '/images/maths/snack_shop.jpg',
        catalog: [
          {name: 'ఐస్‌క్రీం', price: 10, emoji: '🍦'},
          {name: 'లాలిపాప్', price: 5, emoji: '🍭'},
          {name: 'చాక్లెట్', price: 10, emoji: '🍫'},
          {name: 'నోట్‌బుక్', price: 20, emoji: '📓'},
          {name: 'బిస్కెట్లు', price: 10, emoji: '🍪'},
          {name: 'పెన్సిల్', price: 5, emoji: '✏️'},
        ],
        questions: [
          {prompt: 'ఒక ఐస్‌క్రీం + ఒక లాలిపాప్ మొత్తం?', items: ['🍦 ₹10', '🍭 ₹5'], answer: 15},
          {prompt: 'ఒక నోట్‌బుక్ + ఒక పెన్సిల్ మొత్తం?', items: ['📓 ₹20', '✏️ ₹5'], answer: 25},
          {prompt: 'ఒక చాక్లెట్ + ఒక బిస్కెట్ ప్యాకెట్?', items: ['🍫 ₹10', '🍪 ₹10'], answer: 20},
        ],
      },
    },
    {
      id: 'quiz',
      label: 'సరళ ₹20 క్విజ్',
      emoji: '❓',
      block: {
        type: 'quiz',
        title: 'డబ్బు లెక్కల క్విజ్',
        questions: [
          {id: 'q1', prompt: 'సరళ ₹20 కొనుగోలు చేయాలనుకుంది. ఏ జత ₹20 అవుతుంది?', emoji: '💵', options: ['₹10 + ₹10', '₹5 + ₹5', '₹10 + ₹5'], correctIndex: 0},
          {id: 'q2', prompt: '₹5 నాణేలు రెండు ఉంటే మొత్తం ఎంత?', emoji: '🪙', options: ['₹5', '₹10', '₹15'], correctIndex: 1},
          {id: 'q3', prompt: '₹10 లో ₹3 పెన్ కొంటే ఎంత చిల్లర వస్తుంది?', emoji: '🖊️', options: ['₹6', '₹7', '₹8'], correctIndex: 1},
        ],
      },
    },
  ],
};
