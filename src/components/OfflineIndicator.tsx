import {CloudDownload, CloudCheck, Wifi, WifiOff} from 'lucide-react';
import React, {useEffect, useState} from 'react';
import {useOnlineStatus} from '../hooks/useOnlineStatus';

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();
  const [ready, setReady] = useState(false);
  const [sizeMB, setSizeMB] = useState<number | null>(null);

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
        if (!pack || !registration.active) return;
        const cache = await caches.open(pack);
        const keys = await cache.keys();
        if (!keys.length) return;
        let bytes = 0;
        for (const key of keys) {
          const response = await cache.match(key);
          if (response && response.type !== 'opaque') bytes += (await response.blob()).size;
        }
        if (mounted && current === generation) {
          setSizeMB(Math.round(bytes / 1024 / 1024 * 10) / 10);
          setReady(true);
        }
      } catch {
        // Keep the indicator unready if the cache cannot be inspected.
      }
    };
    const refresh = () => { void inspect(); };
    const onController = () => { void inspect(); };
    void navigator.serviceWorker.ready.then(reg => {
      if (!mounted) return;
      registration = reg;
      refresh();
      reg.addEventListener('updatefound', refresh);
    });
    navigator.serviceWorker.addEventListener('controllerchange', onController);
    return () => {
      mounted = false;
      registration?.removeEventListener('updatefound', refresh);
      navigator.serviceWorker.removeEventListener('controllerchange', onController);
    };
  }, []);

  const label = !isOnline ? (ready ? 'Offline' : 'Paused') : ready ? 'Online' : 'Downloading';
  const detail = ready
    ? 'ఆఫ్‌లైన్ సిద్ధం' + (sizeMB !== null ? ' · ' + sizeMB + ' MB' : '')
    : isOnline ? 'ఆఫ్‌లైన్ పాఠాలు సిద్ధమవుతున్నాయి' : 'ఇంటర్నెట్ వచ్చిన తర్వాత డౌన్‌లోడ్ కొనసాగుతుంది';
  const Icon = !isOnline ? WifiOff : ready ? Wifi : CloudDownload;
  return (
    <span role="status" aria-live="polite" aria-label={label + ' · ' + detail} title={label + ' · ' + detail}
      className={`inline-flex h-8 shrink-0 items-center justify-center gap-1 rounded-full border px-2 text-xs font-bold ${!isOnline
        ? 'border-[#f3b4b4] bg-[#fff0f0] text-[#c62828]'
        : ready ? 'border-[#cde3d5] bg-[#e7f3ec] text-[#26754b]'
        : 'border-[#f0c64d] bg-[#fff5d6] text-[#765400]'}`}>
      <Icon className={`h-4 w-4 ${isOnline && !ready ? 'motion-safe:animate-bounce' : ''}`} aria-hidden="true" />
      {(!ready || label === 'Downloading') && <span>{label}</span>}
      {isOnline && !ready && <span className="inline-block h-1 w-5 overflow-hidden rounded-full bg-[#f0c64d]" aria-hidden="true"><span className="block h-full w-1/2 rounded-full bg-[#a66b00] motion-safe:animate-pulse" /></span>}
      {ready && <CloudCheck className="hidden sm:inline h-4 w-4" aria-hidden="true" />}
      {ready && sizeMB !== null && <span className="hidden sm:inline">{sizeMB} MB</span>}
    </span>
  );
};
