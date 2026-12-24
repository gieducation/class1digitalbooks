import React, {useEffect, useState} from 'react';
import {ArrowLeft, BookOpen} from 'lucide-react';
import {SpeakButton} from '../../components/SpeakButton';
import {stopSpeech} from '../../lib/audio';

const base = import.meta.env.BASE_URL;
const image = (name: string) => `${base}desageethalu/${name}.webp`;
const audio = (name: string) => `${base}audio/${name}.mp3`;

const songs = [
  {id:'telugu-thalli', te:'మా తెలుగు తల్లికి', en:'Maa Telugu Thalliki', category:'తెలుగు గీతం', description:'మన తెలుగు భాష, సంస్కృతి, సంప్రదాయాలను గౌరవించే గీతం.', english:'A song celebrating Telugu language and culture.', tracks:[{label:'గీతం వినండి', lang:'te-IN' as const, file:'telugu-thalli'}]},
  {id:'vande-mataram', te:'వందేమాతరం', en:'Vande Mataram', category:'జాతీయ గేయం', description:'మన మాతృభూమిని గౌరవిస్తూ పాడే జాతీయ గేయం.', english:'The national song of India, honouring the motherland.', tracks:[{label:'గీతం వినండి', lang:'en-IN' as const, file:'vande-mataram'}]},
  {id:'jana-gana-mana', te:'జనగణమన', en:'Jana Gana Mana', category:'జాతీయ గీతం', description:'భారతదేశ జాతీయ గీతం. మనమందరం గౌరవంగా ఆలకిద్దాం.', english:'The national anthem of India. Listen with respect.', tracks:[{label:'గీతం వినండి', lang:'en-IN' as const, file:'jana-gana-mana'}]},
  {id:'national-pledge', te:'భారత ప్రతిజ్ఞ', en:'Indian National Pledge', category:'ప్రతిజ్ఞ', description:'దేశం పట్ల ప్రేమ, గౌరవం, బాధ్యతను తెలియజేసే ప్రతిజ్ఞ.', english:'Our national pledge of respect and responsibility.', tracks:[{label:'తెలుగులో వినండి', lang:'te-IN' as const, file:'pledge-telugu'},{label:'Listen in English', lang:'en-IN' as const, file:'pledge-english'}]},
];

// Best effort: cache complete audio responses, not partial range responses.
function cacheTrack(file: string) {
  if (!('caches' in window) || !navigator.onLine) return;
  const url = audio(file);
  void (async () => {
    try {
      const cache = await caches.open('app-audio-cache');
      const existing = await cache.match(url);
      if (existing && existing.status === 200) return;
      const response = await fetch(url);
      if (response.ok && response.status === 200) await cache.put(url, response);
    } catch { /* Playback still works online. */ }
  })();
}

