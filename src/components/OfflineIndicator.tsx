import {Wifi, WifiOff} from 'lucide-react';
import React from 'react';
import {useOnlineStatus} from '../hooks/useOnlineStatus';

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();
  const Icon = isOnline ? Wifi : WifiOff;
  const label = isOnline ? 'Online' : 'Offline';
  return (
    <span role="status" aria-live="polite" aria-label={label} title={label}
      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border ${isOnline
        ? 'border-[#cde3d5] bg-[#e7f3ec] text-[#26754b]'
        : 'border-[#f3b4b4] bg-[#fff0f0] text-[#c62828]'}`}>
      <Icon className="h-5 w-5" aria-hidden="true" />
    </span>
  );
};
