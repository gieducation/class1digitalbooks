import {BookOpen, PencilLine} from 'lucide-react';
import React, {useState} from 'react';
import {getTextbookLesson, getTextbookStepCount} from '../data/textbookIndex';
import type {SelfCheckLevel, SubjectId, UnitLesson} from '../types/curriculum';

interface SubjectHubViewProps {
  subject: SubjectId;
  lessons: UnitLesson[];
  completedMap: Record<string, boolean>;
  levels: Record<string, SelfCheckLevel>;
  onSelectLesson: (lesson: UnitLesson, mode: 'tb' | 'wb') => void;
  onOpenFrontMatter?: (sectionId: string) => void;
  onOpenMisconceptions: (subject: SubjectId) => void;
}

const META: Record<
  SubjectId,
  {title: string; subtitle: string; emoji: string; accent: string; posterCount: number; badgeBg: string}
> = {
  telugu: {
    title: 'తెలుగు లోగిలి – 1',
    subtitle: 'పాఠాలు 9–18 · TB & WB సమీకృతం',
    emoji: '📖',
    accent: 'from-[#1b7a45] to-[#269658]',
    posterCount: 3,
    badgeBg: 'bg-[#e6f4ea] text-[#1b7a45]',
  },
  english: {
    title: 'English – Blossoms – 1',
    subtitle: 'Units 3–6 · Pages 67–134',
    emoji: '🔤',
    accent: 'from-[#2466a8] to-[#3480cb]',
    posterCount: 2,
    badgeBg: 'bg-[#e7f2fc] text-[#1f5c99]',
  },
  maths: {
    title: 'Maths Magic – 1 (గణితంతో గమ్మత్తు)',
    subtitle: 'Units 4–9 · Pages 135–196',
    emoji: '🔢',
    accent: 'from-[#d43f73] to-[#e45c8a]',
    posterCount: 3,
    badgeBg: 'bg-[#fdebf1] text-[#b42c5c]',
  },
};

const LEVEL_EMOJI: Record<SelfCheckLevel, string> = {
  stream: '🌊',
  mountain: '⛰️',
  sky: '☁️',
};

