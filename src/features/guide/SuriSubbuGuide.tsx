import React, {useEffect, useState} from 'react';
import {Volume2, Square, X} from 'lucide-react';
import {BRAND} from '../../lib/brand';
import {speakText, stopSpeech} from '../../lib/audio';
import {useSpeechState} from '../../hooks/useSpeechState';

type GuidePage = 'home'|'books'|'telugu'|'english'|'maths'|'lesson'|'front-matter'|'misconceptions'|'desageethalu'|'profile';
type Lines = [string, string];
const guidance: Record<GuidePage, Lines> = {
  home: ['డిజిటల్ మన బడికి స్వాగతం! ఇక్కడ మనం ఆడుతూ నేర్చుకుందాం.', 'టెక్స్ట్ బుక్స్ నొక్కి తెలుగు, ఇంగ్లీష్ లేదా గణితం ఎంచుకో. నేటి స్ఫూర్తి కథను కూడా చదువు!'],
  books: ['ఇవి మన పాఠ్యపుస్తకాలు! తెలుగు, ఇంగ్లీష్, గణితం ఇక్కడ ఉన్నాయి.', 'నీకు కావాల్సిన పుస్తకాన్ని నొక్కి మొదలుపెట్టు.'],
  telugu: ['ఇది మన తెలుగు లోగిలి! ఇక్కడ తెలుగు పాఠాలు ఉన్నాయి.', 'ఒక పాఠాన్ని ఎంచుకో. చదువుతూ, వింటూ నేర్చుకుందాం!'],
  english: ['Welcome to English Blossoms! Let us learn new words.', 'Choose a unit to begin. Read, listen and practise at your own pace.'],
  maths: ['ఇది మన గణిత ప్రపంచం! ఇక్కడ సంఖ్యలు, లెక్కలు నేర్చుకుందాం.', 'ఒక పాఠాన్ని ఎంచుకో. ఒక్కో అడుగు వేస్తూ ప్రయత్నించు!'],
  lesson: ['ఇప్పుడు మన పాఠం నేర్చుకుందాం! ముందుగా చదివి, అవసరమైతే విను.', 'అభ్యాసం పూర్తి చేసినప్పుడు నీ ప్రగతిని గుర్తించు. బాగా ప్రయత్నిస్తున్నావు!'],
  'front-matter': ['ఇక్కడ పుస్తకంలోని ప్రత్యేక విభాగాలు ఉన్నాయి.', 'విభాగాన్ని ఎంచుకొని చదువు. వెనక్కి వెళ్లాలంటే పై బటన్ నొక్కు.'],
  misconceptions: ['ఇక్కడ మనం సాధారణంగా చేసే పొరపాట్లను తెలుసుకుందాం.', 'చిత్రాన్ని జాగ్రత్తగా చూసి సరైన విషయాన్ని నేర్చుకో.'],
  desageethalu: ['ఇక్కడ మన దేశ గీతాలు, ప్రతిజ్ఞ ఉన్నాయి.', 'ఒక గీతాన్ని ఎంచుకొని విను. దాని అర్థాన్ని కూడా తెలుసుకో.'],
  profile: ['ఇది నీ ప్రొఫైల్! ఇక్కడ నీ ప్రగతిని చూడవచ్చు.', 'నీ నక్షత్రాలు, పాఠాల ప్రగతి చూడు. చాలా బాగా నేర్చుకుంటున్నావు!'],
};
export function SuriSubbuGuide({page}: {page: GuidePage}) {
  const [open, setOpen] = useState(false);
  const speech = useSpeechState();
  const active = speech.sourceId === 'suri-subbu-guide' && speech.status !== 'idle';
  const lines = guidance[page];
  useEffect(() => {
    setOpen(false);
    return () => { if (speech.sourceId === 'suri-subbu-guide') stopSpeech(); };
  }, [page]);
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') {setOpen(false); if (active) stopSpeech();} };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [open, active]);
  const close = () => { if (active) stopSpeech(); setOpen(false); };
  return <>
    <button type="button" aria-label="సూరి సుబ్బు సహాయం" onClick={() => setOpen(true)}
      className="fixed bottom-[calc(7rem+env(safe-area-inset-bottom))] right-3 z-40 h-16 w-16 overflow-hidden rounded-full border-[3px] border-[#c79b42] bg-[#fff5d9] shadow-[0_4px_14px_rgba(25,76,48,0.3)] transition active:scale-95">
      <img src={BRAND.suriSubbuImg} alt="" className="h-full w-full object-cover" />
    </button>
    {open && <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/35 p-3 sm:items-center" onClick={close}>
      <section role="dialog" aria-modal="true" aria-label="సూరి సుబ్బు సహాయం" onClick={e => e.stopPropagation()}
        className="max-h-[85vh] w-full max-w-[380px] overflow-y-auto rounded-[28px] border-2 border-[#d9b363] bg-gradient-to-b from-[#fff7df] to-white p-4 text-[#17302b] shadow-xl">
        <div className="flex items-center justify-between">
          <h2 className="font-extrabold text-[#1b7a45]">సూరి · సుబ్బు సహాయం</h2>
          <button type="button" autoFocus aria-label="Close guide" onClick={close} className="rounded-full bg-white p-2"><X size={20}/></button>
        </div>
        <img src={BRAND.suriSubbuImg} alt="సూరి మరియు సుబ్బు" className="mx-auto my-2 h-24 w-32 object-contain" />
        <div className="space-y-2">
          {lines.map((line, i) => <div key={i} className="rounded-2xl border border-[#d5e8d8] bg-[#f0f9f2] p-3">
            <p className="text-xs font-extrabold text-[#1b7a45]">{i === 0 ? 'సూరి' : 'సుబ్బు'}</p>
            <p className="mt-1 text-sm font-semibold leading-relaxed">{line}</p>
          </div>)}
        </div>
        <button type="button" onClick={() => active ? stopSpeech() : speakText(lines.join(' '), page === 'english' ? 'en-IN' : 'te-IN', undefined, {sourceId:'suri-subbu-guide'})}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#1b7a45] px-4 py-3 font-bold text-white">
          {active ? <Square size={18}/> : <Volume2 size={20}/>} {active ? 'ఆపండి' : 'విని తెలుసుకోండి'}
        </button>
      </section>
    </div>}
  </>;
}
