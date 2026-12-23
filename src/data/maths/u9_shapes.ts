import {UnitLesson} from '../../types/curriculum';

export const u9_shapes: UnitLesson = {
  id: 'ma-u9',
  subject: 'maths',
  number: 'Unit 9',
  title: 'Shapes Around Us (ఆకారాలు)',
  subtitle: '3D ఆకారాలు, దొర్లు/జారు వస్తువులు & నమూనాలు (Patterns)',
  month: 'Mar',
  pages: 'Pages 185–193',
  focusBadge: 'ఆకారాలు · Patterns',
  lang: 'te-IN',
  steps: [
    {
      id: 'match',
      label: '3D ఆకారాలు',
      emoji: '🎲',
      block: {
        type: 'match',
        title: 'వస్తువును దాని ఆకారంతో జతపరచండి',
        instruction: 'ప్రతి వస్తువు ఏ 3D ఆకారాన్ని పోలి ఉంటుందో కలపండి.',
        pairs: [
          {id: 's1', left: 'బంతి (Ball)', right: 'గోళం (Sphere)', leftEmoji: '⚽'},
          {id: 's2', left: 'పాచిక (Dice)', right: 'ఘనం (Cube)', leftEmoji: '🎲'},
          {id: 's3', left: 'పుస్తకం (Book)', right: 'దీర్ఘఘనం (Cuboid)', leftEmoji: '📘'},
          {id: 's4', left: 'ఐస్‌క్రీం కోన్', right: 'శంఖువు (Cone)', leftEmoji: '🍦'},
        ],
      },
    },
    {
      id: 'sort',
      label: 'దొర్లు / జారు',
      emoji: '🎢',
      block: {
        type: 'sort',
        title: 'దొర్లుతాయి (Roll) · జారుతాయి (Slide) · రెండూ (Both)',
        instruction: 'వస్తువును జార్చితే ఎలా కదులుతుందో సరిగ్గా వేరు చేయండి.',
        buckets: [
          {id: 'roll', label: 'దొర్లుతాయి (Roll)', hint: 'గుండ్రనివి'},
          {id: 'slide', label: 'జారుతాయి (Slide)', hint: 'చదునైనవి'},
          {id: 'both', label: 'రెండూ (Both)', hint: 'గుండ్రం + చదును'},
        ],
        items: [
          {id: '1', label: 'బంతి', bucketId: 'roll', emoji: '⚽'},
          {id: '2', label: 'పుస్తకం', bucketId: 'slide', emoji: '📘'},
          {id: '3', label: 'నాణెం', bucketId: 'both', emoji: '🪙'},
          {id: '4', label: 'నారింజ పండు', bucketId: 'roll', emoji: '🍊'},
          {id: '5', label: 'పెట్టె', bucketId: 'slide', emoji: '📦'},
          {id: '6', label: 'గాజు / గ్లాసు', bucketId: 'both', emoji: '🥫'},
        ],
      },
    },
    {
      id: 'patterns',
      label: 'నమూనాలు & రైలు',
      emoji: '🚂',
      block: {
        type: 'patterns',
        title: 'నమూనాలను పూర్తి చేయండి (Complete the Patterns)',
        instruction: 'తర్వాత వచ్చే సరైన అంకె లేదా గుర్తును ఎంచుకోండి.',
        items: [
          {id: 'pt1', prompt: 'ఆకారాల నమూనా:', sequence: ['🔴', '🟡', '🔴', '🟡', '?'], options: ['🔴', '🟡', '🔵'], correctIndex: 0},
          {id: 'pt2', prompt: 'Skip-counting రైలు (10, 20, 30...):', sequence: ['10', '20', '30', '40', '?'], options: ['45', '50', '60'], correctIndex: 1},
          {id: 'pt3', prompt: 'వరుస సంఖ్యలు:', sequence: ['15', '16', '17', '18', '?'], options: ['19', '20', '14'], correctIndex: 0},
          {id: 'pt4', prompt: '2 ల లెక్క:', sequence: ['10', '12', '14', '?'], options: ['15', '16', '18'], correctIndex: 1},
          {id: 'pt5', prompt: 'వెనక్కి లెక్కింపు (Backward):', sequence: ['87', '86', '85', '?'], options: ['84', '88', '83'], correctIndex: 0},
          {id: 'pt6', prompt: 'వెనక్కి లెక్కింపు:', sequence: ['48', '47', '46', '?'], options: ['49', '45', '44'], correctIndex: 1},
        ],
      },
    },
  ],
};
