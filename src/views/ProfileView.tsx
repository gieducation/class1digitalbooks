import {RotateCcw} from 'lucide-react';
import React, {useState} from 'react';
import {PWAInstallButton} from '../components/PWAInstallButton';
import {BRAND} from '../lib/brand';
import type {SelfCheckLevel, SubjectId} from '../types/curriculum';

interface ProfileViewProps {
  totalDone: number;
  totalSteps: number;
  subjectStats: Record<SubjectId, {done: number; total: number; lessons: number}>;
  levels: Record<string, SelfCheckLevel>;
  onResetAll: () => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  totalDone,
  totalSteps,
  subjectStats,
  levels,
  onResetAll,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);

  const counts = Object.values(levels).reduce(
    (acc, lv) => {
      acc[lv] = (acc[lv] || 0) + 1;
      return acc;
    },
    {stream: 0, mountain: 0, sky: 0} as Record<SelfCheckLevel, number>,
  );

  const pct = totalSteps > 0 ? Math.round((totalDone / totalSteps) * 100) : 0;

  return (
    <div className="space-y-4">
      {/* Mascot Profile Header */}
      <section className="rounded-[26px] border-2 border-[#cbe4d4] bg-white p-5 text-center shadow-[0_3px_14px_rgba(27,122,69,0.08)]">
        <div className="mx-auto mb-3 h-28 w-44 overflow-hidden rounded-2xl border-2 border-[#cbe4d4] bg-[#f4fbf6]">
          <img
            src={BRAND.suriSubbuImg}
            alt="సూరి మరియు సుబ్బు"
            className="h-full w-full object-contain"
          />
        </div>
        <h2 className="text-xl font-extrabold text-[#17302b]">నా ప్రొఫైల్ & ప్రగతి</h2>
        <p className="text-xs font-semibold text-[#4a6658] mt-0.5">
          {BRAND.schoolName} · 1వ తరగతి · సెమిస్టర్ 2
        </p>

        <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#fff5d6] border-2 border-[#ffc83d] px-5 py-2 text-lg font-extrabold text-[#5c3e00]">
          <span>⭐</span>
          <span>
            {totalDone} / {totalSteps} ({pct}%)
          </span>
        </div>
      </section>

      {/* Subject Breakdown */}
      <section className="rounded-[24px] border-2 border-[#cbe4d4] bg-white p-4 space-y-3 shadow-sm">
        <h3 className="text-sm font-extrabold text-[#17302b]">📊 సబ్జెక్టుల వారీగా ప్రగతి</h3>
        {(
          [
            {id: 'telugu', label: '📖 తెలుగు లోగిలి – 1', color: 'bg-[#1b7a45]'},
            {id: 'english', label: '🔤 English – Blossoms', color: 'bg-[#2466a8]'},
            {id: 'maths', label: '🔢 Maths Magic (గణితం)', color: 'bg-[#d43f73]'},
          ] as const
        ).map((s) => {
          const st = subjectStats[s.id];
          const p = st.total > 0 ? Math.round((st.done / st.total) * 100) : 0;
          return (
            <div key={s.id} className="space-y-1">
              <div className="flex justify-between text-xs font-extrabold text-[#17302b]">
                <span>{s.label}</span>
                <span>
                  {st.done}/{st.total} ⭐ ({p}%)
                </span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#eaf3ed]">
                <div className={`h-full rounded-full ${s.color} transition-all`} style={{width: `${p}%`}} />
              </div>
            </div>
          );
        })}
      </section>

      {/* AP SCERT Self-Check Badges */}
      <section className="rounded-[24px] border-2 border-[#cbe4d4] bg-white p-4 shadow-sm">
        <h3 className="text-sm font-extrabold text-[#17302b] mb-3">
          🌟 స్వీయ మూల్యాంకనం (Self-Check Badges)
        </h3>
        <div className="grid grid-cols-3 gap-2.5 text-center">
          <div className="rounded-2xl border border-[#bcd8f5] bg-[#eef6ff] p-3">
            <div className="text-2xl">🌊</div>
            <div className="text-xs font-extrabold text-[#1c4f8a] mt-1">సెలయేరు</div>
            <div className="text-lg font-extrabold text-[#1c4f8a]">{counts.stream}</div>
          </div>
          <div className="rounded-2xl border border-[#b9dfc6] bg-[#e6f4ea] p-3">
            <div className="text-2xl">⛰️</div>
            <div className="text-xs font-extrabold text-[#1b7a45] mt-1">కొండ</div>
            <div className="text-lg font-extrabold text-[#1b7a45]">{counts.mountain}</div>
          </div>
          <div className="rounded-2xl border border-[#f2d479] bg-[#fff8dc] p-3">
            <div className="text-2xl">☁️</div>
            <div className="text-xs font-extrabold text-[#5c3e00] mt-1">ఆకాశం</div>
            <div className="text-lg font-extrabold text-[#5c3e00]">{counts.sky}</div>
          </div>
        </div>
      </section>

      {/* Offline PWA Install Card */}
      <PWAInstallButton variant="card" />

      {/* Safe Inline Progress Reset */}
      <section className="rounded-[22px] border border-[#e3dce0] bg-white p-4">
        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-[#f0c7d3] bg-[#fff6f8] px-4 py-2.5 text-xs font-extrabold text-[#b42c5c] hover:bg-[#ffe9f0] cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            <span>ప్రగతిని మళ్ళీ మొదటి నుండి ప్రారంభించండి</span>
          </button>
        ) : (
          <div className="space-y-2.5 text-center">
            <p className="text-xs font-bold text-[#7c2341]">
              నిజంగానే సేవ్ అయిన నక్షత్రాలన్నీ తొలగించాలా?
            </p>
            <div className="flex gap-2 justify-center">
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded-xl border border-[#cbe4d4] bg-white px-4 py-2 text-xs font-bold text-[#17302b] cursor-pointer"
              >
                వద్దు
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetAll();
                  setConfirmReset(false);
                }}
                className="rounded-xl bg-[#c42a60] px-4 py-2 text-xs font-extrabold text-white cursor-pointer"
              >
                అవును, తొలగించు
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
