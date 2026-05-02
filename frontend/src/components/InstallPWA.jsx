import { useEffect, useState } from "react";
import { Download, X } from "lucide-react";

/**
 * Floating "Install app" button that captures the PWA beforeinstallprompt event
 * (Chrome/Edge/Android) and falls back to an iOS hint when on Safari.
 */
export default function InstallPWA() {
  const [deferred, setDeferred] = useState(null);
  const [visible, setVisible] = useState(false);
  const [iosHint, setIosHint] = useState(false);

  useEffect(() => {
    // Already installed / running standalone -> hide
    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      window.navigator.standalone === true;
    if (isStandalone) return;

    if (sessionStorage.getItem("pwa-install-dismissed") === "1") return;

    const handler = (e) => {
      e.preventDefault();
      setDeferred(e);
      setVisible(true);
    };
    window.addEventListener("beforeinstallprompt", handler);

    // iOS Safari fallback (no beforeinstallprompt support)
    const ua = window.navigator.userAgent.toLowerCase();
    const isIos = /iphone|ipad|ipod/.test(ua);
    const isSafari = /safari/.test(ua) && !/crios|fxios|chrome/.test(ua);
    if (isIos && isSafari) {
      setVisible(true);
      setIosHint(true);
    }

    const onInstalled = () => setVisible(false);
    window.addEventListener("appinstalled", onInstalled);

    return () => {
      window.removeEventListener("beforeinstallprompt", handler);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  if (!visible) return null;

  const onInstall = async () => {
    if (!deferred) return;
    deferred.prompt();
    const { outcome } = await deferred.userChoice;
    if (outcome === "accepted") setVisible(false);
    setDeferred(null);
  };

  const dismiss = () => {
    sessionStorage.setItem("pwa-install-dismissed", "1");
    setVisible(false);
  };

  return (
    <div
      data-testid="pwa-install-banner"
      className="fixed bottom-4 right-4 z-[9999] flex items-center gap-3 rounded-full bg-[#0b291e] px-4 py-2.5 shadow-lg"
      style={{ color: "#fff" }}
    >
      {iosHint ? (
        <span className="text-sm">
          Install: tap <b>Share</b> → <b>Add to Home Screen</b>
        </span>
      ) : (
        <button
          data-testid="pwa-install-button"
          onClick={onInstall}
          className="flex items-center gap-2 text-sm font-medium"
        >
          <Download size={16} /> Install Wise app
        </button>
      )}
      <button
        data-testid="pwa-install-dismiss"
        onClick={dismiss}
        aria-label="Dismiss"
        className="opacity-70 hover:opacity-100"
      >
        <X size={16} />
      </button>
    </div>
  );
}
