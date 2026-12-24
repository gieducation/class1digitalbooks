import {KALAM_IMAGE} from './kalamImage';
import React, {useEffect, useState} from 'react';
import {SpeakButton} from '../../components/SpeakButton';
import {stopSpeech} from '../../lib/audio';
import {PERSONALITIES} from './personalities';

export const TODAY_PERSON = {
  name: 'డా. ఏ.పి.జె. అబ్దుల్ కలాం',
  nameEn: 'Dr. A. P. J. Abdul Kalam',
  field: 'భారత మాజీ రాష్ట్రపతి • శాస్త్రవేత్త',
  image: KALAM_IMAGE,
  tribute: 'మీ జీవితం దేశానికి స్ఫూర్తి… మీ ఆలోచనలు చిన్నారులకు మార్గదర్శకం.',
  storyTe: 'అబ్దుల్ కలాం తమిళనాడులోని రామేశ్వరంలో జన్మించారు. చిన్నప్పటి నుంచే చదువుపై ఆసక్తి చూపేవారు. కుటుంబానికి సహాయం చేయడానికి వార్తాపత్రికలు పంచేవారు.\n\nఆయన బాగా చదువుకొని శాస్త్రవేత్త అయ్యారు. భారతదేశ అంతరిక్ష, క్షిపణి కార్యక్రమాలకు సేవలు అందించారు. భారతదేశానికి 11వ రాష్ట్రపతిగా పనిచేశారు.\n\nకలాం పిల్లలను ఎంతో ప్రేమించేవారు. పెద్ద కలలు కనాలని, వాటిని నిజం చేసుకోవడానికి కష్టపడి చదవాలని ప్రోత్సహించేవారు.',
  storyEn: 'Abdul Kalam was born in Rameswaram, Tamil Nadu. As a child, he loved learning and delivered newspapers to help his family.\n\nHe studied hard and became a scientist. He contributed to India’s space and missile programmes and became the 11th President of India.\n\nKalam loved working with children and encouraged them to dream big and work hard.',
  lessonTe: 'కలలు కనండి, కష్టపడి చదవండి, పట్టుదలతో ముందుకు సాగండి.',
  lessonEn: 'Dream big, study hard and keep trying.'
};

export function useTodayClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);
  return now;
}


const photos = import.meta.glob('/assets/personalities/*.webp', {eager: true, query: '?url', import: 'default'}) as Record<string, string>;

function dailyIndex(now: Date) {
  const day = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000);
  return ((day % PERSONALITIES.length) + PERSONALITIES.length) % PERSONALITIES.length;
}

export function PersonalityFeature() {
  const now = useTodayClock();
  const p = PERSONALITIES[dailyIndex(now)];
  const title = now.getHours() < 12 ? '☀️ Morning Motivation' : now.getHours() >= 17 ? '🌙 Evening Inspiration' : '📚 Daily Inspiration';
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState<'te'|'en'>('te');
  const [failed, setFailed] = useState<string | null>(null);
  const image = photos['/assets/personalities/' + p.filename];
  const photo = (large: boolean) => image && failed !== image ? (
    <img src={image} alt={p.nameEn} onError={() => setFailed(image)}
      className={large ? 'mx-auto max-h-[38vh] w-full rounded-2xl object-contain' : 'h-16 w-14 shrink-0 rounded-xl object-cover'} />
  ) : (
    <div className={large ? 'flex h-24 items-center justify-center rounded-2xl bg-[#fff3d5] text-4xl' : 'flex h-16 w-14 shrink-0 items-center justify-center rounded-xl bg-[#fff3d5] text-2xl'} aria-label={p.nameEn}>📖</div>
  );
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', key);
    return () => { window.removeEventListener('keydown', key); stopSpeech(); };
  }, [open]);
  return <section className="space-y-2">
    <button type="button" onClick={() => {setLang('te'); setOpen(true);}}
      className="flex w-full items-center gap-2 rounded-2xl border-2 border-[#e6b65b] bg-[#fff8e9] p-2 text-left text-[#493512] shadow-sm">
      {photo(false)}
      <span className="min-w-0 flex-1">
        <span className="block text-xs font-bold">{title}</span>
        <span className="block text-sm font-extrabold">{p.nameTe}</span>
        <span className="block text-xs font-semibold">{p.nameEn}</span>
        <span className="block text-xs font-bold text-[#1b7a45]">కథ చదవండి →</span>
      </span>
    </button>
    {open && <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3" onClick={() => setOpen(false)}>
      <div role="dialog" aria-modal="true" aria-label="నేటి మహనీయులు" className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-4 text-[#17302b] shadow-xl" onClick={e => e.stopPropagation()}>
        <div className="mb-3 flex items-center justify-between"><b>{title}</b><button type="button" autoFocus onClick={() => setOpen(false)} aria-label="Close story" className="rounded-full border px-3 py-1">✕</button></div>
        {photo(true)}
        <h2 className="mt-3 text-center text-xl font-extrabold">{p.nameTe}</h2>
        <p className="text-center text-sm font-semibold">{p.nameEn}</p>
        <div className="my-3 flex flex-wrap items-center gap-2">
          {(['te','en'] as const).map(l => <button type="button" key={l} onClick={() => {stopSpeech(); setLang(l);}} className={'rounded-xl border px-4 py-2 font-bold '+(lang === l ? 'bg-[#1b7a45] text-white' : 'bg-white')}>{l === 'te' ? 'తెలుగు' : 'English'}</button>)}
          <SpeakButton key={lang} text={(lang === 'te' ? p.storyTe : p.storyEn)+' '+(lang === 'te' ? p.lessonTe : p.lessonEn)} lang={lang === 'te' ? 'te-IN' : 'en-IN'} label={lang === 'te' ? 'కథ వినండి' : 'Listen to story'} showSpeed />
        </div>
        <p className="whitespace-pre-line text-base leading-relaxed">{lang === 'te' ? p.storyTe : p.storyEn}</p>
        <p className="mt-3 rounded-xl bg-[#e6f4ea] p-3 font-bold">{lang === 'te' ? p.lessonTe : p.lessonEn}</p>
      </div>
    </div>}
  </section>;
}

export function PersonalityClock() {
  const now = useTodayClock();
  const date = now.toLocaleDateString('te-IN', {weekday:'long', day:'numeric', month:'long', year:'numeric'});
  const time = now.toLocaleTimeString('en-IN', {hour:'2-digit', minute:'2-digit', hour12:true});
  return <div className="mb-2 text-center text-sm font-bold text-[#1b7a45]">📅 {date} · 🕒 {time}</div>;
}
