export interface FrontMatterIndexRow {
  sno: string;
  title: string;
  focus: string;
  month?: string;
  page: string;
  lessonId?: string;
}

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
  verses?: {
    title: string;
    lang: 'te-IN' | 'en-IN';
    lines: string[];
    author?: string;
    audioSrc?: string;
  }[];
  subjectTable?: {sno: string; subject: string; pages: string}[];
  indexRows?: FrontMatterIndexRow[];
  indexNote?: string;
  groupedBullets?: {group: string; items: string[]}[];
  gallery?: {image: string; caption?: string}[];
}

export const FRONT_MATTER_SECTIONS: FrontMatterSection[] = [
  {
    id: 'cover',
    label: 'ముఖచిత్రం',
    emoji: '📘',
    title: '1వ తరగతి · సెమిస్టర్ – 2 (పాఠ్యపుస్తకం & వర్క్‌బుక్)',
    subtitle: 'తెలుగు లోగిలి – 1 · English – Blossoms – 1 · Maths Magic – 1',
    image: '/images/textbook/front/tb_cover_spread.jpg',
    paragraphs: [
      'ఆంధ్రప్రదేశ్ ప్రభుత్వ పాఠశాల విద్యాశాఖ — సమగ్ర శిక్ష & SCERT AP (LEAP) 1వ తరగతి సెమిస్టర్ 2 పాఠ్యపుస్తకం మరియు అభ్యసన పత్రిక (వర్క్‌బుక్) ఆధారంగా రూపొందించబడింది.',
      'ప్రతి సబ్జెక్టులో పాఠ్యపుస్తకం (Read & Listen) మరియు వర్క్‌బుక్ (Play & Practice) రెండింటినీ కలిపి, ఇంటర్నెట్ లేకుండానే (Offline) ఆడుతూ నేర్చుకునేలా పొందుపరచబడ్డాయి.',
    ],
    subjectTable: [
      {sno: '1.', subject: 'తెలుగు లోగిలి – 1', pages: '1 – 58'},
      {sno: '2.', subject: 'ENGLISH – BLOSSOMS – 1', pages: '59 – 128'},
      {sno: '3.', subject: 'MATHS – MATHS MAGIC – 1', pages: '129 – 282'},
    ],
    bullets: [
      {
        heading: 'ప్రచురణ వివరాలు',
        text: '© Government of Andhra Pradesh, Amaravati · First Published 2020 · Impressions 2021–2026 · Published by Samagra Shiksha & SCERT – AP.',
      },
      {
        heading: 'ఐదు సమగ్ర వికాస రంగాలు',
        text: 'శారీరక అభివృద్ధి · మేధోభివృద్ధి · సామాజిక భావోద్వేగ నైతిక అభివృద్ధి · భాషాభివృద్ధి · సౌందర్యాత్మక సాంస్కృతిక అభివృద్ధి.',
      },
    ],
  },
  {
    id: 'index',
    label: 'విషయసూచిక',
    emoji: '🗂️',
    title: 'తెలుగు లోగిలి – 1వ తరగతి (విషయసూచిక)',
    subtitle: 'సెమిస్టర్ – 2 · పాఠం పేరుపై నొక్కి నేరుగా తెరవండి',
    indexRows: [
      {sno: '9.', title: 'ఆట', focus: 'ఆ, ట', month: 'నవంబర్', page: '1–5', lessonId: 'te-l09'},
      {sno: '10.', title: 'జడ – దండ', focus: 'జ, ద', month: 'నవంబర్', page: '6–10', lessonId: 'te-l10'},
      {sno: '11.', title: 'ఇల్లు – ఈగ', focus: 'ఇ, ఈ', month: 'డిసెంబర్', page: '11–15', lessonId: 'te-l11'},
      {sno: '12.', title: 'ఎలుకమ్మ', focus: 'ఎ, ఏ, ఐ', month: 'డిసెంబర్', page: '16–20', lessonId: 'te-l12'},
      {sno: '13.', title: 'అమ్మ ఒడి', focus: 'ఒ, ఓ, ఔ', month: 'డిసెంబర్', page: '21–25', lessonId: 'te-l13'},
      {sno: '14.', title: 'మేఘం – ఛత్రం', focus: 'ఖ, ఘ, ఛ, ఝ, ఋ', month: 'జనవరి', page: '26–30', lessonId: 'te-l14'},
      {sno: '15.', title: 'పాఠశాల పండుగ', focus: 'ఠ, ఢ, ణ, థ, ధ', month: 'జనవరి', page: '31–35', lessonId: 'te-l15'},
      {sno: '16.', title: 'శుభదాయిని', focus: 'ఫ, భ, శ, ష, హ, ళ, క్ష', month: 'ఫిబ్రవరి', page: '36–40', lessonId: 'te-l16'},
      {sno: '17.', title: 'గలగల మాటలు', focus: 'అక్షరమాల', month: 'ఫిబ్రవరి', page: '41–46', lessonId: 'te-l17'},
      {sno: '18.', title: 'గుణింతాలం', focus: 'గుణింత గుర్తుల పరిచయం', month: 'మార్చి', page: '47–52', lessonId: 'te-l18'},
      {sno: '◆', title: 'పద్యరత్నాలు', focus: 'నైతిక విలువలు', page: '53–54'},
      {sno: '◆', title: 'సూక్తులు', focus: 'నైతిక విలువలు', page: '55'},
      {sno: '◆', title: 'గుణింతాల పట్టికలు', focus: 'అక్షర సాధన', page: '56–57'},
      {sno: '◆', title: 'భావనాపటం', focus: 'సమగ్ర సమీక్ష', page: '58'},
    ],
    indexNote: 'ఉపాధ్యాయులకు సూచన: ప్రతి పాఠానికి సూక్తి మరియు ప్రతి రెండు పాఠాలకు ఒక పద్యాన్ని నేర్పించండి. (పాఠ్యపుస్తకం ముద్రణలో ‘సెమిస్టర్–1’ అని ఉన్నా, నెలలు నవంబర్–మార్చి కాబట్టి ఇది సెమిస్టర్–2.)',
  },
  {
    id: 'preface',
    label: 'రాజ్యాంగం & RTE',
    emoji: '📜',
    title: 'భారత రాజ్యాంగం · పౌర విధులు · RTE 2009',
    subtitle: 'విద్యా హక్కు చట్టం మరియు పాఠశాల విలువలు',
    image: '/images/textbook/front/tb_constitution.jpg',
    speakLang: 'te-IN',
    verses: [
      {
        title: 'The Constitution of India — Preamble',
        lang: 'en-IN',
        lines: [
          'WE, THE PEOPLE OF INDIA, having solemnly resolved to constitute India into a SOVEREIGN SOCIALIST SECULAR DEMOCRATIC REPUBLIC and to secure to all its citizens:',
          'JUSTICE — Social, economic and political;',
          'LIBERTY — of thought, expression, belief, faith and worship;',
          'EQUALITY — of status and of opportunity; and to promote among them all',
          'FRATERNITY — assuring the dignity of the individual and the unity and integrity of the Nation;',
          'IN OUR CONSTITUENT ASSEMBLY this twenty-sixth day of November, 1949, do HEREBY ADOPT, ENACT AND GIVE TO OURSELVES THIS CONSTITUTION.',
        ],
      },
    ],
    groupedBullets: [
      {
        group: 'భారత రాజ్యాంగం – పౌర విధులు (విభాగం IV ఎ · అధికరణం 51 A)',
        items: [
          '(ఎ) రాజ్యాంగమునకు బద్ధుడై వుండుట, దాని ఆదర్శాలను, సంస్థలను, జాతీయ పతాకమును, జాతీయ గీతమును గౌరవించుట;',
          '(బి) జాతీయ స్వాతంత్ర్య పోరాటమునకు స్ఫూర్తినిచ్చిన ఉన్నతాదర్శములను మనస్సుయందు ఉంచుకొని వాటిని అనుసరించుట;',
          '(సి) భారత సార్వభౌమత్వం, ఐక్యత, అఖండతను సమర్థించుచు మరియు సంరక్షించుట;',
          '(డి) దేశమును రక్షించుట మరియు కోరినప్పుడు జాతీయ సేవ చేయుట;',
          '(ఇ) భారత ప్రజల మధ్య మత, భాష, ప్రాంతీయ, వర్గ వైవిధ్యములను అధిగమించి, సామరస్యమును, సోదర భావమును పెంపొందించుట, స్త్రీల గౌరవం తగ్గించే ఆచారములను విడనాడుట;',
          '(ఎఫ్) మన ఉమ్మడి సంస్కృతిని, సుసంపన్న సంప్రదాయాలను గౌరవించి రక్షించుట;',
          '(జి) అడవులు, సరస్సులు, నదులు, అడవి జంతువులతో సహా ప్రాకృతిక పరిసరాలను కాపాడి అభివృద్ధి చేయుట మరియు సమస్త జీవుల యెడల కరుణాదృత కలిగి వుండుట;',
          '(హెచ్) శాస్త్రీయ దృక్పథాన్ని, మానవతావాదాన్ని, జిజ్ఞాసను, సంస్కరణ తత్వాన్ని పెంపొందించుకొనుట;',
          '(ఐ) ప్రజల ఆస్తిని సంరక్షించుట, హింసను విడనాడుట;',
          '(జె) ప్రయత్నాలు, సాధనల ఉన్నతస్థాయిలను నిరంతరం అందుకొనునట్లుగా వైయక్తిక, సమిష్టి కార్య రంగాలన్నింటిలో శ్రేష్ఠత కోసం, కృషి చేయుట ప్రాథమిక కర్తవ్యమై వుండవలెను;',
          '(కె) ఆరు నుండి పద్నాలుగు సంవత్సరముల వయస్సు కలిగిన బాలురు లేదా బాలికకు తల్లి తండ్రి లేదా సంరక్షకునిగావున్న వ్యక్తి తనబిడ్డ లేదా సంరక్షణాపాత్రుడు తన సంరక్షణలోని విద్యార్థులకు అవకాశములు కల్పించవలెను.',
        ],
      },
      {
        group: 'ఉచిత నిర్బంధ ప్రాథమిక విద్యాహక్కు చట్టం RTE, 2009',
        items: [
          '6 నుండి 14 సంవత్సరముల పిల్లలందరికి ఉచిత నిర్బంధ ఎలిమెంటరీ విద్యనందించడానికి ఉద్దేశించబడినది. ఇది ఏప్రిల్ 1, 2010 నుండి అమల్లోకి వచ్చింది.',
          'పిల్లలందరికి అందుబాటులో పాఠశాలలను ఏర్పాటుచేయాలి మరియు మౌలిక వసతులు కల్పించాలి.',
          'పిల్లలందరిని వయస్సుకు తగిన తరగతిలో చేర్పించాలి; ప్రత్యేక శిక్షణకు అవకాశం ఇవ్వాలి.',
          'ప్రత్యేక అవసరాలు కల్గిన పిల్లలకు సాధారణ పిల్లలతోపాటు విద్యకొనసాగించడానికి అవకాశాలు ఏర్పాటు చేయాలి.',
          'బడిలో చేర్చుకోడానికి ఎలాంటి పరీక్షలు నిర్వహించరాదు; ఎటువంటి రుసుము, ఛార్జీలు వసూలు చేయరాదు.',
          'బడిలో చేరిన పిల్లల పేరు తీసివేయడం, అదే తరగతిలో కొనసాగించడం చేయరాదు.',
          'పిల్లల్ని శారీరకంగా, మానసికంగా హింసించరాదు; ప్రవేశాన్ని నిరాకరించరాదు.',
          'తగిన అర్హతలున్న వారిని మాత్రమే ఉపాధ్యాయులుగా నియమించాలి.',
          'పిల్లలు నిర్దేశించిన సామర్థ్యాలు సాధించేలా బోధనాభ్యసనం, మూల్యాంకనం ఉండాలి.',
          'ఎలిమెంటరీ విద్య పూర్తయ్యేవరకు పిల్లలకు ఎలాంటి బోర్డు పరీక్షలు నిర్వహించరాదు.',
          'బలహీన వర్గాలకు, ప్రతికూల పరిస్థితులను ఎదుర్కొంటున్న పిల్లలు ఏ విధమైన వివక్షతకు గురికాకుండా చూడాలి.',
          'భయం, ఆందోళనకు గురిచేయని రీతిలో పిల్లల సర్వతోముఖాభివృద్ధికి తోడ్పడే పాఠ్యప్రణాళిక రూపొందించాలి.',
        ],
      },
    ],
  },
  {
    id: 'telugu-talli',
    label: 'మా తెలుగు తల్లి',
    emoji: '🪔',
    title: 'మా తెలుగు తల్లి',
    subtitle: 'రచన: శంకరంబాడి సుందరాచారి',
    image: '/images/textbook/front/tb_telugu_talli.jpg',
    speakLang: 'te-IN',
    verses: [
      {
        title: 'మా తెలుగు తల్లి (Maa Telugu Talli)',
        lang: 'te-IN',
        author: '— శంకరంబాడి సుందరాచారి',
        audioSrc: '/audio/telugu-thalli.mp3',
        lines: [
          'మా తెలుగు తల్లికి మల్లెపూదండ',
          'మా కన్నతల్లికి మంగళారతులు',
          'కడుపులో బంగారు కనుచూపులో కరుణ',
          'చిరునవ్వులో సిరులు దొరలించు మా తల్లి',
          'గలగలా గోదారి కదలిపోతుంటేను',
          'బిరబిరా కృష్ణమ్మ పరుగులిడుతుంటేను',
          'బంగారు పంటలే పండుతాయి',
          'మురిపాల ముత్యాలు దొరలుతాయి',
          'అమరావతీ నగర అపురూప శిల్పాలు',
          'త్యాగయ్య గొంతులో తారాడు నాదాలు',
          'తిక్కయ్య కలములో తియ్యందనాలు',
          'నిత్యమై, నిఖిలమై నిలిచియుండేదాక',
          'రుద్రమ్మ భుజశక్తీ, మల్లమ్మ పతిభక్తి',
          'తిమ్మరుసు ధీయుక్తి, కృష్ణరాయల కీర్తి',
          'మా చెవుల రింగుమని మారుమ్రోగేదాక',
          'నీ ఆటలే ఆడుతాం – నీ పాటలే పాడుతాం',
          'జై తెలుగు తల్లీ! జై తెలుగు తల్లీ! జై తెలుగు తల్లీ!',
        ],
      },
    ],
  },
  {
    id: 'songs',
    label: 'గీతాలు, ప్రతిజ్ఞ',
    emoji: '🇮🇳',
    title: 'వందేమాతరం · జాతీయ గీతం · ప్రతిజ్ఞ',
    subtitle: 'తెలుగు & English · పింగళి వెంకయ్య గారి రూపకల్పన',
    image: '/images/front/flag.jpg',
    secondaryImage: '/images/front/pingali.jpg',
    secondaryCaption:
      'పింగళి వెంకయ్య (1876 ఆగస్టు 2న కృష్ణా జిల్లాలోని భట్లపెనుమర్రులో జన్మించారు). 1921లో విజయవాడ కాంగ్రెస్ సమావేశంలో గాంధీజీకి జెండా నమూనాను సమర్పించి త్రివర్ణ పతాకాన్ని రూపొందించారు.',
    verses: [
      {
        title: 'వందేమాతరం (Telugu)',
        lang: 'te-IN',
        author: '— బంకించంద్ర ఛటర్జీ',
        audioSrc: '/audio/vande-mataram.mp3',
        lines: [
          'వందేమాతరం! సుజలాం సుఫలాం మలయజ శీతలాం,',
          'సస్యశ్యామలాం మాతరం! వందేమాతరం!',
          'శుభ్రజ్యోత్స్న పులకితయామినీం,',
          'ఫుల్ల కుసుమిత ద్రుమదల శోభినీం',
          'సుహాసినీం సుమధుర భాషిణీం,',
          'సుఖదాం వరదాం మాతరం! వందేమాతరం!',
        ],
      },
      {
        title: 'Vande Mataram (English)',
        lang: 'en-IN',
        author: '— Bankimchandra Chatterji',
        audioSrc: '/audio/vande-mataram.mp3',
        lines: [
          'Vande Mataram! Sujalam, suphalam, malayaja shitalam,',
          'Shasyashyamalam, Mataram! Vande Mataram!',
          'Shubhrajyotsna pulakitayaminim,',
          'Phullakusumita drumadala shobhinim,',
          'Suhasinim sumadhura bhashinim,',
          'Sukhadam varadam, Mataram! Vande Mataram, Vande Mataram!',
        ],
      },
      {
        title: 'జాతీయ గీతం (జనగణమన)',
        lang: 'te-IN',
        author: '— రవీంద్రనాథ్ ఠాగూర్',
        audioSrc: '/audio/jana-gana-mana.mp3',
        lines: [
          'జనగణమన అధినాయక జయహే! భారత భాగ్యవిధాతా!',
          'పంజాబ, సింధు, గుజరాత, మరాఠా, ద్రావిడ, ఉత్కళ, వంగ!',
          'వింధ్య, హిమాచల, యమునా, గంగా! ఉచ్ఛల జలధి తరంగ!',
          'తవ శుభనామే జాగే! తవ శుభ ఆశిష మాగే! గాహే తవ జయగాథా!',
          'జనగణ మంగళదాయక జయహే! భారత భాగ్య విధాతా!',
          'జయహే! జయహే! జయహే! జయ జయ జయ జయహే!!',
        ],
      },
      {
        title: 'Our National Anthem (English)',
        lang: 'en-IN',
        author: '— Rabindranath Tagore',
        audioSrc: '/audio/jana-gana-mana.mp3',
        lines: [
          'Jana-gana-mana-adhinayaka jaya he, Bharata-bhagya-vidhata',
          'Panjaba-Sindhu-Gujarata-Maratha, Dravida-Utkala-Banga',
          'Vindhya-Himachala-Yamuna-Ganga, uchchala-jaladhi-taranga',
          'Tava Subha name jage, tava subha asisa mage, gahe tava jaya-gatha.',
          'Jana-gana-mangala-dayaka jaya he, Bharata-bhagya-vidhata.',
          'Jaya he, Jaya he, Jaya he, jaya jaya jaya jaya he.',
        ],
      },
      {
        title: 'ప్రతిజ్ఞ (Telugu)',
        lang: 'te-IN',
        author: '— పైడిమర్రి వెంకట సుబ్బారావు',
        audioSrc: '/audio/pledge-telugu.mp3',
        lines: [
          '“భారతదేశం నా మాతృభూమి. భారతీయులందరూ నా సహోదరులు.',
          'నేను నా దేశాన్ని ప్రేమిస్తున్నాను. సుసంపన్నమైన, బహువిధమైన నా దేశ వారసత్వ సంపద నాకు గర్వకారణం.',
          'దీనికి అర్హత పొందడానికై సర్వదా నేను కృషి చేస్తాను.',
          'నా తల్లిదండ్రుల్ని, ఉపాధ్యాయుల్ని, పెద్దలందర్నీ గౌరవిస్తాను. ప్రతివారితోనూ మర్యాదగా నడుచుకొంటాను. జంతువులపట్ల దయతో ఉంటాను.',
          'నా దేశంపట్ల, నా ప్రజలపట్ల సేవానిరతితో ఉంటానని ప్రతిజ్ఞ చేస్తున్నాను.',
          'వారి శ్రేయోభివృద్ధే నా ఆనందానికి మూలం.”',
        ],
      },
      {
        title: 'National Pledge (English)',
        lang: 'en-IN',
        author: '— Pydimarri Venkata Subba Rao',
        audioSrc: '/audio/pledge-english.mp3',
        lines: [
          '“India is my country. All Indians are my brothers and sisters.',
          'I love my country and I am proud of its rich and varied heritage. I shall always strive to be worthy of it.',
          'I shall give my parents, teachers and all elders respect, and treat everyone with courtesy. I shall be kind to animals.',
          'To my country and my people, I pledge my devotion. In their well-being and prosperity alone lies my happiness.”',
        ],
      },
    ],
  },
  {
    id: 'gandhi',
    label: 'NEP & గాంధీజీ',
    emoji: '🕊️',
    title: 'NEP-2020 & NCF-FS 2022 · గాంధీజీ తలిస్మాన్',
    subtitle: 'భాషా విద్య దృక్పథం మరియు ఆత్మపరిశీలన సూత్రం',
    image: '/images/front/gandhi.jpg',
    speakLang: 'te-IN',
    paragraphs: [
      'ఈ 1వ తరగతి భాషా పాఠ్యపుస్తకం జాతీయ విద్యా విధానం NEP-2020, ప్రాథమిక దశకు సంబంధించిన NCF-FS-2022 మరియు NIPUN భారత్ మిషన్‌కు అనుగుణంగా రూపొందించబడింది. ఆటలు, కథలు, సంభాషణలు, పాటలు, చిత్రాలు మరియు దైనందిన అనుభవాల ద్వారా విద్యార్థి కేంద్రీకృత, ఆనందకరమైన, కృత్యాధారిత అభ్యసనం అందించబడుతుంది.',
      'గాంధీజీ తలిస్మాన్ (ఆత్మపరిశీలన సూత్రం): “నేను మీకు ఒక తలిస్మాన్ ఇస్తాను. మీరు ఎప్పుడైనా సందిగ్ధంలో ఉన్నప్పుడు లేదా మీ స్వార్థం అధికమైనప్పుడు మీరు చూసిన అత్యంత పేదవాడు, అత్యంత బలహీనుడైన వ్యక్తి ముఖాన్ని గుర్తు చేసుకొని, మీరు తీసుకొనే నిర్ణయం ఆ వ్యక్తికి ఏమైనా ఉపయోగపడుతుందా? తన జీవితంపై నియంత్రణ పొందే అవకాశం కలుగుతుందా? అని మిమ్మల్ని మీరే ప్రశ్నించుకోండి. అప్పుడు మీ సందేహాలు తీరిపోతాయి, స్వార్థం కరిగిపోతుంది.”',
    ],
  },
  {
    id: 'domains',
    label: '5 రంగాలు',
    emoji: '🌈',
    title: 'సమగ్రాభివృద్ధి – ఐదు రంగాలు',
    subtitle: 'Holistic Development of Class 1 Learners',
    speakLang: 'te-IN',
    bullets: [
      {
        heading: '1. శారీరక అభివృద్ధి (Physical Development)',
        text: 'శారీరక చలనాలు, బలం, సమతుల్యత, చేతి–కంటి సమన్వయం. ఉదా: గీతలు గీయడం, రంగులు నింపడం, ఆటల ద్వారా దూకడం, పరిగెత్తడం. (Fine motor & Gross motor)',
      },
      {
        heading: '2. మేధోభివృద్ధి (Cognitive Development)',
        text: 'ఆలోచనా శక్తి, తర్కం, సమస్య పరిష్కారం. ఉదా: చిత్రాలను పరిశీలించి ప్రశ్నలకు సమాధానాలు చెప్పడం, సరిపోల్చడం, వర్గీకరణ చేయడం, ఆకారాలు గుర్తించడం.',
      },
      {
        heading: '3. సామాజిక భావోద్వేగ నైతిక అభివృద్ధి (Socio-Emotional & Ethical)',
        text: 'తమ భావాలను గుర్తించడం, ఇతరులతో కలిసి పనిచేయడం, విలువలు నేర్చుకోవడం. ఉదా: కథలు, జట్టు ఆటలు, రోల్‌ప్లే, స్నేహం, పంచుకోవడం.',
      },
      {
        heading: '4. భాషాభివృద్ధి (Language & Literacy Development)',
        text: 'వినడం, మాట్లాడడం, చదవడం, రాయడం నైపుణ్యాలు. ఉదా: కథలు వినడం, చెప్పడం, పదాలు చదవడం, వాక్యాలు రాయడం, పాటలు, పద్యాలు పాడడం.',
      },
      {
        heading: '5. సౌందర్యాత్మక సాంస్కృతిక అభివృద్ధి (Aesthetic & Cultural)',
        text: 'ప్రకృతిని ఆస్వాదించడం, సృజనాత్మకత, కళాత్మక భావన. ఉదా: చిత్రలేఖనం, రంగుల పని, పాటలు, నృత్యం, నాటికలు, మట్టితో బొమ్మలు.',
      },
    ],
  },
  {
    id: 'nipun',
    label: 'NIPUN లక్ష్యాలు',
    emoji: '🎯',
    title: 'NIPUN Lakshyas — 1వ తరగతి (తెలుగు)',
    subtitle: 'పునాది అక్షరాస్యత మరియు సంఖ్యా జ్ఞానం',
    image: '/images/textbook/front/tb_nipun_kids.jpg',
    groupedBullets: [
      {
        group: 'మౌఖిక వ్యక్తీకరణ',
        items: [
          'తోటి పిల్లలతో, ఉపాధ్యాయులతో తన అవసరాలు మరియు పరిసరాల గురించి మాట్లాడటం మరియు ప్రశ్నలు అడగడం.',
          'గేయాలను/పద్యాలను/కవితలను/పాటలను అర్థం చేసుకొని అభినయంతో పాడతారు.',
          'తరగతి గదిలో, పాఠశాల ప్రాంగణంలో ముద్రిత పదాలు మరియు చిత్రాల గురించి మాట్లాడగలరు.',
          'చిత్రాల ఆధారంగా కథలను చదివే ప్రయత్నం చేస్తారు.',
        ],
      },
      {
        group: 'చదవడం',
        items: [
          'అక్షరాన్ని, అక్షర శబ్దాన్ని గుర్తిస్తారు.',
          'రెండు నుండి మూడు అక్షరాలు గల సరళ పదాలను చదువుతారు.',
          'అక్షరాన్ని దాని శబ్దాన్ని ఉపయోగించి కొత్త పదాలను చదవగలరు.',
          'కథ చెప్పే కార్యక్రమంలో చురుకుగా పాల్గొని ప్రశ్నలకు సమాధానాలు ఇవ్వగలరు.',
          'తరచుగా వచ్చే ప్రాస పదాలను గుర్తిస్తారు.',
        ],
      },
      {
        group: 'రాయడం',
        items: [
          'గుర్తించిన అక్షరాలతో పదాలను తయారు చేస్తారు/రాస్తారు.',
          'చిత్రాలను గీయడం, రంగులు వేయడం ద్వారా స్వీయ వ్యక్తీకరణ చేస్తారు.',
          'గుర్తించిన అక్షరాలను పెన్సిల్ పట్టుకొని రాస్తారు.',
          'తన పేరు గుర్తించి రాస్తారు.',
        ],
      },
    ],
  },
  {
    id: 'goals',
    label: 'లక్ష్యాలు (CG)',
    emoji: '🧭',
    title: 'పాఠ్య ప్రణాళిక లక్ష్యాలు (Curricular Goals)',
    subtitle: 'CG 9 · CG 10 · CG 12 మరియు సామర్థ్యాలు',
    groupedBullets: [
      {
        group: 'CG 9 — సంభాషణ నైపుణ్యాలు (ఇంటి భాష / పాఠశాల భాష)',
        items: [
          'C 9.1: శ్రద్ధగా వినడం మరియు అర్థం చేసుకోవడం.',
          'C 9.2: సరళమైన పాటలు మరియు పద్యాలను స్వయంగా సృష్టించడం.',
          'C 9.3: సరళంగా మరియు అర్థవంతంగా సంభాషించడం.',
          'C 9.4: సంక్షిప్తమైన మౌఖిక సూచనలను అర్థం చేసుకొని చెప్పడం.',
          'C 9.5: చెప్పిన లేదా చదివి వినిపించిన కథను అర్థం చేసుకోవడం.',
          'C 9.6: స్పష్టమైన కథాక్రమంతో చిన్న కథలను చెప్పడం.',
          'C 9.7: రోజువారీ అవసరాలకు సరిపడే పదజాలాన్ని ఉపయోగించడం.',
        ],
      },
      {
        group: 'CG 10 — మాతృభాషలో చదవడం మరియు రాయడం',
        items: [
          'C 10.1: వివిధ రకాల పిల్లల పుస్తకాలను చదవాలనే ఆసక్తి చూపడం.',
          'C 10.2: పుస్తక నిర్మాణం, ముద్రణ దిశ, విరామ చిహ్నాలను గుర్తించడం.',
          'C 10.3: అక్షరాలను మరియు వాటి ధ్వనులను గుర్తించడం.',
          'C 10.4: ధ్వనులు లేదా అక్షరాలను కలిపి, విడదీసి సరళ పదాలను చదవడం.',
          'C 10.5: చిన్న వాక్యాలు మరియు పాఠ్యాంశాలను అర్థంతో చదవడం.',
          'C 10.6: అక్షరాలను సరైన ఆకారంలో వ్రాసి, సరళమైన పదాలను వ్రాయడం.',
          'C 10.7: చిన్న వార్తలు, సూచనలు వంటి ఉపయోగకర పాఠ్యాంశాలను అర్థం చేసుకోవడం.',
          'C 10.8: పరిచయమైన అవసరాల కోసం చిన్న వాక్యాలు మరియు పేరాలు వ్రాయడం.',
          'C 10.9: ఆనందం మరియు సమాచారం కోసం వివిధ పుస్తకాలను ఎంపిక చేసుకొని చదవడం.',
        ],
      },
      {
        group: 'CG 12 — దృశ్య మరియు ప్రదర్శనా కళలు',
        items: [
          'C 12.1: వివిధ పదార్థాలతో రెండు మరియు మూడు కొలతల కళారూపాలను సృష్టించడం.',
          'C 12.2: స్వరం, శరీరం, స్థలం, వస్తువులను ఉపయోగించి సంగీతం, నాటకం, నృత్యం చేయడం.',
          'C 12.3: కళల ద్వారా ఆలోచనలు, భావాలను ఊహాశక్తితో వ్యక్తపరచడం.',
          'C 12.4: కళా కార్యకలాపాల్లో సహకారంతో పాల్గొనడం.',
          'C 12.5: స్థానిక సంస్కృతి, వారసత్వం మరియు వివిధ కళారూపాలను ఆస్వాదించడం.',
        ],
      },
    ],
  },
  {
    id: 'competencies',
    label: 'సామర్థ్యాలు',
    emoji: '✅',
    title: 'సాధించవలసిన సామర్థ్యాలు',
    subtitle: 'వినండి–మాట్లాడండి · చదవండి · రాయండి · సృజనాత్మకత',
    groupedBullets: [
      {
        group: 'I. వినండి – మాట్లాడండి',
        items: [
          'పరిచితమైన కథలు, పాటలు, సంభాషణలు విని అర్థం చేసుకోవాలి.',
          'విన్న అంశం గురించి ఎవరు? ఏమిటి? ఎక్కడ? వంటి ప్రశ్నలకు సమాధానాలు ఇవ్వగలగాలి.',
          'సూచనలు విని అర్థం చేసుకొని ఆ ప్రకారం చేయగలగాలి.',
          'అక్షరాల మధ్య ధ్వని భేదాలను గుర్తించగలగాలి.',
          'తెలిసిన, చూసిన వాటి గురించి స్వేచ్ఛగా మాట్లాడగలగాలి.',
          'చిత్రాల ఆధారంగా ఎవరున్నారు? ఏం జరుగుతోంది? వంటి అంశాలు చెప్పగలగాలి.',
          'వర్ణమాల, సరళపదాలను, గుణింతాలను స్పష్టంగా పలకగలగాలి.',
        ],
      },
      {
        group: 'II. చదవండి',
        items: [
          'గేయాలు, పాటలు వంటి వాటిలో వాక్యాలను గుర్తించగలగాలి.',
          'గుణింత గుర్తులు, పదాలను వాటిలోని అక్షరాలను గుర్తించగలగాలి.',
          'పదాలలోని అక్షరాలను వర్ణమాల చార్టులో గుర్తించగలగాలి.',
          'సరళపదాలు, గుణింతాలను, సరళ వాక్యాలను తప్పుల్లేకుండా చదవగలగాలి.',
          'చదువుతున్న పదాలలో అక్షరాలను గుర్తించి గళ్ళలో రాయగలగాలి.',
          'చిత్రాలతో పదాలను జతచేయగలగాలి.',
        ],
      },
      {
        group: 'III. రాయండి',
        items: [
          'అక్షరాలను తప్పుల్లేకుండా, అందంగా రాయగలగాలి.',
          'నేర్చుకున్న అక్షరాలను ఉపయోగించి సొంతంగా పదాలను రాయగలగాలి.',
          'వర్ణమాల ఆధారంగా సరళపదాలు, పట్టికల ఆధారంగా నూతన పదజాలాన్ని రాయగలగాలి.',
          'ఉక్తలేఖనం రాయగలగాలి.',
        ],
      },
      {
        group: 'IV. సృజనాత్మకత',
        items: [
          'గేయాలను అభినయంతో పాడగలగాలి.',
          'చిత్రాలు గీసి, రంగులు వేసి పదాలు రాయగలగాలి.',
          'సూచనలకు తగిన విధంగా అభినయం చేయగలగాలి.',
        ],
      },
    ],
  },
  {
    id: 'padyalu',
    label: 'పద్యరత్నాలు',
    emoji: '🎶',
    title: 'పద్యరత్నాలు (పద్యం పాడుదాం)',
    subtitle: 'తెలుగు లోగిలి – 1 · పుటలు 53–54 · నైతిక విలువలు',
    speakLang: 'te-IN',
    verses: [
      {
        title: '1. అమ్మ నాన్న',
        lang: 'te-IN',
        lines: [
          'అమ్మ అనెడి పిలుపు అమృతము వలెనుండు',
          'నాన్న యనెడి పిలుపు వెన్న సమము',
          'అమ్మ నాన్న పిలుపు లాప్యాయతల్ పెంచు',
          'తెలిసి మెలగ మేలు తెలుగు బాల.',
        ],
      },
      {
        title: '2. చెట్టు నీడ',
        lang: 'te-IN',
        lines: [
          'చెట్టు నీడనిచ్చి సేదదీర్చుచునుండు',
          'ఫలములిచ్చి చెట్టు బలము పెంచు',
          'చెట్లు పెంచినపుడు చిక్కులు దీరురా',
          'తెలిసి మెలగ మేలు తెలుగు బాల.',
        ],
      },
      {
        title: '3. అక్క, బావ, మామ',
        lang: 'te-IN',
        lines: [
          'అక్క, బావ, మామ అన్నయను పిలుపు',
          'ప్రేమ రసము నింపు పెల్లుగాను',
          'తల్లిబాసమనల తనియింపచేయును',
          'తెలిసి మెలగ మేలు తెలుగు బాల.',
        ],
      },
      {
        title: '4. చదువు మీద శ్రద్ధ',
        lang: 'te-IN',
        lines: [
          'చదువు మీద శ్రద్ధ చక్కగా చూపింప',
          'మేధ పెరుగుచుండు మేటిగాను',
          'చదువు కీర్తినిచ్చు సౌభాగ్యమొసగును',
          'తెలిసి మెలగ మేలు తెలుగు బాల.',
        ],
      },
    ],
    gallery: [
      {image: '/images/textbook/telugu/back/poem_parents.jpg', caption: 'అమ్మ నాన్న (పుట 53)'},
      {image: '/images/textbook/telugu/back/poem_tree.jpg', caption: 'చెట్టు నీడనిచ్చి (పుట 53)'},
      {image: '/images/textbook/telugu/back/poem_family.jpg', caption: 'అక్క, బావ, మామ (పుట 54)'},
      {image: '/images/textbook/telugu/back/poem_study.jpg', caption: 'చదువు మీద శ్రద్ధ (పుట 54)'},
    ],
  },
  {
    id: 'sookthulu',
    label: 'సూక్తులు & అంకెలు',
    emoji: '🌟',
    title: 'సూక్తులు · తెలుగు అంకెలు (11–20)',
    subtitle: 'తెలుగు లోగిలి – 1 · పుట 55',
    speakLang: 'te-IN',
    groupedBullets: [
      {
        group: 'సూక్తులు (12 నైతిక వాక్యాలు)',
        items: [
          '❖ అమ్మ మాట అమృతపు మూట.',
          '❖ సమయాన్ని పాటిస్తే విజయం నీదే.',
          '❖ విద్య మనిషి నుంచి వేరు చేయలేని సంపద.',
          '❖ వినయం విద్యార్థికి అపూర్వమైన ఆభరణం.',
          '❖ పట్టుదల ఉంటే దేనినైనా సాధించవచ్చు.',
          '❖ వాయిదా వేయడం అంటే విజయాన్ని రేపటికి నెట్టి వేయడమే.',
          '❖ నీ శ్రమే నిన్ను అదృష్టవంతుడిని చేస్తుంది.',
          '❖ సహాయం పొందినప్పుడు ధన్యవాదాలు తప్పక చెప్పాలి.',
          '❖ శ్రద్ధగా చదువుదాం – విజ్ఞానాన్ని పెంచుకుందాం.',
          '❖ చేయి చేయి కలుపుదాం – చదువులో ముందుకు సాగుదాం.',
          '❖ ప్రకృతిని ప్రేమిద్దాం – పచ్చదనాన్ని పెంచుదాం.',
          '❖ మంచి విద్యార్థి – దేశానికి మంచి పౌరుడు కాగలడు.',
        ],
      },
      {
        group: 'తెలుగు అంకెలను నేర్చుకుందాం (11–20)',
        items: [
          '11 — ౧౧ · 12 — ౧౨ · 13 — ౧౩ · 14 — ౧౪ · 15 — ౧౫',
          '16 — ౧౬ · 17 — ౧౭ · 18 — ౧౮ · 19 — ౧౯ · 20 — ౨౦',
        ],
      },
    ],
  },
  {
    id: 'gunintalu',
    label: 'గుణింతాల పట్టిక',
    emoji: '🔤',
    title: 'గుణింతాల పట్టికలు (క – ఱ)',
    subtitle: 'తెలుగు లోగిలి – 1 · పుటలు 56–57',
    paragraphs: [
      'అ ఆ ఇ ఈ ఉ ఊ ఋ ౠ ఎ ఏ ఐ ఒ ఓ ఔ అం అః — గుర్తులు: ✓ ా ి ీ ు ూ ృ ౄ ె ే ై ొ ో ౌ ం ః',
      'ఈ రెండు పట్టికలను గట్టిగా పలికి, ప్రతి హల్లుతో గుణింతాలు సాధన చేయండి.',
    ],
    gallery: [
      {image: '/images/textbook/telugu/back/gunintalu_1.jpg', caption: 'గుణింతాలు: క – ధ (పుట 56)'},
      {image: '/images/textbook/telugu/back/gunintalu_2.jpg', caption: 'గుణింతాలు: న – ఱ (పుట 57)'},
    ],
  },
  {
    id: 'mindmap-te',
    label: 'భావనాపటం',
    emoji: '🧠',
    title: 'భావనాపటం — 1వ తరగతి తెలుగు సమగ్ర సమీక్ష',
    subtitle: 'తెలుగు లోగిలి – 1 · పుట 58',
    image: '/images/textbook/telugu/back/mindmap_telugu.jpg',
    groupedBullets: [
      {
        group: '1. మౌఖిక భాష – వినే నైపుణ్యం',
        items: [
          'సరళమైన పాటలు, గేయాలు (రైమ్స్), చిన్న కథలను ఆసక్తితో వినగలరు.',
          'ఒకటి – రెండు మౌఖిక సూచనలను అనుసరించగలరు.',
          'పరిచయమైన పదాలతో అర్థవంతమైన సంభాషణ.',
          'తమ ప్రాథమిక అవసరాలు, భావాలు, అనుభవాలను మౌఖికంగా వ్యక్తపరచగలరు.',
        ],
      },
      {
        group: '2. సృజనాత్మకత వ్యక్తీకరణ (పాటలు, గేయాలు, కళలు)',
        items: [
          'పాటలు, గేయాలు, పద్యాలను ఆస్వాదించి అభినందించగలరు.',
          'తెలిసిన పదాలతో సరళమైన పాటలు/గేయాలను సృష్టించగలరు.',
          'చిత్రలేఖనం, రంగులద్దడం, పాత్రధారణ (రోల్ ప్లే) ద్వారా భావాలను వ్యక్తపరచగలరు.',
        ],
      },
      {
        group: '3. పఠనా సంసిద్ధత',
        items: [
          'అక్షరమాలలో అక్షరాలను గుర్తించగలరు.',
          'పుస్తకం అంటే ఏమిటి? ముద్రణ దిశ (ఎడమ నుండి కుడి వైపుకు చదవడం), పదాల మధ్య ఖాళీ అర్థం చేసుకుంటారు.',
          'ధ్వనుల మీద అవగాహన, ధ్వనులను గుర్తించడం, ధ్వనులను కలిపి సరళమైన పదాలు చదవడం.',
        ],
      },
      {
        group: '4. ప్రారంభ పఠనం',
        items: [
          'సరళమైన పదాలు మరియు చిన్న వాక్యాలను చదవగలరు.',
          'క్రమంగా ఆత్మవిశ్వాసంతో ధారాళంగా చదవగలరు.',
          'చిన్న కథలోని పాత్రలను గుర్తించగలరు.',
        ],
      },
      {
        group: '5. ప్రారంభ రచనా నైపుణ్యం',
        items: [
          'అక్షరాలు/అక్షరమాల సరిగ్గా రాయగలరు. పరిచయమైన పదాలు మరియు చిన్న వాక్యాలు రాయగలరు.',
          'భావాన్ని వ్యక్తపరిచేందుకు చిత్రాలు గీసి వాటికి పేర్లు (లేబుల్స్) పెట్టగలరు.',
        ],
      },
      {
        group: '6. భాష పట్ల దృక్పథం',
        items: [
          'పుస్తకాలు మరియు ముద్రిత పదాల పట్ల ఆసక్తి చూపుతారు.',
          'కథలు, పాటలు వినడాన్ని ఆనందంగా భావిస్తారు.',
          'స్వతంత్రంగా చదవడానికి ప్రయత్నిస్తారు.',
          'రోజువారీ సంభాషణలకు సరిపడే పదజాలాన్ని ఉపయోగించగలరు.',
        ],
      },
    ],
  },
  {
    id: 'en-index',
    label: 'Blossoms Index',
    emoji: '📑',
    title: 'Blossoms-1 English Reader — Semester 2 Contents',
    subtitle: 'Pages 59–128 · Tap TB or WB to open any unit',
    speakLang: 'en-IN',
    indexRows: [
      {sno: '3.1', title: 'Numbers', focus: 'Unit 3: Numbers and Colours', month: 'November', page: '63–73', lessonId: 'en-u3-1'},
      {sno: '3.2', title: 'Colours', focus: 'Unit 3: Numbers and Colours', month: 'November', page: '74–81', lessonId: 'en-u3-2'},
      {sno: '4.1', title: 'Fruits', focus: 'Unit 4: Healthy Eating', month: 'December', page: '82–88', lessonId: 'en-u4-1'},
      {sno: '4.2', title: 'Vegetables', focus: 'Unit 4: Healthy Eating', month: 'December', page: '89–94', lessonId: 'en-u4-2'},
      {sno: '5.1', title: 'Animals Around Us', focus: 'Unit 5: My Surroundings', month: 'December', page: '95–101', lessonId: 'en-u5-1'},
      {sno: '5.2', title: 'Birds', focus: 'Unit 5: My Surroundings', month: 'January', page: '102–109', lessonId: 'en-u5-2'},
      {sno: '6.1', title: 'Days of the Week', focus: 'Unit 6: Calendar', month: 'February', page: '110–117', lessonId: 'en-u6-1'},
      {sno: '6.2', title: 'Seasons and Months', focus: 'Unit 6: Calendar', month: 'February', page: '118–127', lessonId: 'en-u6-2'},
      {sno: '◆', title: 'Revision & Mind Map', focus: 'Mar & Apr', page: '128'},
    ],
    indexNote: 'Teacher Corner (V2H9E4) · Student Corner (A6C7S3) — Units are linked interactively as each part is added.',
  },
  {
    id: 'en-nipun',
    label: 'English NIPUN & NEP',
    emoji: '🎯',
    title: 'English NIPUN Lakshyas · NEP-2020 · Five Domains',
    subtitle: 'Blossoms-1 English Reader · Pages 60–62',
    speakLang: 'en-IN',
    paragraphs: [
      'This Grade 1 Language textbook has been developed in alignment with the vision of the National Education Policy (NEP) 2020, NCF-FS 2022, and the NIPUN Bharat Mission, adopting a child-centred, joyful, and activity-based approach through play, stories, conversations, songs, pictures, and real-life experiences.',
    ],
    groupedBullets: [
      {
        group: 'Oral Language (Class 1 English NIPUN Lakshyas)',
        items: [
          'Talks to friends and teachers.',
          'Recites rhymes/poems, songs with understanding and action.',
          'Converses and asks questions with friends and class teacher about her needs, familiar persons and surroundings.',
          'Talks about the print available in the classroom, school premises and surroundings.',
        ],
      },
      {
        group: 'Reading',
        items: [
          'Looks at books and attempts reading the story with the help of pictures.',
          'Begins to point out and recognize some familiar repeated/rhyming words.',
          'Recognises and corresponding sounds.',
          'Reads simple words comprising of at least 2 to 3 alphabets.',
          'Participates during read aloud/story telling session in an active way and answers questions; acts out familiar story with props and puppets.',
        ],
      },
      {
        group: 'Writing',
        items: [
          'Uses sound symbol correspondence to read textbook words.',
          'Begins to form words with recognizable letters.',
          'Scribbles/draws and paints for self-expression.',
          'Uses a pencil and holds it properly to form recognizable letters.',
          'Recognizes and writes his/her own name.',
        ],
      },
      {
        group: 'CG-9 & CG-11 Competencies (Blossoms-1)',
        items: [
          'C-9.1 Listens to and appreciates simple songs, rhymes, and poems.',
          'C-9.2 Creates simple songs and poems on their own.',
          'C-9.3 Converses fluently and can hold a meaningful conversation.',
          'C-9.4 Understands oral instructions for a complex task and gives clear oral instructions.',
          'C-9.5 Comprehends narrated/read-out stories and identifies characters, storyline and author message.',
          'C-9.6 Narrates short stories with clear plot and characters.',
          'C-9.7 Knows and uses enough words to carry out day-to-day interactions effectively.',
          'C-11.1 Develops phonological awareness; blends and segments phonemes/syllables into words.',
          'C-11.2 Recognises most frequently occurring letters (forms of akshara) and reads/writes simple words and sentences.',
        ],
      },
      {
        group: 'Holistic Development of Children — Five Domains (Page 62)',
        items: [
          '1. Physical Development: Cutting, pasting, colouring, drawing, collage, tracing letters, jumping, running, balance.',
          '2. Socio-Emotional and Ethical Development: Group collage, role play based on stories, talking about family, friends and feelings.',
          '3. Cognitive Development: Observing pictures and answering questions, matching words with pictures, identifying objects on a nature walk.',
          '4. Language and Literacy Development: Story listening and retelling, reading simple words and sentences, singing rhymes and songs.',
          '5. Aesthetic and Cultural Development: Drawing and colouring, nature walk identifying colours, creative collage using natural materials.',
        ],
      },
    ],
  },
  {
    id: 'en-mindmap',
    label: 'Language Mind Map',
    emoji: '🧠',
    title: 'Mind Map — Language Development (Page 128)',
    subtitle: 'Blossoms-1 English Reader · Complete Summary of All 6 Areas',
    image: '/images/textbook/english/back/en_mindmap.jpg',
    speakLang: 'en-IN',
    groupedBullets: [
      {
        group: '1. Oral Language & Listening',
        items: [
          'Listening to songs, rhymes, short stories',
          'Following simple 1–2 step instructions',
          'Talking using familiar words',
          'Expressing needs, feelings, experiences',
        ],
      },
      {
        group: '2. Foundational Reading Readiness',
        items: [
          'Recognising letters / aksharas',
          'Understanding: what a book is, direction of print, space between words',
          'Phonological awareness: identifying sounds, blending sounds into words',
        ],
      },
      {
        group: '3. Early Writing',
        items: [
          'Writing letters / aksharas correctly',
          'Writing familiar words and sentences',
          'Drawing and labeling pictures',
        ],
      },
      {
        group: '4. Creative Expression (Songs, Rhymes, Art)',
        items: [
          'Enjoying songs, rhymes, poems',
          'Making simple songs / rhymes',
          'Expressing feelings through: Drawing, Colouring, Actions, Role-play',
        ],
      },
      {
        group: '5. Early Reading',
        items: [
          'Reading simple words',
          'Reading short sentences',
          'Reading aloud with confidence',
          'Identifying characters in short stories',
        ],
      },
      {
        group: '6. Attitude towards Language',
        items: [
          'Interest in books and print',
          'Enjoying stories and rhymes',
          'Trying to read independently',
        ],
      },
    ],
  },
  {
    id: 'ma-index',
    label: 'Maths Contents',
    emoji: '🗂️',
    title: 'Maths Magic – 1 (గణితంతో గమ్మత్తు) — Semester 2',
    subtitle: 'Pages 129–282 · Tap any unit to open TB or WB',
    image: '/images/textbook/maths/front/ma_cover_art.jpg',
    speakLang: 'te-IN',
    indexRows: [
      {sno: '4.', title: 'Numbers (10 to 20) · సంఖ్యలు (10 నుండి 20)', focus: 'Unit 4', month: 'November / నవంబరు', page: '134–159', lessonId: 'ma-u4'},
      {sno: '5.', title: 'Numbers (21 to 100) · సంఖ్యలు (21 నుండి 100)', focus: 'Unit 5', month: 'December / డిసెంబర్', page: '160–207', lessonId: 'ma-u5'},
      {sno: '6.', title: 'Money · డబ్బు', focus: 'Unit 6', month: 'January / జనవరి', page: '208–221', lessonId: 'ma-u6'},
      {sno: '7.', title: 'Let us Measure · మనం కొలుద్దాం', focus: 'Unit 7', month: 'February / ఫిబ్రవరి', page: '222–237', lessonId: 'ma-u7'},
      {sno: '8.', title: 'Time · కాలం', focus: 'Unit 8', month: 'February / ఫిబ్రవరి', page: '238–255', lessonId: 'ma-u8'},
      {sno: '9.', title: 'Shapes around us · మన చుట్టూ ఉన్న ఆకారాలు', focus: 'Unit 9', month: 'March / మార్చి', page: '256–281', lessonId: 'ma-u9'},
      {sno: '◆', title: 'Mind Map', focus: 'Summary', page: '282'},
    ],
    indexNote: 'Teacher corner (T1S8X7) · Student corner (Y6V5J1). Bilingual English & Telugu pages are combined seamlessly in each unit.',
  },
  {
    id: 'ma-nipun',
    label: 'Maths NIPUN & NEP',
    emoji: '🎯',
    title: 'Maths Magic — NEP-2020 · CG-7/CG-8 · NIPUN Lakshyas',
    subtitle: 'Pages 130–132 · Cognitive Development & Bilingual Foundational Numeracy',
    speakLang: 'en-IN',
    paragraphs: [
      'According to NEP 2020 and NCF-FS 2022, Mathematics learning in Classes 1 and 2 builds a strong foundation through daily-life experiences, numbers, shapes, patterns, space, measurement, problem-solving, reasoning, visualisation, and joyful activity-based learning.',
      'జాతీయ విద్యా విధానం – 2020 మరియు NCF-FS 2022 ప్రకారం 1 మరియు 2 తరగతుల్లో గణిత అభ్యసన పిల్లలకు బలమైన పునాది వేయడంలో చాలా ముఖ్యమైనది. సంఖ్యలు, ఆకారాలు, నమూనాలు, స్థలం, కొలతలు వంటి భావనలను సరళం నుండి క్లిష్టం దాకా ఆనందంగా, కృత్యాల ద్వారా నేర్పాలి.',
    ],
    groupedBullets: [
      {
        group: 'CG-7: Observation & Logical Thinking (Page 131)',
        items: [
          'C-7.1 Observes and understands different categories of objects and relationships between them.',
          'C-7.2 Observes and understands cause and effect relationships in nature.',
          'C-7.3 Uses appropriate tools and technology in daily-life situations and for learning.',
        ],
      },
      {
        group: 'CG-8: Mathematical Understanding (Page 131)',
        items: [
          'C-8.1 Sorts objects into groups and sub-groups based on more than one property.',
          'C-8.2 Identifies and extends simple patterns in surroundings, shapes, and numbers.',
          'C-8.3 Counts up to 99 both forwards and backwards and in groups of 10s and 20s.',
          'C-8.4 Arranges numbers up to 99 in ascending and descending order.',
          'C-8.5 Recognises and uses numerals to represent quantities up to 99 with decimal place value.',
          'C-8.6 Performs addition and subtraction of 2-digit numbers fluently.',
          'C-8.7 Recognises multiplication as repeated addition and division as equal sharing.',
          'C-8.8 Recognises basic geometric shapes and their observable properties.',
          'C-8.9 Performs simple measurements of length, weight and volume.',
          'C-8.10 Performs simple measurements of time in minutes, hours, days, weeks, and months.',
          'C-8.11 Performs simple transactions using money up to ₹100.',
          'C-8.12 Develops adequate vocabulary for quantities, shapes, space, and measurements.',
          'C-8.13 Formulates and solves simple mathematical problems.',
        ],
      },
      {
        group: 'Class 1 Maths NIPUN Lakshyas — సంఖ్యాజ్ఞానం (Page 132)',
        items: [
          'Counts objects and correlates numerals up to 9 (9 వరకు ఉన్న వస్తువులను లెక్కించి అంకెలతో సరి పోల్చగలరు).',
          'Recognizes, reads and writes numerals up to 9 (సంఖ్యలను 9 వరకు గుర్తించి, చదవగలరు, రాయగలరు).',
          'Identifies and copies/draws simple patterns (చిన్నచిన్న నమూనాలను గుర్తించి గీయగలరు).',
          'Compares two groups using more than / less than / equal to (ఎక్కువ, తక్కువ, సమానం పోల్చగలరు).',
          'Arranges numbers/objects/shapes/events in sequence (వరుసక్రమంలో ఉంచగలరు).',
          'Classifies objects based on observable characteristics (లక్షణాల ఆధారంగా వర్గీకరించగలరు).',
          'Uses comparative words: longer/longest, taller/tallest, shorter/shortest, heavier/lighter.',
          'Counts objects and develops number sense up to 20 (20 వరకు సంఖ్యా భావన).',
          'Identifies and extends simple patterns in surroundings, shapes, and numbers.',
          'Uses addition and subtraction of numbers up to 9 (sum not exceeding 20) in daily life.',
          'Estimates length using non-standard units (hand span, footstep, fingers) & capacity (cup, spoon, mug).',
          'Identifies Indian currency notes and coins up to INR 20 (రూ. 20 వరకు కరెన్సీని గుర్తించడం).',
        ],
      },
    ],
  },
  {
    id: 'ma-mindmap',
    label: 'Maths Mind Map',
    emoji: '🧠',
    title: 'Mind Map — Class 1 Maths Magic Semester 2 (Page 282)',
    subtitle: 'Complete visual summary of Chapters 4–9, Domains & CG-8',
    image: '/images/textbook/maths/back/ma_mindmap.jpg',
    speakLang: 'en-IN',
    groupedBullets: [
      {
        group: 'CG-8: Mathematical Understanding (Semester 2 Chapters)',
        items: [
          'Chapter 4 — Numbers (10 to 20): Count, separate, equal/before/between/after, bigger & smaller.',
          'Chapter 5 — Numbers (21 to 100): Count to 100, tens & ones, add up to 20, subtract up to 9.',
          'Chapter 6 — Money: Identify paise/rupees (coins & notes), apply money to buy, tender up to ₹20.',
          'Chapter 7 — Measurements: Nonstandard units, heavier/lighter, more/less, estimate length/weight/volume.',
          'Chapter 8 — Time: Day & night, morning/afternoon/evening/night, daily sequence, days of a week.',
          'Chapter 9 — Shapes Around Us: Identify shapes, relate to real-life objects, give examples, patterns.',
        ],
      },
    ],
  },
];

