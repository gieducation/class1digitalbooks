import React from 'react';
import {SpeakButton} from '../components/SpeakButton';
import {BRAND} from '../lib/brand';
import type {SubjectId} from '../types/curriculum';

interface HomeViewProps {
  totalCompleted: number;
  totalSteps: number;
  subjectStats: Record<SubjectId, {done: number; total: number; lessons: number}>;
  onOpenSubject: (subject: SubjectId) => void;
  onOpenFrontMatter: () => void;
  onOpenMisconceptions: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  totalCompleted,
  totalSteps,
  subjectStats,
  onOpenSubject,
  onOpenFrontMatter,
  onOpenMisconceptions,
}) => {
  const overallPct = totalSteps > 0 ? Math.round((totalCompleted / totalSteps) * 100) : 0;

  return (
    <div className="space-y-4">
      {/* School Banner */}
      <section className="overflow-hidden rounded-[26px] border-2 border-[#c8e3d2] bg-white shadow-[0_4px_18px_rgba(27,122,69,0.12)]">
        <div className="relative h-44 sm:h-52 w-full bg-[#e6f4ea]">
          <img
            src={BRAND.schoolImg}
            alt={BRAND.schoolName}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#123321]/85 via-[#123321]/25 to-transparent" />
          <div className="absolute bottom-0 inset-x-0 p-4 text-white">
            <span className="inline-block rounded-full bg-[#ffc83d] px-3 py-0.5 text-[11px] font-extrabold text-[#3c2a00] mb-1">
              AP SCERT · 1వ తరగతి · సెమిస్టర్ 2
            </span>
            <h1 className="text-xl sm:text-2xl font-extrabold leading-tight drop-shadow">
              {BRAND.schoolName}
            </h1>
            <p className="text-xs sm:text-sm font-medium text-white/95">
              {BRAND.tagline}
            </p>
          </div>
        </div>

        {/* Headmaster Card */}
        <div className="flex items-center gap-3.5 bg-[#f6fbf7] px-4 py-3.5 border-t border-[#d8ece0]">
          <img
            src={BRAND.headmasterImg}
            alt={BRAND.headmasterName}
            className="h-16 w-16 shrink-0 rounded-2xl border-2 border-[#1b7a45] object-cover object-top shadow-sm bg-white"
          />
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-extrabold uppercase tracking-wide text-[#1b7a45]">
              {BRAND.headmasterTitle}
            </p>
            <p className="text-base font-extrabold text-[#17302b] truncate">
              {BRAND.headmasterName}
            </p>
            <p className="text-xs font-medium text-[#4a6658]">
              {BRAND.headmasterSubtitle}
            </p>
          </div>
          <SpeakButton
            text={`నమస్కారం! ${BRAND.schoolName} ప్రధానోపాధ్యాయులు ${BRAND.headmasterName} గారి మార్గదర్శకంలో డిజిటల్ మన బడి సెమిస్టర్ 2 కు స్వాగతం.`}
            lang="te-IN"
            size="sm"
          />
        </div>
      </section>

      {/* Suri & Subbu Welcome Mascots */}
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="flex items-center gap-3 rounded-[22px] border-2 border-[#cbe4d4] bg-white p-3.5 shadow-[0_3px_12px_rgba(27,122,69,0.08)]">
          <img
            src={BRAND.suriImg}
            alt="సూరి (Suri)"
            className="h-20 w-20 shrink-0 rounded-2xl bg-[#f1faf4] object-contain object-top border border-[#d7ebe0]"
          />
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-extrabold text-[#1b7a45]">సూరి (Suri)</span>
              <SpeakButton
                text="హాయ్ ఫ్రెండ్స్! నేను సూరి. మన సెమిస్టర్ 2 తెలుగు, ఇంగ్లీష్, గణితం పాఠాలు ఆడుతూ నేర్చుకుందాం!"
                lang="te-IN"
                size="sm"
              />
            </div>
            <p className="mt-1 rounded-2xl rounded-tl-sm bg-[#e6f4ea] px-3 py-2 text-xs font-semibold leading-relaxed text-[#17302b]">
              “హాయ్ ఫ్రెండ్స్! తెలుగు, ఇంగ్లీష్, గణితం ఆడుతూ నేర్చుకుందాం!”
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-[22px] border-2 border-[#cbe4d4] bg-white p-3.5 shadow-[0_3px_12px_rgba(27,122,69,0.08)]">
          <img
            src={BRAND.subbuImg}
            alt="సుబ్బు (Subbu)"
            className="h-20 w-20 shrink-0 rounded-2xl bg-[#fff8e4] object-contain object-top border border-[#f2e2b3]"
          />
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-extrabold text-[#1b7a45]">సుబ్బు (Subbu)</span>
              <SpeakButton
                text="నేను సుబ్బు! ప్రతి పాఠంలో ఆటలు ఆడి బంగారు నక్షత్రాలు గెలుచుకోండి. ఇంటర్నెట్ లేకపోయినా పనిచేస్తుంది!"
                lang="te-IN"
                size="sm"
              />
            </div>
            <p className="mt-1 rounded-2xl rounded-tl-sm bg-[#fff5d6] px-3 py-2 text-xs font-semibold leading-relaxed text-[#4f3800]">
              “ప్రతి ఆటలో నక్షత్రాలు గెలుద్దాం! ఆఫ్‌లైన్‌లోనూ పనిచేస్తుంది.”
            </p>
          </div>
        </div>
      </section>

      {/* Subject Launch Cards */}
      <section className="space-y-2.5">
        <h2 className="text-base font-extrabold text-[#17302b] px-1">
          📚 సెమిస్టర్ – 2 సబ్జెక్టులు
        </h2>

        <button
          type="button"
          onClick={() => onOpenSubject('telugu')}
          className="w-full text-left flex items-center gap-4 rounded-[24px] border-2 border-[#1b7a45] bg-gradient-to-r from-[#1b7a45] to-[#239455] p-4 text-white shadow-[0_5px_0_#11522e] active:translate-y-0.5 active:shadow-[0_2px_0_#11522e] transition cursor-pointer"
        >
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/20 text-3xl">
            📖
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-lg font-extrabold leading-tight">తెలుగు లోగిలి – 1</p>
            <p className="text-xs font-medium text-white/90 mt-0.5">
              పాఠాలు 9–18 · {subjectStats.telugu.lessons} పాఠాలు · 3 అపోహల పోస్టర్లు
            </p>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/25">
              <div
                className="h-full rounded-full bg-[#ffc83d] transition-all"
                style={{
                  width: `${
                    subjectStats.telugu.total
                      ? Math.round((subjectStats.telugu.done / subjectStats.telugu.total) * 100)
                      : 0
                  }%`,
                }}
              />
            </div>
          </div>
          <span className="rounded-xl bg-[#ffc83d] px-2.5 py-1 text-xs font-extrabold text-[#3c2a00] shrink-0">
            {subjectStats.telugu.done}/{subjectStats.telugu.total} ⭐
          </span>
        </button>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => onOpenSubject('english')}
            className="text-left flex items-center gap-3.5 rounded-[22px] border-2 border-[#2b6fb3] bg-gradient-to-r from-[#2466a8] to-[#3480cb] p-4 text-white shadow-[0_4px_0_#184775] active:translate-y-0.5 active:shadow-[0_2px_0_#184775] transition cursor-pointer"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/20 text-2xl">
              🔤
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-base font-extrabold leading-tight">English – Blossoms</p>
              <p className="text-xs text-white/90 mt-0.5">Units 3–6 · 2 Posters</p>
              <p className="text-[11px] font-bold text-[#ffe680] mt-1">
                {subjectStats.english.done}/{subjectStats.english.total} ⭐
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onOpenSubject('maths')}
            className="text-left flex items-center gap-3.5 rounded-[22px] border-2 border-[#c7426f] bg-gradient-to-r from-[#d43f73] to-[#e45c8a] p-4 text-white shadow-[0_4px_0_#92254b] active:translate-y-0.5 active:shadow-[0_2px_0_#92254b] transition cursor-pointer"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/20 text-2xl">
              🔢
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-base font-extrabold leading-tight">గణితం (Maths Magic)</p>
              <p className="text-xs text-white/90 mt-0.5">Units 4–9 · 3 Posters</p>
              <p className="text-[11px] font-bold text-[#ffe680] mt-1">
                {subjectStats.maths.done}/{subjectStats.maths.total} ⭐
              </p>
            </div>
          </button>
        </div>

        {/* Quick Links: Front Matter & Misconceptions */}
        <div className="grid grid-cols-2 gap-2.5 pt-1">
          <button
            type="button"
            onClick={onOpenFrontMatter}
            className="flex items-center justify-center gap-2 rounded-2xl border-2 border-[#cfe6d8] bg-white px-3 py-3 text-xs sm:text-sm font-extrabold text-[#1b7a45] shadow-sm hover:bg-[#e6f4ea] transition cursor-pointer"
          >
            <span>🇮🇳</span>
            <span>ముఖచిత్రం & గీతాలు</span>
          </button>
          <button
            type="button"
            onClick={onOpenMisconceptions}
            className="flex items-center justify-center gap-2 rounded-2xl border-2 border-[#f3c8d7] bg-[#fff5f8] px-3 py-3 text-xs sm:text-sm font-extrabold text-[#c42a60] shadow-sm hover:bg-[#ffe8f0] transition cursor-pointer"
          >
            <span>💡</span>
            <span>అపోహలు (8 పోస్టర్లు)</span>
          </button>
        </div>
      </section>

      {/* Overall Progress */}
      <section className="rounded-[22px] border-2 border-[#cbe4d4] bg-white p-4 shadow-[0_3px_12px_rgba(27,122,69,0.08)]">
        <div className="flex items-center justify-between gap-2 mb-2">
          <h3 className="text-sm font-extrabold text-[#17302b]">🌱 నా ప్రయాణం</h3>
          <span className="text-xs font-extrabold text-[#1b7a45]">
            {totalCompleted} / {totalSteps} ⭐ ({overallPct}%)
          </span>
        </div>
        <div className="h-3.5 w-full overflow-hidden rounded-full bg-[#e6f4ea]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#1b7a45] to-[#43b672] transition-all duration-500"
            style={{width: `${overallPct}%`}}
          />
        </div>
      </section>
    </div>
  );
};
