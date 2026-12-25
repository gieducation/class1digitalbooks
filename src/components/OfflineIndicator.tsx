import {CloudDownload, Wifi, WifiOff} from 'lucide-react';
import React, {useEffect, useState} from 'react';
import {useOnlineStatus} from '../hooks/useOnlineStatus';

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!('serviceWorker' in navigator) || !('caches' in window)) return;
    let mounted = true;
    let generation = 0;
    let registration: ServiceWorkerRegistration | undefined;
    const inspect = async () => {
      const current = ++generation;
      try {
        if (!registration) return;
        const names = await caches.keys();
        const pack = names.find(name => name.includes('precache') && name.includes(registration!.scope));
        const cached = !!pack && !!registration.active &&
          (await (await caches.open(pack)).keys()).length > 0;
        if (mounted && current === generation) setReady(cached);
      } catch {
        if (mounted && current === generation) setReady(false);
      }
    };
    const refresh = () => { void inspect(); };
    void navigator.serviceWorker.ready.then(reg => {
      if (!mounted) return;
      registration = reg;
      refresh();
      reg.addEventListener('updatefound', refresh);
    });
    navigator.serviceWorker.addEventListener('controllerchange', refresh);
    return () => {
      mounted = false;
      registration?.removeEventListener('updatefound', refresh);
      navigator.serviceWorker.removeEventListener('controllerchange', refresh);
    };
  }, []);

  const downloading = isOnline && !ready;
  const Icon = !isOnline ? WifiOff : ready ? Wifi : CloudDownload;
  const label = !isOnline ? 'ఇంటర్నెట్ లేదు' : ready
    ? 'ఇంటర్నెట్ ఉంది · ఆఫ్‌లైన్ పాఠాలు సిద్ధం'
    : 'ఆఫ్‌లైన్ పాఠాలు సిద్ధమవుతున్నాయి';
  return (
    <span role="status" aria-live="polite" aria-label={label} title={label}
      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border ${!isOnline
        ? 'border-[#f3b4b4] bg-[#fff0f0] text-[#c62828]'
        : ready ? 'border-[#cde3d5] bg-[#e7f3ec] text-[#26754b]'
        : 'border-[#f0c64d] bg-[#fff5d6] text-[#b36b00]'}`}>
      <Icon className={`h-5 w-5 ${downloading ? 'motion-safe:animate-bounce' : ''}`} aria-hidden="true" />
    </span>
  );
};
