import React, { useEffect, useState } from 'react';
import { Download, Share, X } from 'lucide-react';

function isStandalone() {
  return (
    window.matchMedia?.('(display-mode: standalone)').matches ||
    window.navigator.standalone === true
  );
}

function isIOS() {
  const ua = window.navigator.userAgent || '';
  return /iPad|iPhone|iPod/.test(ua) && !window.MSStream;
}

export default function InstallPWA({ variant = 'icon' }) {
  const [deferred, setDeferred] = useState(null);
  const [installed, setInstalled] = useState(isStandalone());
  const [showIosHint, setShowIosHint] = useState(false);

  useEffect(() => {
    const onPrompt = (e) => {
      e.preventDefault();
      setDeferred(e);
    };
    const onInstalled = () => {
      setInstalled(true);
      setDeferred(null);
    };
    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  if (installed) return null;

  const handleClick = async () => {
    if (deferred) {
      deferred.prompt();
      try {
        await deferred.userChoice;
      } catch (_) {}
      setDeferred(null);
      return;
    }
    if (isIOS()) {
      setShowIosHint(true);
      return;
    }
    // Fallback: hint for desktop browsers without a deferred prompt
    setShowIosHint(true);
  };

  // Hide entirely if we have nothing actionable AND not iOS
  // (Always show — the click handler explains how to install.)

  const Btn =
    variant === 'pill' ? (
      <button
        onClick={handleClick}
        data-testid="install-pwa-btn"
        className="inline-flex items-center gap-2 bg-[#163300] hover:bg-[#0f2400] text-white text-xs sm:text-sm font-semibold rounded-full px-3 sm:px-4 py-2 transition-colors whitespace-nowrap"
      >
        <Download className="w-4 h-4" strokeWidth={2.2} />
        Install app
      </button>
    ) : (
      <button
        onClick={handleClick}
        data-testid="install-pwa-icon"
        title="Install as web app"
        aria-label="Install as web app"
        className="w-9 h-9 flex items-center justify-center rounded-full bg-[#163300] text-white hover:bg-[#0f2400] transition-colors"
      >
        <Download className="w-4 h-4" strokeWidth={2.2} />
      </button>
    );

  return (
    <>
      {Btn}
      {showIosHint && (
        <div
          className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-black/50 px-4"
          onClick={() => setShowIosHint(false)}
          data-testid="install-hint-overlay"
        >
          <div
            className="bg-white w-full max-w-sm rounded-2xl p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-[#163300] font-bold text-base">
                Install Wise on your device
              </h3>
              <button
                onClick={() => setShowIosHint(false)}
                aria-label="Close"
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-[#f4f4f2]"
              >
                <X className="w-4 h-4 text-[#163300]" />
              </button>
            </div>
            {isIOS() ? (
              <ol className="text-sm text-[#3e4242] space-y-2 list-decimal pl-5">
                <li>
                  Tap the <Share className="inline w-4 h-4 -mt-1" /> Share button
                  in Safari.
                </li>
                <li>
                  Choose <span className="font-semibold">Add to Home Screen</span>.
                </li>
                <li>Tap Add — Wise will open like a native app.</li>
              </ol>
            ) : (
              <p className="text-sm text-[#3e4242]">
                Open this site in Chrome or Edge, then choose{' '}
                <span className="font-semibold">Install app</span> from the
                browser menu (︙). On Android, tap{' '}
                <span className="font-semibold">Add to Home screen</span>.
              </p>
            )}
            <button
              onClick={() => setShowIosHint(false)}
              className="mt-4 w-full bg-[#9fe870] hover:bg-[#8fd862] text-[#163300] text-sm font-semibold rounded-full py-2.5"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </>
  );
}
