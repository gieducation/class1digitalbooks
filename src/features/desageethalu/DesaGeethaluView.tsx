import React, {useEffect, useState} from 'react';
import {ArrowLeft, BookOpen, Square, Music} from 'lucide-react';
import {SpeakButton} from '../../components/SpeakButton';
import {useSpeechState} from '../../hooks/useSpeechState';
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

export function DesaGeethaluView() {
  const [selected, setSelected] = useState<string | null>(null);
  const speech = useSpeechState();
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
          <div className="flex flex-wrap items-center justify-center gap-3">
            {song.tracks.map(t => <div key={t.file} onClick={() => cacheTrack(t.file)} className="inline-flex items-center gap-2">
              <Music size={16} aria-hidden="true"/>
              <SpeakButton text={t.lang === 'te-IN' ? song.te : song.en} lang={t.lang} audioSrc={audio(t.file)} label={t.label} />
            </div>)}
            {speech.status !== 'idle' && <button type="button" onClick={stopSpeech} className="inline-flex items-center gap-2 rounded-xl border border-[#d6e5d9] bg-white px-4 py-2 font-bold"><Square size={15}/> Stop</button>}
          </div>
        </div>
      </article>
    </>}
  </section>;
}
