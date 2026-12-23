import {useEffect, useState} from 'react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{outcome: 'accepted' | 'dismissed'; platform: string}>;
}

// Capture the install prompt globally so no component misses an early browser event.
let sharedPrompt: BeforeInstallPromptEvent | null = null;
const promptListeners = new Set<(event: BeforeInstallPromptEvent | null) => void>();

function notifyPromptChange(next: BeforeInstallPromptEvent | null) {
  sharedPrompt = next;
  promptListeners.forEach((cb) => cb(next));
}

if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (e: Event) => {
    e.preventDefault();
    notifyPromptChange(e as BeforeInstallPromptEvent);
  });
}

export function usePWAInstall() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(
    () => sharedPrompt,
  );
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [isInAppBrowser, setIsInAppBrowser] = useState(false);

  useEffect(() => {
    const checkStandalone = () =>
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as {standalone?: boolean}).standalone === true;

    setIsInstalled(checkStandalone());

    const ua = window.navigator.userAgent.toLowerCase();
    setIsIOS(/iphone|ipad|ipod/.test(ua));
    setIsInAppBrowser(/whatsapp|fbav|fban|instagram|wv\)|webview/.test(ua));

    const handleChange = (next: BeforeInstallPromptEvent | null) => {
      setDeferredPrompt(next);
    };
    promptListeners.add(handleChange);
    // Sync immediately in case the event fired between render and effect.
    setDeferredPrompt(sharedPrompt);

    const onInstalled = () => {
      setIsInstalled(true);
      notifyPromptChange(null);
    };
    window.addEventListener('appinstalled', onInstalled);

    return () => {
      promptListeners.delete(handleChange);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  const install = async (): Promise<'accepted' | 'dismissed' | 'unavailable'> => {
    const promptEvent = deferredPrompt ?? sharedPrompt;
    if (!promptEvent) return 'unavailable';

    try {
      await promptEvent.prompt();
      const {outcome} = await promptEvent.userChoice;
      notifyPromptChange(null);
      if (outcome === 'accepted') {
        setIsInstalled(true);
        return 'accepted';
      }
      return 'dismissed';
    } catch {
      notifyPromptChange(null);
      return 'unavailable';
    }
  };

  return {
    isInstallable: Boolean(deferredPrompt),
    isInstalled,
    isIOS,
    isInAppBrowser,
    install,
  };
}