const reading: Record<string, {te: string; en: string; storyTe: string; storyEn: string; learnTe: string; learnEn: string; quoteTe: string; quoteEn: string}> = {
  'telugu-thalli': {
    te: 'తెలుగు మన మాతృభాష. మన ఊరి మాటలు, కథలు, పాటలు మన సంస్కృతిని తెలియజేస్తాయి. తెలుగు తల్లిని గౌరవిద్దాం. మన భాషను ప్రేమగా మాట్లాడుదాం.',
    en: 'Telugu is our mother tongue. The words, stories and songs of our villages carry our culture. Let us respect Telugu Thalli and speak our language with love.',
    storyTe: 'మా తెలుగు తల్లికి గీతాన్ని శంకరంబాడి సుందరాచారి రచించారు. తెలుగు నేల అందాలను, తెలుగు ప్రజల సంస్కృతిని ఈ గీతం గుర్తుచేస్తుంది. మన భాషను నేర్చుకోవడం ద్వారా మన సంప్రదాయాలను ముందుకు తీసుకెళ్లవచ్చు.',
    storyEn: 'Shankarambadi Sundarachari wrote Maa Telugu Thalliki. The song celebrates Telugu land and culture. Learning our language helps us carry its traditions forward.',
    learnTe: 'తెలుగులో కథలు చదువుదాం. పెద్దల నుంచి కొత్త పదాలు నేర్చుకుందాం.',
    learnEn: 'Read stories in Telugu and learn new words from elders.',
    quoteTe: 'మన భాష మనకు గర్వకారణం.', quoteEn: 'Our language is a source of pride.'
  },
  'vande-mataram': {
    te: 'వందే మాతరం! సుజలాం సుఫలాం మలయజశీతలాం, శస్యశ్యామలాం మాతరం! వందే మాతరం!',
    en: 'Vande Mataram! Sujalam Suphalam Malayaja Sheetalam, Shasya Shyamalam Mataram! Vande Mataram!',
    storyTe: 'బంకించంద్ర చటర్జీ ఆనందమఠం నవలలో వందేమాతరం గీతాన్ని చేర్చారు. భారత స్వాతంత్ర్య ఉద్యమంలో ఈ గీతం ప్రజలకు స్ఫూర్తినిచ్చింది. నీరు, పంటలు, ప్రకృతి సంపదతో నిండిన మన దేశాన్ని ఈ గీతం గౌరవిస్తుంది.',
    storyEn: 'Bankim Chandra Chattopadhyay included Vande Mataram in his novel Anandamath. It inspired people during India’s freedom movement and honours the beauty and abundance of the motherland.',
    learnTe: 'నీటిని ఆదా చేద్దాం. మొక్కలను కాపాడుదాం.',
    learnEn: 'Save water and care for plants.',
    quoteTe: 'దేశాన్ని ప్రేమించడం అంటే ప్రకృతిని కాపాడడం.', quoteEn: 'Love your country by caring for nature.'
  },
  'jana-gana-mana': {
    te: 'జన గణ మన అధినాయక జయ హే\nభారత భాగ్య విధాత\nపంజాబ సింధు గుజరాత మరాఠా\nద్రావిడ ఉత్కళ బంగ\nవింధ్య హిమాచల యమునా గంగా\nఉచ్ఛల జలధి తరంగ\nతవ శుభ నామే జాగే\nతవ శుభ ఆశిష మాగే\nగాహే తవ జయగాథా\nజన గణ మంగళదాయక జయ హే\nభారత భాగ్య విధాత\nజయ హే, జయ హే, జయ హే\nజయ జయ జయ జయ హే',
    en: 'Jana Gana Mana Adhinayaka Jaya He\nBharata Bhagya Vidhata\nPunjab Sindh Gujarat Maratha\nDravida Utkala Banga\nVindhya Himachala Yamuna Ganga\nUchchala Jaladhi Taranga\nTava Shubha Name Jage\nTava Shubha Ashisha Mage\nGahe Tava Jaya Gatha\nJana Gana Mangala Dayaka Jaya He\nBharata Bhagya Vidhata\nJaya He, Jaya He, Jaya He\nJaya Jaya Jaya Jaya He',
    storyTe: 'రవీంద్రనాథ్ ఠాగూర్ రచించిన జనగణమనను 1911లో మొదటిసారి ఆలపించారు. 1950 జనవరి 24న భారత జాతీయ గీతంగా స్వీకరించారు. దేశంలోని విభిన్న ప్రాంతాల ఐక్యతను ఇది తెలియజేస్తుంది.',
    storyEn: 'Rabindranath Tagore wrote Jana Gana Mana. It was first sung in 1911 and adopted as India’s national anthem on 24 January 1950. It celebrates unity across our diverse country.',
    learnTe: 'జాతీయ గీతాన్ని గౌరవంగా ఆలకిద్దాం. అందరినీ సమానంగా గౌరవిద్దాం.',
    learnEn: 'Listen respectfully to the national anthem and respect everyone equally.',
    quoteTe: 'మనమంతా భారతీయులం.', quoteEn: 'We are all Indians.'
  },
  'national-pledge': {
    te: 'ప్రతిజ్ఞ అంటే మనం చేసే మంచి వాగ్దానం. దేశాన్ని ప్రేమిద్దాం. అందరినీ గౌరవిద్దాం. మన పాఠశాలను, పరిసరాలను శుభ్రంగా ఉంచుదాం.',
    en: 'A pledge is a promise. Let us love our country, respect everyone and keep our school and surroundings clean.',
    storyTe: 'పాఠశాలల్లో విద్యార్థులు భారత ప్రతిజ్ఞను కలిసి చదువుతారు. ప్రతిజ్ఞ మన బాధ్యతలను గుర్తుచేస్తుంది. మనం నేర్చుకున్న మంచి విలువలను రోజూ ఆచరించాలి.',
    storyEn: 'Students often recite the national pledge together at school. It reminds us of our responsibilities. We can practise these values every day.',
    learnTe: 'నిజం మాట్లాడుదాం. స్నేహితులకు సహాయం చేద్దాం.',
    learnEn: 'Speak the truth and help your friends.',
    quoteTe: 'మంచి పౌరులుగా ఎదుగుదాం.', quoteEn: 'Let us grow into responsible citizens.'
  }
};