export const SubjectHubView: React.FC<SubjectHubViewProps> = ({
  subject,
  lessons,
  completedMap,
  levels,
  onSelectLesson,
  onOpenFrontMatter,
  onOpenMisconceptions,
}) => {
  const [hubMode, setHubMode] = useState<'tb' | 'wb'>('wb');
  const m = META[subject];
  const tbReadyCount = lessons.filter((l) => !!getTextbookLesson(l.id)).length;
  const totalSteps = lessons.reduce((acc, l) => acc + l.steps.length, 0);
  const doneSteps = lessons.reduce(
    (acc, l) => acc + l.steps.filter((s) => completedMap[`${l.id}:${s.id}`]).length,
    0,
  );
  const pct = totalSteps > 0 ? Math.round((doneSteps / totalSteps) * 100) : 0;

  return (
    <div className="space-y-4">
      {/* Subject Hero Header */}
      <section className={`rounded-[24px] bg-gradient-to-r ${m.accent} p-5 text-white shadow-md`}>
        <div className="flex items-center gap-3.5">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/20 text-3xl">
            {m.emoji}
          </span>
          <div className="min-w-0 flex-1">
            <h2 className="text-xl font-extrabold leading-tight">{m.title}</h2>
            <p className="text-xs font-medium text-white/90 mt-0.5">{m.subtitle}</p>
            <div className="mt-2.5 flex items-center gap-2">
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/25">
                <div
                  className="h-full rounded-full bg-[#ffc83d] transition-all"
                  style={{width: `${pct}%`}}
                />
              </div>
              <span className="text-xs font-extrabold whitespace-nowrap tabular-nums">
                {doneSteps}/{totalSteps} ⭐
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Textbook / Workbook Mode Switcher */}
      <div
        role="tablist"
        aria-label="పుస్తక విభాగం"
        className="grid grid-cols-2 gap-1.5 rounded-2xl border border-[#cde3d5] bg-[#eef6f1] p-1.5"
      >
        <button
          type="button"
          role="tab"
          aria-selected={hubMode === 'tb'}
          onClick={() => setHubMode('tb')}
          className={`flex items-center justify-center gap-2 rounded-xl py-2.5 px-3 text-xs sm:text-sm font-extrabold transition cursor-pointer whitespace-nowrap ${
            hubMode === 'tb'
              ? 'bg-[#2466a8] text-white shadow-sm'
              : 'text-[#2c4f6e] hover:bg-white/70'
          }`}
        >
          <BookOpen className="h-4 w-4 shrink-0" />
          <span>పాఠ్యపుస్తకం (TB{tbReadyCount > 0 ? ` · ${tbReadyCount}` : ''})</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={hubMode === 'wb'}
          onClick={() => setHubMode('wb')}
          className={`flex items-center justify-center gap-2 rounded-xl py-2.5 px-3 text-xs sm:text-sm font-extrabold transition cursor-pointer whitespace-nowrap ${
            hubMode === 'wb'
              ? 'bg-[#1b7a45] text-white shadow-sm'
              : 'text-[#2b5240] hover:bg-white/70'
          }`}
        >
          <PencilLine className="h-4 w-4 shrink-0" />
          <span>వర్క్‌బుక్ (WB · {lessons.length})</span>
        </button>
      </div>

      {/* Telugu Front & Back Matter quick buttons */}
      {subject === 'telugu' && onOpenFrontMatter && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {[
            {id: 'cover', emoji: '📘', label: 'ముఖచిత్రం'},
            {id: 'index', emoji: '🗂️', label: 'విషయసూచిక'},
            {id: 'telugu-talli', emoji: '🪔', label: 'మా తెలుగు తల్లి'},
            {id: 'songs', emoji: '🇮🇳', label: 'గీతాలు, ప్రతిజ్ఞ'},
            {id: 'padyalu', emoji: '🎶', label: 'పద్యరత్నాలు'},
            {id: 'sookthulu', emoji: '🌟', label: 'సూక్తులు & అంకెలు'},
            {id: 'gunintalu', emoji: '🔤', label: 'గుణింతాల పట్టిక'},
            {id: 'mindmap-te', emoji: '🧠', label: 'భావనాపటం'},
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onOpenFrontMatter(item.id)}
              className="flex flex-col items-center justify-center gap-1 rounded-2xl border border-[#d4e8db] bg-white px-2 py-2.5 text-center text-xs font-extrabold text-[#17302b] hover:bg-[#e6f4ea] transition cursor-pointer"
            >
              <span className="text-lg">{item.emoji}</span>
              <span className="leading-tight whitespace-nowrap">{item.label}</span>
            </button>
          ))}
        </div>
      )}

      {/* English Blossoms Front & Back Matter quick buttons */}
      {subject === 'english' && onOpenFrontMatter && (
        <div className="grid grid-cols-3 gap-2">
          {[
            {id: 'en-index', emoji: '📑', label: 'Contents'},
            {id: 'en-nipun', emoji: '🎯', label: 'NIPUN & NEP'},
            {id: 'en-mindmap', emoji: '🧠', label: 'Mind Map'},
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onOpenFrontMatter(item.id)}
              className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-1.5 rounded-2xl border border-[#b9d7f5] bg-white px-2 py-2.5 text-[11px] sm:text-xs font-extrabold text-[#1d5a99] hover:bg-[#e7f2fc] transition cursor-pointer"
            >
              <span className="text-base">{item.emoji}</span>
              <span className="whitespace-nowrap">{item.label}</span>
            </button>
          ))}
        </div>
      )}

      {/* Maths Magic Front/Back Matter quick buttons */}
      {subject === 'maths' && onOpenFrontMatter && (
        <div className="grid grid-cols-3 gap-2">
          {[
            {id: 'ma-index', emoji: '📑', label: 'Contents'},
            {id: 'ma-nipun', emoji: '🎯', label: 'NIPUN & NEP'},
            {id: 'ma-mindmap', emoji: '🧠', label: 'Mind Map'},
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onOpenFrontMatter(item.id)}
              className="flex items-center justify-center gap-2 rounded-2xl border border-[#f2c6d5] bg-white px-3 py-2.5 text-xs font-extrabold text-[#b42c5c] hover:bg-[#fdebf1] transition cursor-pointer"
            >
              <span className="text-base">{item.emoji}</span>
              <span className="whitespace-nowrap">{item.label}</span>
            </button>
          ))}
        </div>
      )}

      {/* Misconceptions Button */}
      <button
        type="button"
        onClick={() => onOpenMisconceptions(subject)}
        className="w-full flex items-center justify-between gap-3 rounded-2xl border-2 border-[#f2c6d5] bg-[#fff5f8] px-4 py-3 text-left text-sm font-extrabold text-[#c42a60] hover:bg-[#ffe8f0] transition cursor-pointer"
      >
        <span>💡 అపోహల పోస్టర్లు ({m.posterCount} Misconception Posters)</span>
        <span className="rounded-lg bg-white px-2 py-0.5 text-xs border border-[#f2c6d5] whitespace-nowrap shrink-0">
          తెరవండి →
        </span>
      </button>

      {/* 2-Column Lesson Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {lessons.map((lesson) => {
          const tbLesson = getTextbookLesson(lesson.id);
          const tbTotal = tbLesson ? getTextbookStepCount(lesson.id) : 0;
          const tbDone = tbLesson
            ? tbLesson.steps.filter((s) => s.card.type !== 'continued' && completedMap[`tb:${lesson.id}:${s.id}`]).length
            : 0;
          const lDone = lesson.steps.filter((s) => completedMap[`${lesson.id}:${s.id}`]).length;
          const lTotal = lesson.steps.length;
          const isComplete = hubMode === 'tb' ? tbTotal > 0 && tbDone >= tbTotal : lDone >= lTotal && lTotal > 0;
          const level = levels[lesson.id];
          const openMode: 'tb' | 'wb' = hubMode === 'tb' && tbLesson ? 'tb' : 'wb';

          return (
            <button
              key={lesson.id}
              type="button"
              onClick={() => onSelectLesson(lesson, openMode)}
              className={`group text-left flex flex-col justify-between rounded-[22px] border-2 bg-white p-4 shadow-[0_3px_12px_rgba(27,122,69,0.08)] hover:-translate-y-0.5 transition cursor-pointer ${
                hubMode === 'tb' && tbLesson
                  ? 'border-[#b9d7f5] hover:border-[#2466a8]'
                  : 'border-[#cbe4d4] hover:border-[#1b7a45]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                  <span className={hubMode === 'tb' && tbLesson ? 'text-[#1f5c99]' : 'text-[#1b7a45]'}>
                    {lesson.number} · {lesson.focusBadge}
                  </span>
                  <span className="text-[#5a7568] whitespace-nowrap">{lesson.month}</span>
                </div>
                <h3 className="mt-1.5 text-lg font-extrabold text-[#17302b] leading-snug group-hover:text-[#1b7a45]">
                  {lesson.title}
                </h3>
                <p className="mt-0.5 text-xs text-[#4f6a5c] line-clamp-2">
                  {hubMode === 'tb' && tbLesson ? tbLesson.subtitle : lesson.subtitle}
                </p>
              </div>

              <div className="mt-3 flex items-center justify-between gap-2 pt-2.5 border-t border-[#e8f2ec] text-[11px] font-extrabold">
                <span className="text-[#2b5240]">
                  {tbLesson
                    ? tbLesson.partStatus === 'partial'
                      ? 'TB పార్ట్ 1 · WB సిద్ధం'
                      : 'TB & WB సిద్ధం'
                    : 'WB సిద్ధం · TB త్వరలో'}
                </span>
                <div className="flex items-center gap-1.5 text-xs tabular-nums whitespace-nowrap">
                  {level && <span title={level}>{LEVEL_EMOJI[level]}</span>}
                  {hubMode === 'tb' && tbLesson ? (
                    <span className={isComplete ? 'text-[#1b7a45]' : 'text-[#1f5c99]'}>
                      {tbDone}/{tbTotal} 📘
                    </span>
                  ) : (
                    <span className={isComplete ? 'text-[#1b7a45]' : 'text-[#876200]'}>
                      {lDone}/{lTotal} {isComplete ? '✅' : '⭐'}
                    </span>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </section>
    </div>
  );
};

