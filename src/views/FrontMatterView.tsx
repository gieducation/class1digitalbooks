import {ArrowLeft} from 'lucide-react';
import React, {useState} from 'react';
import {SpeakButton} from '../components/SpeakButton';
import {FRONT_MATTER_SECTIONS} from '../data/frontMatter';
import {assetUrl} from '../lib/assetUrl';

interface FrontMatterViewProps {
  onBack: () => void;
  initialSectionId?: string;
}

export const FrontMatterView: React.FC<FrontMatterViewProps> = ({
  onBack,
  initialSectionId = 'cover',
}) => {
  const [activeId, setActiveId] = useState(initialSectionId);
  const current =
    FRONT_MATTER_SECTIONS.find((s) => s.id === activeId) ?? FRONT_MATTER_SECTIONS[0];

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#c6e0cf] bg-white px-3 py-2 text-sm font-bold text-[#1b7a45] hover:bg-[#e6f4ea] cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>వెనుకకు</span>
        </button>
        <h2 className="text-base font-extrabold text-[#17302b] truncate">
          ముఖచిత్రం, రాజ్యాంగం & గీతాలు
        </h2>
      </div>

      {/* Horizontal pill tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
        {FRONT_MATTER_SECTIONS.map((sec) => {
          const active = sec.id === current.id;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => setActiveId(sec.id)}
              className={`shrink-0 rounded-full px-3.5 py-2 text-xs font-extrabold transition cursor-pointer whitespace-nowrap ${
                active
                  ? 'bg-[#1b7a45] text-white shadow-sm'
                  : 'border border-[#cbe4d4] bg-white text-[#17302b] hover:bg-[#e6f4ea]'
              }`}
            >
              {sec.emoji} {sec.label}
            </button>
          );
        })}
      </div>

      <article className="rounded-[24px] border-2 border-[#cbe4d4] bg-white p-5 shadow-[0_3px_14px_rgba(27,122,69,0.08)] space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-lg font-extrabold text-[#1b7a45]">{current.title}</h3>
            {current.subtitle && (
              <p className="text-xs font-semibold text-[#4a6658] mt-0.5">{current.subtitle}</p>
            )}
          </div>
          {current.paragraphs && (
            <SpeakButton
              text={current.paragraphs.join(' ')}
              lang={current.speakLang ?? 'te-IN'}
              size="sm"
            />
          )}
        </div>

        {current.image && (
          <div className="overflow-hidden rounded-2xl border border-[#d6e8dc] bg-[#f6fbf7]">
            <img
              src={assetUrl(current.image)}
              alt={current.title}
              className="mx-auto max-h-80 w-full object-contain"
            />
          </div>
        )}

        {current.secondaryImage && (
          <div className="flex items-center gap-3 rounded-2xl border border-[#e3efe7] bg-[#f6fbf7] p-3">
            <img
              src={assetUrl(current.secondaryImage)}
              alt={current.secondaryCaption ?? ''}
              className="h-20 w-16 rounded-xl object-cover border border-[#cbe4d4]"
            />
            <p className="text-sm font-bold text-[#17302b]">{current.secondaryCaption}</p>
          </div>
        )}

        {current.paragraphs && (
          <div className="space-y-2.5 text-sm leading-relaxed text-[#253f35]">
            {current.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        )}

        {current.bullets && (
          <div className="space-y-2">
            {current.bullets.map((b, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-[#d6e8dc] bg-[#f6fbf7] px-3.5 py-2.5"
              >
                {b.heading && (
                  <p className="text-sm font-extrabold text-[#1b7a45]">{b.heading}</p>
                )}
                <p className="text-xs sm:text-sm text-[#2c4a3e] mt-0.5 leading-relaxed">{b.text}</p>
              </div>
            ))}
          </div>
        )}

        {current.verses && (
          <div className="space-y-3">
            {current.verses.map((v, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-[#d6e8dc] bg-[#f6fbf7] p-4 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h4 className="text-sm font-extrabold text-[#1b7a45]">{v.title}</h4>
                    {v.author && <p className="text-[11px] font-semibold text-[#5a7568]">{v.author}</p>}
                  </div>
                  <SpeakButton
                    text={v.lines.join(' ')}
                    lang={v.lang}
                    size="sm"
                  />
                </div>
                <div className="space-y-1 text-sm leading-relaxed text-[#17302b]">
                  {v.lines.map((line, li) => (
                    <p key={li}>{line}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </article>
    </div>
  );
};
