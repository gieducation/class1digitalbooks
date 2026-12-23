import {ArrowLeft} from 'lucide-react';
import React, {useState} from 'react';
import {MisconceptionCard} from '../components/games/MisconceptionCard';
import type {MisconceptionPoster, SubjectId} from '../types/curriculum';

interface MisconceptionsViewProps {
  posters: MisconceptionPoster[];
  initialFilter?: SubjectId | 'all';
  onBack: () => void;
}

const FILTERS: {id: SubjectId | 'all'; label: string}[] = [
  {id: 'all', label: 'అన్నీ (8)'},
  {id: 'telugu', label: '📖 తెలుగు (3)'},
  {id: 'english', label: '🔤 ఇంగ్లీష్ (2)'},
  {id: 'maths', label: '🔢 గణితం (3)'},
];

export const MisconceptionsView: React.FC<MisconceptionsViewProps> = ({
  posters,
  initialFilter = 'all',
  onBack,
}) => {
  const [filter, setFilter] = useState<SubjectId | 'all'>(initialFilter);
  const shown = filter === 'all' ? posters : posters.filter((p) => p.subject === filter);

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
        <h2 className="text-base font-extrabold text-[#17302b]">
          💡 అపోహలు (Misconception Posters)
        </h2>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFilter(f.id)}
            className={`shrink-0 rounded-full px-3.5 py-2 text-xs font-extrabold whitespace-nowrap cursor-pointer transition ${
              filter === f.id
                ? 'bg-[#c42a60] text-white shadow-sm'
                : 'border border-[#f2c6d5] bg-white text-[#c42a60] hover:bg-[#fff0f5]'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {shown.map((poster) => (
          <MisconceptionCard key={poster.id} poster={poster} />
        ))}
      </div>
    </div>
  );
};
