import {MisconceptionPoster} from '../../types/curriculum';

export const MATHS_MISCONCEPTIONS: MisconceptionPoster[] = [
  {
    id: 'ma-misc-1',
    subject: 'maths',
    subjectLabel: 'గణితంతో గమ్మత్తు (Maths)',
    question: '20 నుండి 10 వరకు వెనక్కి లెక్కించినప్పుడు, 15 కు ముందు వచ్చే సంఖ్య ఏది?',
    visualHint: '20, 19, 18, 17, 16, 15, ...',
    options: [
      {label: 'A', text: '16', pct: 53.1, isCorrect: true},
      {label: 'B', text: '14', pct: 36.8},
      {label: 'C', text: '17', pct: 5.6},
    ],
    mistakeSummary: '36.8% మంది పిల్లలు ముందుకు లెక్కింపు (Forward) ఆలోచించి "14" అని తప్పు పెట్టారు.',
    explanation: 'మనం 20 → 10 వెనక్కి (Backward) లెక్కిస్తున్నాము కాబట్టి 15 చెప్పడానికి ముందు "16" వస్తుంది!',
    correctionTips: [
      'తరగతిలో 20 నుండి 10 వరకు ఒక్కో అడుగు వెనక్కి వేస్తూ గట్టిగా లెక్కించండి.',
      'ప్రశ్నలో "వెనక్కి (Backward)" అనే పదాన్ని ముందుగా గుర్తించమని చెప్పండి.',
    ],
  },
  {
    id: 'ma-misc-2',
    subject: 'maths',
    subjectLabel: 'గణితంతో గమ్మత్తు (Maths)',
    question: 'నంబర్ స్ట్రిప్ సహాయంతో లెక్కించండి: 74 − 5 = ?',
    visualHint: '68 · 69 · 70 · 71 · 72 · 73 · 74',
    options: [
      {label: 'A', text: '69', pct: 61.5, isCorrect: true},
      {label: 'B', text: '70', pct: 15.1},
      {label: 'C', text: '78', pct: 13.4},
    ],
    mistakeSummary: '15.1% మంది "74" ను కూడా ఒక గంతుగా లెక్కించి 70 అని పొరపడ్డారు.',
    explanation: 'తీసివేత చేసేటప్పుడు 74 దగ్గర వేలు ఉంచి 5 అడుగులు వెనక్కి గెంతాలి: 73 (1), 72 (2), 71 (3), 70 (4), 69 (5).',
    correctionTips: [
      'స్టార్ట్ చేసే అంకె దగ్గర "సున్నా" గంతు అని చెప్పి, పక్క అంకె నుండి 1, 2, 3, 4, 5 అని లెక్కించండి.',
    ],
  },
  {
    id: 'ma-misc-3',
    subject: 'maths',
    subjectLabel: 'గణితంతో గమ్మత్తు (Maths)',
    question: 'ఈ క్రింది వాటిలో ఏ వస్తువు జారుతుంది (SLIDES)?',
    visualHint: '📘 పుస్తకం · ⚽ బంతి · 🍊 నారింజ',
    options: [
      {label: 'A', text: 'పుస్తకం (Book)', pct: 54, isCorrect: true},
      {label: 'B', text: 'బంతి (Ball)', pct: 42},
      {label: 'C', text: 'నారింజ (Orange)', pct: 3},
    ],
    mistakeSummary: '42% మంది విద్యార్థులు "దొర్లడం (Roll)" మరియు "జారడం (Slide)" మధ్య గందరగోళ పడ్డారు.',
    explanation: 'పుస్తకం ఉపరితలం చదునుగా (flat) ఉంటుంది కాబట్టి జారుతుంది (Slides). బంతి, నారింజ గుండ్రంగా ఉంటాయి కాబట్టి దొర్లుతాయి (Rolls).',
    correctionTips: [
      'బల్లపై పుస్తకం మరియు బంతిని పెట్టి ప్రత్యక్షంగా వదిలి చూడండి.',
      'చదునైన తలం = జారుతుంది · గుండ్రని తలం = దొర్లుతుంది అని సులభంగా గుర్తుపెట్టించండి.',
    ],
  },
];
