import React, {useEffect, useId, useState} from 'react';
import {PERSONALITIES} from './personalities';
import {stopSpeech, speakText, pauseSpeech, resumeSpeech} from '../../lib/audio';
import {useSpeechState} from '../../hooks/useSpeechState';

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
export function useDailyPerson() {
  const now = useTodayClock();
  const index = dailyIndex(now);
  const person = PERSONALITIES[index];
  const title = now.getHours() < 12 ? '☀️ Morning Motivation' : now.getHours() >= 17 ? '🌙 Evening Inspiration' : '📚 Afternoon Wisdom';
  return {index, person, title};
}
export function personalityImage(filename: string) {
  return photos['/assets/personalities/' + filename];
}
export function PersonalityPortrait({filename, name, className}: {filename: string; name: string; className: string}) {
  const image = personalityImage(filename);
  const [failed, setFailed] = useState<string | null>(null);
  return image && failed !== image ? <img src={image} alt={name} onError={() => setFailed(image)} className={className} /> :
    <span role="img" aria-label={name} className={className + ' flex items-center justify-center bg-[#fff3d5]'}>📖</span>;
}

function StoryAudio({text, lang, compact = false}: {text: string; lang: 'te-IN'|'en-IN'; compact?: boolean}) {
  const id = useId();
  const speech = useSpeechState();
  const active = speech.sourceId === id && speech.status !== 'idle';
  const play = () => {
    if (active && speech.status === 'playing') pauseSpeech();
    else if (active && speech.status === 'paused') resumeSpeech();
    else speakText(text, lang, undefined, {sourceId: id});
  };
  const replay = () => { stopSpeech(); speakText(text, lang, undefined, {sourceId: id}); };
  if (compact) return <button type="button" onClick={play} aria-label="Play, pause or resume audio" className="h-10 w-10 shrink-0 rounded-full border border-[#dfb65d] bg-[#fff1cc] text-[#76521c] shadow-sm">{active && speech.status === 'playing' ? '⏸' : active && speech.status === 'paused' ? '▶' : '🔊'}</button>;
  return <div className="flex flex-wrap items-center gap-2">
    <button type="button" onClick={play} className="rounded-xl border border-[#e6b422] bg-[#fff3cc] px-3 py-2 font-bold text-[#5a3b00]">
      {active && speech.status === 'playing' ? '⏸ Pause' : active && speech.status === 'paused' ? '▶ Resume' : '🔊 Listen'}
    </button>
    <button type="button" onClick={replay} className="rounded-xl border border-[#b9dbc4] bg-white px-3 py-2 font-bold text-[#1b7a45]">↻ Replay</button>
  </div>;
}

export function PersonalityFeature() {
  const {index: today, title} = useDailyPerson();
  const [browse, setBrowse] = useState<{day: number; index: number} | null>(null);
  const index = browse?.day === today ? browse.index : today;
  const p = PERSONALITIES[index];
  const [open, setOpen] = useState(false);
  const [choosing, setChoosing] = useState(true);
  const [lang, setLang] = useState<'te'|'en'>('te');
  const move = (delta: number) => {
    stopSpeech();
    setChoosing(true);
    setBrowse({day: today, index: (index + delta + PERSONALITIES.length) % PERSONALITIES.length});
  };
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', key);
    return () => { window.removeEventListener('keydown', key); stopSpeech(); };
  }, [open]);
  useEffect(() => () => { stopSpeech(); }, []);
  const nav = <div className="flex items-center justify-between gap-1">
    <button type="button" aria-label="Previous personality" onClick={() => move(-1)} className="rounded-xl border border-[#e6b65b] px-3 py-2 font-bold">←</button>
    <span className="text-xs font-bold">{String(index+1).padStart(2,'0')} / {PERSONALITIES.length}</span>
    <button type="button" aria-label="Next personality" onClick={() => move(1)} className="rounded-xl border border-[#e6b65b] px-3 py-2 font-bold">→</button>
  </div>;
  return <section className="space-y-2">
    <div className="rounded-2xl border-2 border-[#e3bc70] bg-[#fff8e9] p-3 text-[#493512] shadow-sm">
      <div className="flex items-center gap-3">
        <button type="button" onClick={() => {stopSpeech(); setChoosing(true); setOpen(true);}} className="flex min-w-0 flex-1 items-center gap-3 text-left">
          <PersonalityPortrait filename={p.filename} name={p.nameEn} className="h-20 w-16 shrink-0 rounded-xl border border-[#e7d4ae] object-cover shadow-sm" />
          <span className="flex min-w-0 flex-col gap-0.5">
            <span className="text-xs font-bold text-[#806128]">{title}</span>
            <span className="text-base font-extrabold leading-snug text-[#263e33]">{p.nameTe}</span>
            <span className="text-xs font-semibold text-[#52645a]">{p.nameEn}</span>
            <span className="mt-1 text-xs font-bold text-[#1b7a45]">కథ చదవండి →</span>
          </span>
        </button>
        <StoryAudio compact key={'card-'+index} text={p.nameTe + '. ' + p.lessonTe} lang="te-IN" />
      </div>
      <div className="mt-2">{nav}</div>
    </div>
    {open && <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3" onClick={() => setOpen(false)}>
      <div role="dialog" aria-modal="true" aria-label="Personality story" className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-4 text-[#17302b] shadow-xl" onClick={e => e.stopPropagation()}>
        <div className="mb-3 flex items-center justify-between"><b>{title}</b><button type="button" autoFocus onClick={() => setOpen(false)} aria-label="Close story" className="rounded-full border px-3 py-1">✕</button></div>
        <PersonalityPortrait filename={p.filename} name={p.nameEn} className="mx-auto max-h-[38vh] w-full rounded-2xl object-contain" />
        <h2 className="mt-3 text-center text-xl font-extrabold">{p.nameTe}</h2>
        <p className="text-center text-sm font-semibold">{p.nameEn}</p>
        {choosing && <div className="my-4 rounded-2xl border border-[#e7d4ae] bg-[#fff8e9] p-4 text-center">
          <p className="mb-3 font-bold">కథ భాషను ఎంచుకోండి · Choose language</p>
          <div className="flex justify-center gap-3">
            {(['te','en'] as const).map(l => <button key={l} type="button" onClick={() => {stopSpeech(); setLang(l); setChoosing(false);}} className="rounded-xl border border-[#d7b56a] bg-white px-5 py-3 font-bold text-[#1b7a45]">{l === 'te' ? 'తెలుగు' : 'English'}</button>)}
          </div>
        </div>}
        {!choosing && <><div className="my-3 flex flex-wrap items-center gap-2">
          {(['te','en'] as const).map(l => <button type="button" key={l} onClick={() => {stopSpeech(); setLang(l);}} className={'rounded-xl border px-4 py-2 font-bold '+(lang === l ? 'bg-[#1b7a45] text-white' : 'bg-white')}>{l === 'te' ? 'తెలుగు' : 'English'}</button>)}
          <StoryAudio key={index+'-'+lang} text={(lang === 'te' ? p.storyTe : p.storyEn)+' '+(lang === 'te' ? p.lessonTe : p.lessonEn)} lang={lang === 'te' ? 'te-IN' : 'en-IN'} />
        </div>
        <p className="whitespace-pre-line text-base leading-relaxed">{lang === 'te' ? p.storyTe : p.storyEn}</p>
        <p className="mt-3 rounded-2xl bg-[#e6f4ea] p-3 font-bold">{lang === 'te' ? p.lessonTe : p.lessonEn}</p>
        </>}
        <div className="mt-3">{nav}</div>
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
