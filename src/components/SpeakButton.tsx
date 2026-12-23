import {Pause, Play, RotateCcw, Square, Volume2} from 'lucide-react';
import React, {useId} from 'react';
import {useSpeechState} from '../hooks/useSpeechState';
import {
  isSpeechActiveFor,
  pauseSpeech,
  replaySpeech,
  resumeSpeech,
  speakText,
  stopSpeech,
} from '../lib/audio';

interface SpeakButtonProps {
  text: string;
  lang?: 'te-IN' | 'en-IN';
  onToast?: (msg: string) => void;
  label?: string;
  size?: 'sm' | 'md';
}

const LONG_TEXT_THRESHOLD = 90;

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
  const showInlineControls = Boolean(label) || cleanText.length > LONG_TEXT_THRESHOLD;

  const handlePlayToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    speakText(text, lang, onToast, {sourceId, toggle: true});
  };

  const handlePauseResume = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isPlaying) {
      pauseSpeech();
    } else {
      resumeSpeech();
    }
  };

  const handleReplay = (e: React.MouseEvent) => {
    e.stopPropagation();
    replaySpeech();
  };

  const handleStop = (e: React.MouseEvent) => {
    e.stopPropagation();
    stopSpeech();
  };

  // Active state on labeled or longer passages: sleek inline Pause/Resume · Replay · Stop pill (no popup!)
  if (isActive && showInlineControls) {
    return (
      <div
        role="group"
        aria-label="వాయిస్ నియంత్రణ"
        onClick={(e) => e.stopPropagation()}
        className={`inline-flex items-center gap-1 rounded-full border-2 p-1 shadow-sm shrink-0 transition ${
          isPlaying
            ? 'border-[#1b7a45] bg-[#eefaf2]'
            : 'border-[#d99a0e] bg-[#fffaf0]'
        }`}
      >
        <button
          type="button"
          onClick={handlePauseResume}
          aria-label={isPlaying ? 'పాజ్ చేయి' : 'కొనసాగించు'}
          title={isPlaying ? 'పాజ్' : 'కొనసాగించు'}
          className={`inline-flex h-8 w-8 items-center justify-center rounded-full text-white active:scale-95 transition cursor-pointer ${
            isPlaying ? 'bg-[#1b7a45] hover:bg-[#156337]' : 'bg-[#d99a0e] hover:bg-[#b88009]'
          }`}
        >
          {isPlaying ? (
            <Pause className="h-3.5 w-3.5 fill-current" />
          ) : (
            <Play className="h-3.5 w-3.5 fill-current ml-0.5" />
          )}
        </button>

        <button
          type="button"
          onClick={handleReplay}
          aria-label="మళ్ళీ వినండి"
          title="మళ్ళీ వినండి"
          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#e6b422] bg-[#fff3cc] text-[#5a3b00] hover:bg-[#ffe89e] active:scale-95 transition cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </button>

        <button
          type="button"
          onClick={handleStop}
          aria-label="ఆపండి"
          title="ఆపండి"
          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#e0527d] bg-[#ffe8ec] text-[#9e1c47] hover:bg-[#ffd6de] active:scale-95 transition cursor-pointer"
        >
          <Square className="h-3 w-3 fill-current" />
        </button>

        {label && speech.chunkCount > 1 && (
          <span
            className={`px-1.5 text-[11px] font-extrabold tabular-nums ${
              isPlaying ? 'text-[#1b7a45]' : 'text-[#8c6100]'
            }`}
          >
            {speech.chunkIndex + 1}/{speech.chunkCount}
          </span>
        )}
      </div>
    );
  }

  // Idle labeled button
  if (label) {
    return (
      <button
        type="button"
        onClick={handlePlayToggle}
        className="inline-flex items-center gap-2 rounded-xl bg-[#fff3cc] border border-[#e6b422] px-3.5 py-2 text-sm font-semibold text-[#5a3b00] hover:bg-[#ffe89e] active:scale-[0.97] transition whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer"
        aria-label={label}
        aria-pressed={false}
      >
        <Volume2 className="h-4 w-4 shrink-0" />
        <span>{label}</span>
      </button>
    );
  }

  // Icon-only button: crisp 1-tap Play → Stop → Play
  return (
    <button
      type="button"
      onClick={handlePlayToggle}
      className={`inline-flex items-center justify-center rounded-full border active:scale-95 transition shrink-0 cursor-pointer ${
        isActive
          ? 'bg-[#ffe8ec] border-[#e0527d] text-[#9e1c47] ring-2 ring-[#e0527d]/25'
          : 'bg-[#fff3cc] border-[#e6b422] text-[#5a3b00] hover:bg-[#ffe89e]'
      } ${size === 'sm' ? 'h-10 w-10 min-w-[40px]' : 'h-11 w-11 min-w-[44px]'}`}
      aria-label={isActive ? 'ఆపండి' : `వినండి: ${cleanText.slice(0, 24)}`}
      aria-pressed={isActive}
      title={isActive ? 'ఆపండి' : 'వినండి'}
    >
      {isActive ? (
        <Square className={size === 'sm' ? 'h-3.5 w-3.5 fill-current' : 'h-4 w-4 fill-current'} />
      ) : (
        <Volume2 className={size === 'sm' ? 'h-4 w-4' : 'h-5 w-5'} />
      )}
    </button>
  );
};
