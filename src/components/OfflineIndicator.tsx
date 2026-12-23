import {WifiOff} from 'lucide-react';
import React from 'react';
import {useOnlineStatus} from '../hooks/useOnlineStatus';

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed bottom-20 md:bottom-5 left-4 right-4 md:left-auto md:right-5 z-40 flex items-center justify-center gap-2 rounded-xl bg-[#8c5200] px-4 py-2.5 text-xs font-semibold text-white shadow-lg"
    >
      <WifiOff className="h-4 w-4 shrink-0" />
      <span>ఆఫ్‌లైన్ మోడ్ — సేవ్ చేసిన పాఠాలు పనిచేస్తాయి</span>
    </div>
  );
};