function SongReading({song}: {song: typeof songs[number]}) {
  const [lang, setLang] = useState<'te' | 'en'>('te');
  const r = reading[song.id];
  const track = song.id === 'national-pledge'
    ? song.tracks.find(t => t.file === (lang === 'te' ? 'pledge-telugu' : 'pledge-english'))!
    : song.tracks[0];
  useEffect(() => { stopSpeech(); }, [lang]);
  return <div className="space-y-4">
    <div className="flex justify-center gap-2" aria-label="Reading language">
      {(['te','en'] as const).map(l => <button key={l} type="button" aria-pressed={lang === l} onClick={() => { if (l !== lang) { stopSpeech(); setLang(l); } }} className={`rounded-full border px-5 py-2 font-bold ${lang === l ? 'border-[#173d70] bg-[#173d70] text-white' : 'border-[#d5c69d] bg-white text-[#173d70]'}`}>{l === 'te' ? 'తెలుగు' : 'English'}</button>)}
    </div>
    <div className="rounded-2xl border border-[#e5d2a6] bg-white p-4 sm:p-6">
      <div className="mb-3 flex items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 font-extrabold text-[#173d70]"><BookOpen size={19}/>{lang === 'te' ? 'చదవండి' : 'Read'}</h2>
        <div onClick={() => cacheTrack(track.file)}><SpeakButton text={lang === 'te' ? song.te : song.en} lang={track.lang} audioSrc={audio(track.file)} /></div>
      </div>
      <p className="whitespace-pre-line text-lg font-medium leading-loose">{r[lang]}</p>
      {song.id === 'telugu-thalli' || song.id === 'national-pledge' ? <p className="mt-2 text-xs text-[#52665b]">{lang === 'te' ? 'పఠన పరిచయం' : 'Reading introduction'}</p> : null}
    </div>
    <div className="rounded-2xl border border-[#e5d2a6] bg-[#fff8e9] p-4">
      <h2 className="mb-2 font-extrabold text-[#795719]">{lang === 'te' ? 'గీతం వెనుక కథ' : 'The story behind it'}</h2>
      <p className="leading-relaxed">{lang === 'te' ? r.storyTe : r.storyEn}</p>
    </div>
    <div className="rounded-2xl border border-[#b9ddc3] bg-[#edf8ee] p-4">
      <h2 className="mb-2 font-extrabold text-[#24613b]">{lang === 'te' ? 'మనం నేర్చుకుందాం' : 'What we learn'}</h2>
      <p className="leading-relaxed">{lang === 'te' ? r.learnTe : r.learnEn}</p>
      <p className="mt-3 font-bold text-[#173d70]">{lang === 'te' ? r.quoteTe : r.quoteEn}</p>
    </div>
  </div>;
}

export function DesaGeethaluView() {
  const [selected, setSelected] = useState<string | null>(null);
  const song = songs.find(s => s.id === selected);
  useEffect(() => () => { stopSpeech(); }, []);
  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { stopSpeech(); setSelected(null); } };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);
  const open = (id: string) => { stopSpeech(); setSelected(id); window.scrollTo({top:0}); };
  const back = () => { stopSpeech(); setSelected(null); window.scrollTo({top:0}); };
  return <section className="space-y-4 text-[#17302b]">
    {!song ? <>
      <div className="overflow-hidden rounded-[26px] border-2 border-[#e4bd69] bg-white shadow-md">
        <img src={image('india-flag')} alt="భారత జాతీయ పతాకం" className="h-36 w-full object-cover sm:h-52" />
        <div className="bg-gradient-to-b from-[#fff1d8] via-white to-[#e5f5e9] px-4 py-5 text-center">
          <h1 className="text-2xl font-extrabold text-[#183d72]">దేశ గీతాలు</h1>
          <p className="text-sm font-bold text-[#6b4b1c]">Desa Geethalu</p>
          <p className="mt-2 text-sm font-semibold">మన దేశం · మన సంస్కృతి · మన గౌరవం</p>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {songs.map(s => <button key={s.id} type="button" onClick={() => open(s.id)} className="overflow-hidden rounded-[22px] border border-[#e4c58b] bg-white text-left shadow-sm active:scale-[0.99]">
          <img src={image(s.id)} alt={s.te} className="h-44 w-full bg-[#fff8e9] object-contain" />
          <div className="border-t border-[#e4c58b] bg-gradient-to-r from-[#fff4df] to-[#f0f9ef] p-4">
            <span className="text-xs font-bold text-[#795719]">{s.category}</span>
            <h2 className="text-lg font-extrabold text-[#173d70]">{s.te}</h2>
            <p className="text-sm font-semibold">{s.en}</p>
            <span className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-[#1b7a45]"><BookOpen size={15}/> చదవండి · వినండి</span>
          </div>
        </button>)}
      </div>
    </> : <>
      <button type="button" onClick={back} className="inline-flex items-center gap-2 rounded-xl border border-[#d6e5d9] bg-white px-4 py-2 font-bold"><ArrowLeft size={18}/> దేశ గీతాలు</button>
      <article className="overflow-hidden rounded-[26px] border-2 border-[#e4bd69] bg-white shadow-md">
        <img src={image(song.id)} alt={song.te} className="max-h-[48vh] w-full bg-[#fff8e9] object-contain" />
        <div className="space-y-3 bg-gradient-to-b from-[#fff6e5] via-white to-[#eaf6eb] p-4 sm:p-6">
          <div className="text-center">
            <p className="text-xs font-bold text-[#795719]">{song.category}</p>
            <h1 className="text-2xl font-extrabold text-[#173d70]">{song.te}</h1>
            <p className="font-semibold">{song.en}</p>
          </div>
          <div className="rounded-2xl border border-[#e5d2a6] bg-white p-4">
            <p className="mb-1 text-xs font-extrabold text-[#795719]">గీతం పరిచయం</p>
            <p className="font-semibold leading-relaxed">{song.description}</p>
            <p className="mt-1 text-sm text-[#4a6658]">{song.english}</p>
          </div>
          <SongReading song={song} />

        </div>
      </article>
    </>}
  </section>;
}
