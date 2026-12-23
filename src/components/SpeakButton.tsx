import {Volume2} from 'lucide-react';
import React from 'react';
import {speakText} from '../lib/audio';

interface SpeakButtonProps {
  text: string;
  lang?: 'te-IN' | 'en-IN';
  onToast?: (msg: string) => void;
  label?: string;
  size?: 'sm' | 'md';
}

export const SpeakButton: React.FC<SpeakButtonProps> = ({
  text,
  lang = 'te-IN',
  onToast,
  label,
  size = 'md',
}) => {
  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    speakText(text, lang, onToast);
  };

  if (label) {
    return (
      <button
        type="button"
        onClick={handleClick}
        className="inline-flex items-center gap-2 rounded-xl bg-[#fff3cc] border border-[#e6b422] px-3.5 py-2 text-sm font-semibold text-[#5a3b00] hover:bg-[#ffe89e] active:scale-[0.97] transition whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer"
        aria-label={label}
      >
        <Volume2 className="h-4 w-4 shrink-0" />
        <span>{label}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`inline-flex items-center justify-center rounded-full bg-[#fff3cc] border border-[#e6b422] text-[#5a3b00] hover:bg-[#ffe89e] active:scale-95 transition shrink-0 cursor-pointer ${
        size === 'sm' ? 'h-10 w-10 min-w-[40px]' : 'h-11 w-11 min-w-[44px]'
      }`}
      aria-label={`వినండి: ${text.slice(0, 24)}`}
      title="వినండి"
    >
      <Volume2 className={size === 'sm' ? 'h-4 w-4' : 'h-5 w-5'} />
    </button>
  );
};
