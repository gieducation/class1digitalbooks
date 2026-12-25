import {CloudDownload, CloudCheck, WifiOff} from 'lucide-react';
import React, {useEffect, useState} from 'react';
import {useOnlineStatus} from '../hooks/useOnlineStatus';

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!('serviceWorker' in navigator)) return;
    let mounted = true;
    navigator.serviceWorker.ready.then(() => {
      if (mounted) setReady(true);
    }).catch(() => {});
    return () => { mounted = false; };
  }, []);

  const label = ready
    ? (isOnline ? 'ఆఫ్‌లైన్ సిద్ధం' : 'ఆఫ్‌లైన్‌లో ఉంది')
    : (isOnline ? 'పాఠాలు సిద్ధమవుతున్నాయి' : 'ఇంటర్నెట్ లేదు');
  const Icon = !isOnline ? WifiOff : ready ? CloudCheck : CloudDownload;

  return (
    <span
      role="status"
      aria-label={label}
      title={label}
      className={`inline-flex h-8 shrink-0 items-center justify-center gap-1 rounded-full border px-2 text-xs font-bold ${ready
        ? 'border-[#cde3d5] bg-[#e7f3ec] text-[#26754b]'
        : 'border-[#f0c64d] bg-[#fff5d6] text-[#765400]'}`}
    >
      <Icon className="h-4 w-4" aria-hidden="true" />
      <span className="hidden sm:inline">{label}</span>
    </span>
  );
};
