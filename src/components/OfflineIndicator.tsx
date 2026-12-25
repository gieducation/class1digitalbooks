import {CloudDownload, Wifi, WifiOff} from 'lucide-react';
import React, {useEffect, useState} from 'react';
import {useOnlineStatus} from '../hooks/useOnlineStatus';

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();
  const [installing, setInstalling] = useState(false);
  useEffect(() => {
    if (!('serviceWorker' in navigator)) return;
    let mounted = true;
    let registration: ServiceWorkerRegistration | undefined;
    const workers = new Set<ServiceWorker>();
    const refresh = () => {
      if (!mounted || !registration) return;
      const worker = registration.installing;
      setInstalling(!!worker && worker.state === 'installing');
      if (worker && !workers.has(worker)) {
        workers.add(worker);
        worker.addEventListener('statechange', refresh);
      }
    };
    void navigator.serviceWorker.getRegistration().then(reg => {
      if (!mounted || !reg) return;
      registration = reg;
      reg.addEventListener('updatefound', refresh);
      refresh();
    }).catch(() => {});
    return () => {
      mounted = false;
      registration?.removeEventListener('updatefound', refresh);
      workers.forEach(worker => worker.removeEventListener('statechange', refresh));
    };
  }, []);
  const downloading = isOnline && installing;
  const Icon = downloading ? CloudDownload : isOnline ? Wifi : WifiOff;
  const label = downloading ? 'Downloading offline lessons' : isOnline ? 'Online' : 'Offline';
  return (
    <span role="status" aria-live="polite" aria-label={label} title={label}
      className={`relative inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border ${downloading
        ? 'border-[#f0c64d] bg-[#fff5d6] text-[#b36b00]' : isOnline
        ? 'border-[#cde3d5] bg-[#e7f3ec] text-[#26754b]'
        : 'border-[#f3b4b4] bg-[#fff0f0] text-[#c62828]'}`}>
      <Icon className="h-5 w-5" aria-hidden="true" />
      {downloading && <span aria-hidden="true" className="absolute bottom-1 left-2 right-2 h-0.5 overflow-hidden rounded-full bg-[#f0c64d]"><span className="block h-full w-1/2 rounded-full bg-[#b36b00] motion-safe:animate-pulse" /></span>}
    </span>
  );
};
