// Child-friendly personality stories, in the same order as the uploaded portraits.
export interface Personality {
  nameEn: string; nameTe: string; filename: string;
  storyTe: string; storyEn: string; lessonTe: string; lessonEn: string;
}
const entries: [string,string,string,string,string,string][] = [
  [
    "Swami Vivekananda",
    "స్వామి వివేకానందుడు",
    "చిన్న నరేంద్రుడు కొత్త విషయాలు తెలుసుకోవడానికి ఇష్టపడేవాడు. ఒక చెట్టుపై దెయ్యం ఉందని విన్నప్పుడు, భయపడకుండా నిజం తెలుసుకోవాలని అనుకున్నాడు.",
    "Young Narendra loved learning. When he heard a story about a ghost in a tree, he wanted to find out the truth.",
    "నిన్ను నువ్వు నమ్ము.",
    "Believe in yourself."
  ],
  [
    "Subhas Chandra Bose",
    "సుభాష్ చంద్రబోస్",
    "సుభాష్ చిన్నప్పటి నుంచే దేశాన్ని ప్రేమించేవారు. పెద్దయ్యాక భారతదేశ స్వాతంత్ర్యం కోసం ధైర్యంగా పనిచేశారు.",
    "Subhas loved his country from childhood. He worked bravely for India's freedom.",
    "దేశాన్ని ప్రేమించు.",
    "Care for your country."
  ],
  [
    "Bhagat Singh",
    "భగత్ సింగ్",
    "భగత్ సింగ్ చిన్నప్పటి నుంచే స్వేచ్ఛను కోరుకున్నారు. పుస్తకాలు చదువుతూ దేశం గురించి ఆలోచించేవారు.",
    "Bhagat Singh cared about freedom from a young age. He loved reading and thinking about his country.",
    "చదువు, ధైర్యంగా ఆలోచించు.",
    "Read and think bravely."
  ],
  [
    "Rani Lakshmibai",
    "రాణి లక్ష్మీబాయి",
    "మణికర్ణిక చిన్నప్పుడే గుర్రపు స్వారీ నేర్చుకున్నారు. తరువాత ఝాన్సీ రాణిగా ధైర్యానికి ప్రతీకగా నిలిచారు.",
    "Manikarnika learned horse riding as a child. As the queen of Jhansi, she became known for courage.",
    "ధైర్యంగా ఉండు.",
    "Be courageous."
  ],
  [
    "Mahatma Gandhi",
    "మహాత్మా గాంధీ",
    "చిన్న గాంధీ నిజం చెప్పడం ఎంత ముఖ్యమో నేర్చుకున్నారు. పెద్దయ్యాక సత్యం, అహింస మార్గంలో దేశ స్వాతంత్ర్యం కోసం పనిచేశారు.",
    "Young Gandhi learned the importance of truth. He worked for freedom through truth and nonviolence.",
    "నిజం చెప్పు, శాంతిని పాటించు.",
    "Tell the truth and choose peace."
  ],
  [
    "Sardar Patel",
    "సర్దార్ వల్లభభాయ్ పటేల్",
    "పటేల్ దేశ ప్రజలందరూ కలిసి ఉండాలని కోరుకున్నారు. స్వాతంత్ర్యం తరువాత సంస్థానాలను భారతదేశంలో కలపడంలో ముఖ్యమైన పాత్ర పోషించారు.",
    "Patel wanted people to stay united. He helped bring many princely states together in India.",
    "కలిసి ఉంటే బలం.",
    "Together we are stronger."
  ],
  [
    "B. R. Ambedkar",
    "డా. బి. ఆర్. అంబేద్కర్",
    "అంబేద్కర్ ఎన్నో కష్టాల మధ్య చదువుకున్నారు. అందరికీ సమాన హక్కులు ఉండాలని కృషి చేశారు. భారత రాజ్యాంగ నిర్మాణంలో కీలక పాత్ర పోషించారు.",
    "Ambedkar studied despite many difficulties. He worked for equality and helped frame India's Constitution.",
    "చదువు, అందరినీ సమానంగా చూడు.",
    "Learn and treat everyone equally."
  ],
  [
    "Alluri Sitarama Raju",
    "అల్లూరి సీతారామరాజు",
    "అల్లూరి అడవుల్లో నివసించే ప్రజల కష్టాలను తెలుసుకున్నారు. వారి హక్కుల కోసం ధైర్యంగా నిలబడ్డారు.",
    "Alluri learned about the difficulties of forest communities. He stood up for their rights.",
    "ఇతరుల కోసం నిలబడు.",
    "Stand up for others."
  ],
  [
    "Potti Sriramulu",
    "పొట్టి శ్రీరాములు",
    "శ్రీరాములు సేవ, సత్యం విలువలను పాటించారు. తెలుగు ప్రజల కోసం ప్రత్యేక రాష్ట్రం ఏర్పడాలని కృషి చేశారు.",
    "Sriramulu valued service and truth. He worked for a separate state for Telugu-speaking people.",
    "సేవాభావం పెంచుకో.",
    "Serve others."
  ],
  [
    "Rani Rudrama Devi",
    "రాణి రుద్రమదేవి",
    "రుద్రమదేవి కాకతీయ రాజ్యాన్ని పాలించారు. ఆమె ధైర్యంగా ప్రజల బాధ్యతను చేపట్టారు.",
    "Rudrama Devi ruled the Kakatiya kingdom. She took responsibility for her people with courage.",
    "బాధ్యతగా ఉండు.",
    "Be responsible."
  ],
  [
    "Tanguturi Prakasam",
    "టంగుటూరి ప్రకాశం పంతులు",
    "ప్రకాశం పంతులు న్యాయవాదిగా పనిచేశారు. స్వాతంత్ర్య ఉద్యమంలో ధైర్యంగా పాల్గొని ఆంధ్ర కేసరిగా పేరు పొందారు.",
    "Prakasam worked as a lawyer. His courage in the freedom movement earned him the name Andhra Kesari.",
    "న్యాయం కోసం నిలబడు.",
    "Stand for justice."
  ],
  [
    "Gurajada Apparao",
    "గురజాడ అప్పారావు",
    "గురజాడ ప్రజలకు అర్థమయ్యే భాషలో రచనలు చేశారు. మనుషుల మధ్య సమానత్వం, మంచితనం గురించి రాశారు.",
    "Gurajada wrote in language people could understand. His works encouraged equality and kindness.",
    "మనుషులను ప్రేమించు.",
    "Care for people."
  ],
  [
    "Kandukuri Veeresalingam",
    "కందుకూరి వీరేశలింగం",
    "వీరేశలింగం సమాజంలో మార్పు కోసం పనిచేశారు. బాలికల విద్యకు, మహిళల హక్కులకు మద్దతు ఇచ్చారు.",
    "Veeresalingam worked for social reform. He supported girls' education and women's rights.",
    "అందరికీ చదువు అందాలి.",
    "Everyone deserves education."
  ],
  [
    "Bapu and Ramana",
    "బాపు – రమణ",
    "బాపు బొమ్మలు గీశారు, రమణ కథలు రాశారు. చిన్ననాటి స్నేహితులైన వీరిద్దరూ కలిసి ఎన్నో అందమైన కథలు, సినిమాలు రూపొందించారు.",
    "Bapu drew pictures and Ramana wrote stories. The childhood friends worked together to create many memorable stories and films.",
    "స్నేహం, కలిసి పనిచేయడం గొప్పవి.",
    "Friendship and teamwork are special."
  ],
  [
    "Sarvepalli Radhakrishnan",
    "సర్వేపల్లి రాధాకృష్ణన్",
    "రాధాకృష్ణన్ గొప్ప ఉపాధ్యాయుడు. తరువాత భారత రాష్ట్రపతి అయ్యారు. ఆయన పుట్టినరోజును మనం ఉపాధ్యాయ దినోత్సవంగా జరుపుకుంటాం.",
    "Radhakrishnan was a teacher who later became President of India. We celebrate Teachers' Day on his birthday.",
    "గురువులను గౌరవించు.",
    "Respect your teachers."
  ],
  [
    "M. Visvesvaraya",
    "మోక్షగుండం విశ్వేశ్వరయ్య",
    "విశ్వేశ్వరయ్య గొప్ప ఇంజనీర్. నీటిని సద్వినియోగం చేసే నిర్మాణాల కోసం కృషి చేశారు.",
    "Visvesvaraya was an engineer. He worked on projects to manage water and help communities.",
    "క్రమశిక్షణతో పనిచేయి.",
    "Work with discipline."
  ],
  [
    "A. P. J. Abdul Kalam",
    "డా. ఏ.పి.జె. అబ్దుల్ కలాం",
    "కలాం చిన్నప్పుడు వార్తాపత్రికలు పంచుతూ చదువుకున్నారు. కష్టపడి చదివి శాస్త్రవేత్తగా, భారత రాష్ట్రపతిగా ఎదిగారు.",
    "Kalam delivered newspapers as a child while studying. He became a scientist and President of India.",
    "పెద్ద కలలు కను, కష్టపడి చదువు.",
    "Dream big and work hard."
  ],
  [
    "C. V. Raman",
    "సి. వి. రామన్",
    "రామన్ కాంతి ఎలా పనిచేస్తుందో తెలుసుకోవాలని పరిశోధించారు. ఆయన ఆవిష్కరణకు నోబెల్ బహుమతి లభించింది.",
    "Raman studied how light behaves. His discovery earned him a Nobel Prize.",
    "ప్రశ్నలు అడుగు.",
    "Ask questions."
  ],
  [
    "Srinivasa Ramanujan",
    "శ్రీనివాస రామానుజన్",
    "రామానుజన్‌కు చిన్నప్పటి నుంచే గణితం అంటే ఇష్టం. ఎన్నో కొత్త గణిత సూత్రాలను కనుగొన్నారు.",
    "Ramanujan loved mathematics from childhood. He discovered many new mathematical ideas.",
    "ఇష్టంతో నేర్చుకో.",
    "Learn with curiosity."
  ],
  [
    "Vikram Sarabhai",
    "విక్రమ్ సారాభాయ్",
    "సారాభాయ్‌కు ఆకాశం, అంతరిక్షం అంటే ఆసక్తి. భారతదేశంలో అంతరిక్ష పరిశోధన అభివృద్ధికి కృషి చేశారు.",
    "Sarabhai was interested in space. He helped develop India's space research.",
    "కొత్త విషయాలను అన్వేషించు.",
    "Explore new things."
  ],
  [
    "Homi Bhabha",
    "హోమీ భాభా",
    "భాభా భౌతిక శాస్త్రాన్ని ఎంతో ఇష్టపడ్డారు. భారతదేశంలో శాస్త్రీయ పరిశోధన సంస్థలను నిర్మించడంలో సహాయపడ్డారు.",
    "Bhabha loved physics. He helped build institutions for scientific research in India.",
    "విజ్ఞానాన్ని పెంచుకో.",
    "Value science."
  ],
  [
    "M. S. Swaminathan",
    "ఎం. ఎస్. స్వామినాథన్",
    "స్వామినాథన్ వ్యవసాయ శాస్త్రవేత్త. రైతులకు ఉపయోగపడే పంటల పరిశోధన ద్వారా ఆహార ఉత్పత్తి పెరగడానికి సహాయపడ్డారు.",
    "Swaminathan was an agricultural scientist. His research helped farmers grow more food.",
    "రైతులను గౌరవించు.",
    "Respect farmers."
  ],
  [
    "Janaki Ammal",
    "జానకి అమ్మాళ్",
    "జానకి అమ్మాళ్ మొక్కలను అధ్యయనం చేశారు. ఆమె పరిశోధన వృక్షశాస్త్రానికి ఎంతో ఉపయోగపడింది.",
    "Janaki Ammal studied plants. Her research made important contributions to botany.",
    "ప్రకృతిని తెలుసుకో.",
    "Learn about nature."
  ],
  [
    "Savitribai Phule",
    "సావిత్రిబాయి ఫూలే",
    "సావిత్రిబాయి బాలికలకు చదువు నేర్పారు. ఎన్నో అడ్డంకులు వచ్చినా విద్య కోసం పనిచేశారు.",
    "Savitribai taught girls and worked to make education available despite many obstacles.",
    "చదువును పంచుకో.",
    "Share knowledge."
  ],
  [
    "P. V. Sindhu",
    "పి. వి. సింధు",
    "సింధు చిన్నప్పటి నుంచే బ్యాడ్మింటన్ సాధన చేశారు. కష్టపడి ఆడి ఒలింపిక్ పతకాలు గెలుచుకున్నారు.",
    "Sindhu practised badminton from a young age. Her hard work helped her win Olympic medals.",
    "రోజూ సాధన చేయి.",
    "Practise every day."
  ],
  [
    "P. T. Usha",
    "పి. టి. ఉష",
    "ఉష పరుగులో ఎంతో సాధన చేశారు. భారతదేశానికి గర్వకారణమైన అథ్లెట్‌గా ఎదిగారు.",
    "Usha trained hard in running. She became a celebrated Indian athlete.",
    "పట్టుదలతో ముందుకు సాగు.",
    "Keep going."
  ],
  [
    "Mary Kom",
    "మేరీ కోమ్",
    "మేరీ కోమ్ క్రమంగా శిక్షణ తీసుకొని గొప్ప బాక్సర్‌గా ఎదిగారు. ఆమె ప్రపంచ స్థాయి విజయాలు సాధించారు.",
    "Mary Kom trained regularly and became a champion boxer. She achieved success around the world.",
    "కష్టపడితే ఎదగవచ్చు.",
    "Hard work helps you grow."
  ],
  [
    "Dhyan Chand",
    "ధ్యాన్ చంద్",
    "ధ్యాన్ చంద్ హాకీ ఆటలో ఎంతో నైపుణ్యం సాధించారు. భారత హాకీ జట్టుకు గొప్ప విజయాలు అందించారు.",
    "Dhyan Chand developed amazing hockey skills. He helped India achieve great success in the sport.",
    "సాధనతో నైపుణ్యం పెరుగుతుంది.",
    "Practice builds skill."
  ],
  [
    "Kalpana Chawla",
    "కల్పనా చావ్లా",
    "కల్పనకు చిన్నప్పటి నుంచే ఆకాశం అంటే ఆసక్తి. చదువుతో, పట్టుదలతో వ్యోమగామి అయ్యారు.",
    "Kalpana was fascinated by the sky as a child. Through study and determination, she became an astronaut.",
    "నీ కలలను అనుసరించు.",
    "Follow your dreams."
  ],
  [
    "M. S. Subbulakshmi",
    "ఎం. ఎస్. సుబ్బులక్ష్మి",
    "సుబ్బులక్ష్మి చిన్నప్పటి నుంచే సంగీతం నేర్చుకున్నారు. ఆమె గానం ఎంతోమందిని ఆనందింపజేసింది.",
    "Subbulakshmi learned music from childhood. Her singing brought joy to many people.",
    "కళను ప్రేమించు.",
    "Love the arts."
  ],
  [
    "Rabindranath Tagore",
    "రవీంద్రనాథ్ ఠాగూర్",
    "ఠాగూర్ కవితలు, కథలు, పాటలు రాశారు. పిల్లలు ప్రకృతిలో ఆనందంగా నేర్చుకోవాలని కోరుకున్నారు.",
    "Tagore wrote poems, stories and songs. He wanted children to learn joyfully in nature.",
    "ఆనందంగా నేర్చుకో.",
    "Learn with joy."
  ],
  [
    "Milkha Singh",
    "మిల్ఖా సింగ్",
    "మిల్ఖా సింగ్ ఎంతో సాధనతో గొప్ప పరుగుల వీరుడయ్యారు. ఆయన పట్టుదల అందరికీ స్ఫూర్తి.",
    "Milkha Singh became a great runner through dedicated practice. His determination inspired many.",
    "పట్టుదల వదలకు.",
    "Never give up."
  ],
  [
    "Durgabai Deshmukh",
    "దుర్గాబాయి దేశ్‌ముఖ్",
    "దుర్గాబాయి చిన్నప్పటి నుంచే సేవా కార్యక్రమాల్లో పాల్గొన్నారు. మహిళల విద్య కోసం కృషి చేశారు.",
    "Durgabai took part in public service from a young age. She worked to educate women.",
    "ఇతరులకు సహాయం చేయి.",
    "Help others."
  ],
  [
    "Kapil Dev",
    "కపిల్ దేవ్",
    "కపిల్ దేవ్ భారత క్రికెట్ జట్టుకు నాయకత్వం వహించారు. 1983లో జట్టు ప్రపంచ కప్ గెలిచింది.",
    "Kapil Dev led India's cricket team. Together they won the 1983 World Cup.",
    "జట్టుతో కలిసి ఆడు.",
    "Work as a team."
  ],
  [
    "Sachin Tendulkar",
    "సచిన్ టెండూల్కర్",
    "సచిన్ చిన్నప్పటి నుంచే క్రికెట్ సాధన చేశారు. క్రమశిక్షణతో భారత జట్టుకు ఆడారు.",
    "Sachin practised cricket from childhood. His discipline helped him play for India.",
    "ఇష్టమైన పనిని సాధన చేయి.",
    "Practise what you love."
  ],
  [
    "M. S. Dhoni",
    "ఎం. ఎస్. ధోనీ",
    "ధోనీ ప్రశాంతంగా ఆలోచించే నాయకుడు. ఆయన నాయకత్వంలో భారత జట్టు 2011 క్రికెట్ ప్రపంచ కప్ గెలిచింది.",
    "Dhoni was a calm cricket captain. Under his leadership, India won the 2011 World Cup.",
    "ప్రశాంతంగా ఆలోచించు.",
    "Think calmly."
  ],
  [
    "Viswanathan Anand",
    "విశ్వనాథన్ ఆనంద్",
    "ఆనంద్ చిన్నప్పుడే చదరంగం నేర్చుకున్నారు. సాధనతో ప్రపంచ చదరంగ ఛాంపియన్ అయ్యారు.",
    "Anand learned chess as a child. With practice he became a world chess champion.",
    "ఆలోచించి నిర్ణయం తీసుకో.",
    "Think before you decide."
  ],
  [
    "Pingali Venkaiah",
    "పింగళి వెంకయ్య",
    "పింగళి వెంకయ్య భారత జాతీయ పతాకం రూపకల్పనకు ముఖ్యమైన నమూనాను రూపొందించారు. ఆయన దేశభక్తితో పనిచేశారు.",
    "Pingali Venkaiah designed an important early version of India's national flag. He worked with love for his country.",
    "దేశాన్ని గౌరవించు.",
    "Respect your country."
  ],
  [
    "Yellapragada Subbarow",
    "యల్లాప్రగడ సుబ్బారావు",
    "సుబ్బారావు వైద్య పరిశోధకుడు. ఆయన పరిశోధనలు మందుల అభివృద్ధికి సహాయపడ్డాయి.",
    "Subbarow was a medical researcher. His work helped develop important medicines.",
    "విజ్ఞానంతో సేవ చేయి.",
    "Use knowledge to help others."
  ],
  [
    "Neeraj Chopra",
    "నీరజ్ చోప్రా",
    "నీరజ్ జావెలిన్ త్రోలో ఎంతో సాధన చేశారు. ఒలింపిక్స్‌లో భారతదేశానికి స్వర్ణ పతకం అందించారు.",
    "Neeraj practised javelin throwing with dedication. He won an Olympic gold medal for India.",
    "సాధనతో లక్ష్యాన్ని చేరుకో.",
    "Practise to reach your goal."
  ]
];
const filenames = [
  "01-swami-vivekananda.webp",
  "02-subhas-chandra-bose.webp",
  "03-bhagat-singh.webp",
  "04-rani-lakshmibai.webp",
  "05-mahatma-gandhi.webp",
  "06-sardar-patel.webp",
  "07-br-ambedkar.webp",
  "08-alluri-sitarama-raju.webp",
  "09-potti-sriramulu.webp",
  "10-rani-rudrama-devi.webp",
  "11-tanguturi-prakasam.webp",
  "12-gurajada-apparao.webp",
  "13-kandukuri-veeresalingam.webp",
  "14-bapu-ramana.webp",
  "15-sarvepalli-radhakrishnan.webp",
  "16-m-visvesvaraya.webp",
  "17-apj-abdul-kalam.webp",
  "18-cv-raman.webp",
  "19-srinivasa-ramanujan.webp",
  "20-vikram-sarabhai.webp",
  "21-homi-bhabha.webp",
  "22-ms-swaminathan.webp",
  "23-janaki-ammal.webp",
  "24-savitribai-phule.webp",
  "25-pv-sindhu.webp",
  "26-pt-usha.webp",
  "27-mary-kom.webp",
  "28-dhyan-chand.webp",
  "29-kalpana-chawla.webp",
  "30-ms-subbulakshmi.webp",
  "31-rabindranath-tagore.webp",
  "32-milkha-singh.webp",
  "33-durgabai-deshmukh.webp",
  "34-kapil-dev.webp",
  "35-sachin-tendulkar.webp",
  "36-ms-dhoni.webp",
  "37-viswanathan-anand.webp",
  "38-pingali-venkayya.webp",
  "39-yellapragada-subbarow.webp",
  "40-neeraj-chopra.webp"
];
export const PERSONALITIES: Personality[] = entries.map(([nameEn,nameTe,storyTe,storyEn,lessonTe,lessonEn], i) => ({
  nameEn, nameTe, filename: filenames[i], storyTe, storyEn, lessonTe, lessonEn,
}));
