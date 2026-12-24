import {WifiOff} from 'lucide-react';
import React from 'react';
import {useOnlineStatus} from '../hooks/useOnlineStatus';

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <span
      role="status"
      aria-label="Offline — saved lessons available"
      title="Offline — saved lessons available"
      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#cde3d5] bg-[#e7f3ec] text-[#26754b]"
    >
      <WifiOff className="h-4 w-4" aria-hidden="true" />
    </span>
  );
};
