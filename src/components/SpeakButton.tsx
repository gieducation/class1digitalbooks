import {Pause, Play, Volume2} from 'lucide-react';
import React, {useId} from 'react';
import {useSpeechState} from '../hooks/useSpeechState';
import {isSpeechActiveFor, speakText} from '../lib/audio';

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
  const sourceId = useId();
  const speech = useSpeechState();
  const cleanText = text.trim();
  const isActive = isSpeechActiveFor(speech, sourceId, cleanText, lang);
  const isPlaying = isActive && speech.status === 'playing';
  const isPaused = isActive && speech.status === 'paused';

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    // 1st tap: Play | 2nd tap: Pause | 3rd tap: Resume / Repeat
    speakText(text, lang, onToast, {sourceId, toggle: true});
  };

  if (label) {
    return (
      <button
        type="button"
        onClick={handleClick}
        className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-sm font-semibold active:scale-[0.97] transition whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer ${
          isPlaying
            ? 'bg-[#e6f7ec] border-[#1b7a45] text-[#145a32] ring-2 ring-[#1b7a45]/25'
            : isPaused
            ? 'bg-[#fff4d4] border-[#d99a0e] text-[#6b4700] ring-2 ring-[#d99a0e]/25'
            : 'bg-[#fff3cc] border-[#e6b422] text-[#5a3b00] hover:bg-[#ffe89e]'
        }`}
        aria-label={isPlaying ? 'పాజ్ చేయి' : isPaused ? 'కొనసాగించు' : label}
        aria-pressed={isActive}
      >
        {isPlaying ? (
          <Pause className="h-4 w-4 shrink-0 fill-current" />
        ) : isPaused ? (
          <Play className="h-4 w-4 shrink-0 fill-current" />
        ) : (
          <Volume2 className="h-4 w-4 shrink-0" />
        )}
        <span>{isPlaying ? 'పాజ్' : isPaused ? 'కొనసాగించు' : label}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`inline-flex items-center justify-center rounded-full border active:scale-95 transition shrink-0 cursor-pointer ${
        isPlaying
          ? 'bg-[#e6f7ec] border-[#1b7a45] text-[#145a32] ring-2 ring-[#1b7a45]/25'
          : isPaused
          ? 'bg-[#fff4d4] border-[#d99a0e] text-[#6b4700] ring-2 ring-[#d99a0e]/25'
          : 'bg-[#fff3cc] border-[#e6b422] text-[#5a3b00] hover:bg-[#ffe89e]'
      } ${size === 'sm' ? 'h-10 w-10 min-w-[40px]' : 'h-11 w-11 min-w-[44px]'}`}
      aria-label={isPlaying ? 'పాజ్ చేయి' : isPaused ? 'కొనసాగించు' : `వినండి: ${cleanText.slice(0, 24)}`}
      aria-pressed={isActive}
      title={isPlaying ? 'పాజ్' : isPaused ? 'కొనసాగించు' : 'వినండి'}
    >
      {isPlaying ? (
        <Pause className={size === 'sm' ? 'h-4 w-4 fill-current' : 'h-5 w-5 fill-current'} />
      ) : isPaused ? (
        <Play className={size === 'sm' ? 'h-4 w-4 fill-current ml-0.5' : 'h-5 w-5 fill-current ml-0.5'} />
      ) : (
        <Volume2 className={size === 'sm' ? 'h-4 w-4' : 'h-5 w-5'} />
      )}
    </button>
  );
};
