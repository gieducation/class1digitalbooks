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
    const inspect = async () => {
      try {
        const registration = await navigator.serviceWorker.ready;
        if (!mounted) return;
        const names = await caches.keys();
        const pack = names.find(name => name.includes('precache') && name.includes(registration.scope));
        if (!pack) return;
        const cache = await caches.open(pack);
        const keys = await cache.keys();
        if (!keys.length) return;
        if (mounted) setReady(true);
        let bytes = 0;
        for (const key of keys) {
          const response = await cache.match(key);
          if (response && response.type !== 'opaque') bytes += (await response.blob()).size;
        }
        if (mounted) setSizeMB(Math.round(bytes / 1024 / 1024 * 10) / 10);
      } catch {
        // Do not claim offline readiness when the cache cannot be checked.
      }
    };
    void inspect();
    const onChange = () => { void inspect(); };
    navigator.serviceWorker.addEventListener('controllerchange', onChange);
    return () => {
      mounted = false;
      navigator.serviceWorker.removeEventListener('controllerchange', onChange);
    };
  }, []);

  const label = !isOnline ? 'Offline' : ready ? 'Online' : 'Downloading';
  const detail = ready
    ? 'ఆఫ్‌లైన్ సిద్ధం' + (sizeMB !== null ? ' · ' + sizeMB + ' MB' : '')
    : isOnline ? 'పాఠాలు సిద్ధమవుతున్నాయి' : 'ఆఫ్‌లైన్ ప్యాక్ సిద్ధం కాలేదు';
  const Icon = !isOnline ? WifiOff : ready ? Wifi : CloudDownload;
  return (
    <span role="status" aria-label={label + ' · ' + detail} title={label + ' · ' + detail}
      className={`inline-flex h-8 shrink-0 items-center justify-center gap-1 rounded-full border px-2 text-xs font-bold ${!isOnline
        ? 'border-[#f3b4b4] bg-[#fff0f0] text-[#c62828]'
        : ready ? 'border-[#cde3d5] bg-[#e7f3ec] text-[#26754b]'
        : 'border-[#f0c64d] bg-[#fff5d6] text-[#765400]'}`}>
      <Icon className="h-4 w-4" aria-hidden="true" />
      <span>{label}</span>
      {ready && <CloudCheck className="hidden sm:inline h-4 w-4" aria-hidden="true" />}
      {ready && sizeMB !== null && <span className="hidden sm:inline">{sizeMB} MB</span>}
    </span>
  );
};
