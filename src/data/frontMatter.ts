export interface FrontMatterSection {
  id: string;
  label: string;
  emoji: string;
  title: string;
  subtitle?: string;
  image?: string;
  secondaryImage?: string;
  secondaryCaption?: string;
  speakLang?: 'te-IN' | 'en-IN';
  paragraphs?: string[];
  bullets?: {heading?: string; text: string}[];
  verses?: {title: string; lang: 'te-IN' | 'en-IN'; lines: string[]; author?: string}[];
}

export const FRONT_MATTER_SECTIONS: FrontMatterSection[] = [
  {
    id: 'cover',
    label: 'ముఖచిత్రం',
    emoji: '📘',
    title: '1వ తరగతి · సెమిస్టర్ – 2',
    subtitle: 'తెలుగు లోగిలి – 1 · Blossoms – 1 · Maths Magic – 1',
    image: '/images/front/cover-full.jpg',
    paragraphs: [
      'ఆంధ్రప్రదేశ్ ప్రభుత్వ పాఠశాల విద్యాశాఖ — సమగ్ర శిక్ష (SCERT AP) 1వ తరగతి సెమిస్టర్ 2 అభ్యసన పత్రిక (వర్క్‌బుక్) ఆధారంగా రూపొందించబడింది.',
      'ఈ డిజిటల్ పుస్తకంలో తెలుగు (పాఠాలు 9–18), ఇంగ్లీష్ (యూనిట్లు 3–6), గణితం (యూనిట్లు 4–9) మరియు 8 అపోహల (Misconceptions) పోస్టర్లు అన్నీ ఇంటర్నెట్ లేకుండానే (Offline) ఆడుతూ నేర్చుకునే విధంగా పొందుపరచబడ్డాయి.',
    ],
    bullets: [
      {heading: 'తెలుగు లోగిలి – 1', text: 'పాఠాలు 9–18 (పుటలు 1–66) · 3 అపోహల పోస్టర్లు'},
      {heading: 'English – Blossoms – 1', text: 'Units 3–6 (Pages 67–134) · 2 Misconception Posters'},
      {heading: 'Maths Magic – 1 (గణితంతో గమ్మత్తు)', text: 'Units 4–9 (Pages 135–196) · 3 Misconception Posters'},
    ],
  },
  {
    id: 'preface',
    label: 'ముందుమాట, లక్ష్యాలు',
    emoji: '📜',
    title: 'భారత రాజ్యాంగం · ప్రాథమిక విధులు · RTE 2009',
    subtitle: 'విద్యా హక్కు చట్టం మరియు పాఠశాల విలువలు',
    speakLang: 'te-IN',
    paragraphs: [
      'భారత ప్రజలమైన మేము, భారతదేశాన్ని సర్వసత్తాక, సామ్యవాద, లౌకిక, ప్రజాస్వామ్య గణతంత్ర రాజ్యంగా నిర్మించుకోవడానికి మరియు పౌరులందరికీ సామాజిక, ఆర్థిక, రాజకీయ న్యాయం, ఆలోచనా స్వేచ్ఛ, సమానత్వం, సౌభ్రాతృత్వం కలిగించడానికి కట్టుబడి ఉన్నాము.',
    ],
    bullets: [
      {heading: 'ప్రాథమిక విధులు (Fundamental Duties)', text: 'రాజ్యాంగానికి కట్టుబడి ఉండడం, జాతీయ జెండా మరియు జాతీయ గీతాన్ని గౌరవించడం, పర్యావరణాన్ని రక్షించడం, శాస్త్రీయ దృక్పథాన్ని పెంపొందించుకోవడం.'},
      {heading: 'విద్యా హక్కు చట్టం (RTE 2009)', text: '6 నుండి 14 సంవత్సరాల పిల్లలందరికీ ఉచిత మరియు నిర్బంధ ప్రాథమిక విద్య ప్రాథమిక హక్కు. ఆనందదాయకమైన, భయంలేని వాతావరణంలో ప్రతి చిన్నారి నేర్చుకోవాలి.'},
      {heading: 'స్వీయ మూల్యాంకనం', text: 'ప్రతి పాఠం చివర విద్యార్థులు తమ అభ్యసన స్థాయిని సెలయేరు (సహాయం కావాలి), పర్వతం (బాగా చేస్తున్నాను), ఆకాశం (పూర్తిగా నేర్చుకున్నాను) గుర్తులతో నమోదు చేసుకోవచ్చు.'},
    ],
  },
  {
    id: 'songs',
    label: 'గీతాలు, ప్రతిజ్ఞ',
    emoji: '🇮🇳',
    title: 'జాతీయ గీతాలు, ప్రతిజ్ఞ & గాంధీజీ సూక్తి',
    subtitle: 'పింగళి వెంకయ్య గారి రూపకల్పన · మన జాతీయ స్ఫూర్తి',
    image: '/images/front/flag.jpg',
    secondaryImage: '/images/front/pingali.jpg',
    secondaryCaption: 'పింగళి వెంకయ్య (మన జాతీయ పతాక రూపకర్త)',
    verses: [
      {
        title: 'వందేమాతరం (Vande Mataram)',
        lang: 'te-IN',
        author: 'రచన: బంకించంద్ర ఛటర్జీ',
        lines: [
          'వందే మాతరం! వందే మాతరం!',
          'సుజలాం సుఫలాం మలయజ శీతలాం',
          'సస్యశ్యామలాం మాతరం! వందే మాతరం!',
          'శుభ్రజ్యోత్స్నా పులకిత యామినీం',
          'ఫుల్ల కుసుమిత ద్రుమదల శోభినీం',
          'సుహాసినీం సుమధుర భాషిణీం',
          'సుఖదాం వరదాం మాతరం! వందే మాతరం!',
        ],
      },
      {
        title: 'జాతీయ గీతం (Jana Gana Mana)',
        lang: 'te-IN',
        author: 'రచన: రవీంద్రనాథ్ ఠాగూర్',
        lines: [
          'జనగణమన అధినాయక జయహే! భారత భాగ్య విధాతా!',
          'పంజాబ, సింధు, గుజరాత, మరాఠా, ద్రావిడ, ఉత్కళ, వంగ!',
          'వింధ్య, హిమాచల, యమునా, గంగ, ఉచ్ఛల జలధి తరంగ!',
          'తవ శుభ నామే జాగే! తవ శుభ ఆశిష మాగే!',
          'గాహే తవ జయగాథా!',
          'జనగణ మంగళదాయక జయహే! భారత భాగ్య విధాతా!',
          'జయహే! జయహే! జయహే! జయ జయ జయ జయహే!',
        ],
      },
      {
        title: 'భారతదేశ ప్రతిజ్ఞ (National Pledge)',
        lang: 'te-IN',
        author: 'రచన: పైడిమర్రి వెంకట సుబ్బారావు',
        lines: [
          'భారతదేశం నా మాతృభూమి. భారతీయులందరూ నా సహోదరులు.',
          'నేను నా దేశమును ప్రేమిస్తున్నాను. సుసంపన్నమైన, బహువిధమైన నా దేశ వారసత్వ సంపద నాకు గర్వకారణం.',
          'దీనికి అర్హత పొందడానికి సర్వదా నేను కృషి చేస్తాను.',
          'నా తల్లిదండ్రులను, ఉపాధ్యాయులను, పెద్దలందరినీ గౌరవిస్తాను.',
          'ప్రతి వారితోనూ మర్యాదగా నడుచుకుంటాను.',
          'నా దేశం పట్ల, నా ప్రజల పట్ల సేవానిరతితో ఉంటానని ప్రతిజ్ఞ చేస్తున్నాను.',
          'వారి శ్రేయోభివృద్ధియే నా ఆనందానికి మూలం.',
        ],
      },
      {
        title: 'National Pledge (English)',
        lang: 'en-IN',
        author: 'Composed by Pydimarri Venkata Subba Rao',
        lines: [
          'India is my country. All Indians are my brothers and sisters.',
          'I love my country, and I am proud of its rich and varied heritage.',
          'I shall always strive to be worthy of it.',
          'I shall give my parents, teachers and all elders respect, and treat everyone with courtesy.',
          'To my country and my people, I pledge my devotion.',
          'In their well-being and prosperity alone lies my happiness.',
        ],
      },
    ],
  },
  {
    id: 'gandhi',
    label: 'గాంధీజీ రక్షరేకు',
    emoji: '🕊️',
    title: 'గాంధీజీ రక్షరేకు (Gandhiji’s Talisman)',
    subtitle: 'సమాజం పట్ల దయ, సేవా భావం',
    image: '/images/front/gandhi.jpg',
    speakLang: 'te-IN',
    paragraphs: [
      'నేను నీకు ఒక రక్షరేకు ఇస్తాను. నీవు ఎప్పుడైనా సందేహంలో పడినప్పుడు లేదా స్వార్థం నీపై ఆధిపత్యం చెలాయిస్తున్నప్పుడు ఈ పరీక్ష చేసుకో:',
      'నీవు చూసిన అత్యంత పేదవాడు, బలహీనుడైన మనిషి ముఖాన్ని గుర్తు తెచ్చుకో. నీవు చేయబోయే పని ఆ మనిషికి ఏ విధంగానైనా ఉపయోగపడుతుందా అని నిన్ను నీవు ప్రశ్నించుకో.',
      'ఆ పని వల్ల ఆ మనిషి తన జీవితంపైన, తన భవిష్యత్తుపైన నియంత్రణ పొందగలడా? అప్పుడు నీ సందేహాలు, స్వార్థం మాయమైపోతాయి.',
    ],
  },
];
