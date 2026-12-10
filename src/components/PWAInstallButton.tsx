import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Download, MoreVertical, PlusSquare, Share, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import type { Language } from '../types';

interface PWAInstallButtonProps {
  language?: Language;
}

export function PWAInstallButton({ language = 'my' }: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, isInIframe, install } = usePWAInstall();
  const [showGuideModal, setShowGuideModal] = useState(false);
  const [isPrompting, setIsPrompting] = useState(false);

  const isMy = language === 'my';

  useEffect(() => {
    if (!showGuideModal) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setShowGuideModal(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showGuideModal]);

  // Hide automatically when already running as an installed standalone PWA
  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      setIsPrompting(true);
      try {
        await install();
      } finally {
        setIsPrompting(false);
      }
      return;
    }
    setShowGuideModal(true);
  };

  const buttonLabel = isMy ? 'App တင်မယ်' : 'Install App';
  const shortLabel = isMy ? 'App' : 'Install';
  const ariaLabel = isMy
    ? 'SiamVisual ကို App အဖြစ် Install တင်မယ်'
    : 'Install SiamVisual as an app';

  const modalContent =
    showGuideModal && typeof document !== 'undefined'
      ? createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="pwa-install-guide-title"
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/60 backdrop-blur-xs p-3 sm:p-4"
            onClick={() => setShowGuideModal(false)}
          >
            <div
              className="w-full max-w-sm rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#111821] p-5 shadow-2xl"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <img
                    src="/pwa-192x192.png"
                    alt="SiamVisual"
                    className="w-11 h-11 rounded-xl border border-slate-200 dark:border-slate-700 shrink-0"
                  />
                  <div>
                    <h3
                      id="pwa-install-guide-title"
                      className="text-base font-semibold text-slate-900 dark:text-slate-100 leading-tight"
                    >
                      {isMy ? 'SiamVisual App တင်သုံးမယ်' : 'Install SiamVisual App'}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {isIOS
                        ? isMy
                          ? 'iPhone / iPad (Safari)'
                          : 'iPhone / iPad (Safari)'
                        : isMy
                          ? 'Android / Desktop (Chrome / Edge)'
                          : 'Android / Desktop (Chrome / Edge)'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowGuideModal(false)}
                  aria-label={isMy ? 'ပိတ်မယ်' : 'Close'}
                  className="h-8 w-8 rounded-lg inline-flex items-center justify-center text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {isInIframe && (
                <div className="mt-3.5 rounded-xl border border-amber-200 dark:border-amber-800/70 bg-amber-50/80 dark:bg-amber-950/35 px-3 py-2.5 text-xs text-amber-900 dark:text-amber-200 leading-relaxed">
                  {isMy
                    ? 'လက်ရှိ Preview Frame ထဲမှာ ဖွင့်ထားတာကြောင့် Browser Tab အသစ် (App Link) မှာ အရင်ဖွင့်ပြီးမှ Install တင်နိုင်ပါမယ်။'
                    : 'You are viewing inside a preview frame. Open the app URL directly in a browser tab first to install.'}
                </div>
              )}

              {isIOS ? (
                <ol className="mt-4 space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-teal-50 dark:bg-teal-950/70 text-teal-700 dark:text-teal-300 text-xs font-semibold inline-flex items-center justify-center shrink-0 mt-0.5">
                      1
                    </span>
                    <span className="leading-snug">
                      {isMy ? (
                        <>
                          Safari အောက်ခြေရှိ{' '}
                          <strong className="font-semibold text-slate-900 dark:text-white inline-flex items-center gap-1">
                            <Share className="w-3.5 h-3.5 inline" /> Share
                          </strong>{' '}
                          ခလုတ်ကို နှိပ်ပါ။
                        </>
                      ) : (
                        <>
                          Tap the{' '}
                          <strong className="font-semibold text-slate-900 dark:text-white inline-flex items-center gap-1">
                            <Share className="w-3.5 h-3.5 inline" /> Share
                          </strong>{' '}
                          button in Safari.
                        </>
                      )}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-teal-50 dark:bg-teal-950/70 text-teal-700 dark:text-teal-300 text-xs font-semibold inline-flex items-center justify-center shrink-0 mt-0.5">
                      2
                    </span>
                    <span className="leading-snug">
                      {isMy ? (
                        <>
                          အောက်သို့ဆွဲချပြီး{' '}
                          <strong className="font-semibold text-slate-900 dark:text-white inline-flex items-center gap-1">
                            <PlusSquare className="w-3.5 h-3.5 inline" /> Add to Home Screen
                          </strong>{' '}
                          ကို ရွေးပါ။
                        </>
                      ) : (
                        <>
                          Scroll down and tap{' '}
                          <strong className="font-semibold text-slate-900 dark:text-white inline-flex items-center gap-1">
                            <PlusSquare className="w-3.5 h-3.5 inline" /> Add to Home Screen
                          </strong>
                          .
                        </>
                      )}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-teal-50 dark:bg-teal-950/70 text-teal-700 dark:text-teal-300 text-xs font-semibold inline-flex items-center justify-center shrink-0 mt-0.5">
                      3
                    </span>
                    <span className="leading-snug">
                      {isMy ? (
                        <>
                          ညာဘက်အပေါ်ရှိ <strong className="font-semibold text-slate-900 dark:text-white">Add</strong>{' '}
                          ကို နှိပ်လိုက်ရင် Home Screen မှာ App အဖြစ် ပေါ်လာပါမယ်။
                        </>
                      ) : (
                        <>
                          Tap <strong className="font-semibold text-slate-900 dark:text-white">Add</strong> to launch
                          SiamVisual directly from your Home Screen.
                        </>
                      )}
                    </span>
                  </li>
                </ol>
              ) : (
                <ol className="mt-4 space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-teal-50 dark:bg-teal-950/70 text-teal-700 dark:text-teal-300 text-xs font-semibold inline-flex items-center justify-center shrink-0 mt-0.5">
                      1
                    </span>
                    <span className="leading-snug">
                      {isMy ? (
                        <>
                          Chrome / Edge တွင် ဖွင့်ပြီး ညာဘက်အပေါ် Menu{' '}
                          <strong className="font-semibold text-slate-900 dark:text-white inline-flex items-center">
                            <MoreVertical className="w-3.5 h-3.5 inline" />
                          </strong>{' '}
                          (သို့) Address Bar ရှိ Install Icon ကို နှိပ်ပါ။
                        </>
                      ) : (
                        <>
                          In Chrome or Edge, tap the browser menu{' '}
                          <strong className="font-semibold text-slate-900 dark:text-white inline-flex items-center">
                            <MoreVertical className="w-3.5 h-3.5 inline" />
                          </strong>{' '}
                          or the Install icon in the address bar.
                        </>
                      )}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-teal-50 dark:bg-teal-950/70 text-teal-700 dark:text-teal-300 text-xs font-semibold inline-flex items-center justify-center shrink-0 mt-0.5">
                      2
                    </span>
                    <span className="leading-snug">
                      {isMy ? (
                        <>
                          <strong className="font-semibold text-slate-900 dark:text-white inline-flex items-center gap-1">
                            <Smartphone className="w-3.5 h-3.5 inline" /> Install app
                          </strong>{' '}
                          (သို့) <strong className="font-semibold text-slate-900 dark:text-white">Add to Home screen</strong>{' '}
                          ကို နှိပ်ပြီး အတည်ပြုပါ။
                        </>
                      ) : (
                        <>
                          Select{' '}
                          <strong className="font-semibold text-slate-900 dark:text-white inline-flex items-center gap-1">
                            <Smartphone className="w-3.5 h-3.5 inline" /> Install app
                          </strong>{' '}
                          or <strong className="font-semibold text-slate-900 dark:text-white">Add to Home screen</strong>.
                        </>
                      )}
                    </span>
                  </li>
                </ol>
              )}

              <button
                type="button"
                onClick={() => setShowGuideModal(false)}
                className="mt-5 w-full h-10 rounded-xl bg-teal-600 hover:bg-teal-700 dark:bg-teal-500 dark:hover:bg-teal-400 text-white dark:text-slate-950 text-sm font-semibold transition-colors cursor-pointer"
              >
                {isMy ? 'နားလည်ပါပြီ' : 'Got it'}
              </button>
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        disabled={isPrompting}
        aria-label={ariaLabel}
        title={buttonLabel}
        className={`relative h-9 px-2 sm:px-3 rounded-lg border text-xs font-medium inline-flex items-center gap-1 sm:gap-1.5 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer active:scale-95 disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 before:content-[""] before:absolute before:-inset-1 sm:before:hidden ${
          isInstallable
            ? 'border-teal-600 dark:border-teal-500 bg-teal-600 dark:bg-teal-500 text-white dark:text-slate-950 hover:bg-teal-700 dark:hover:bg-teal-400'
            : 'border-slate-200 dark:border-slate-700/80 bg-white dark:bg-[#131B24] text-slate-700 dark:text-slate-200 hover:border-teal-400 dark:hover:border-teal-600 hover:text-teal-700 dark:hover:text-teal-300'
        }`}
      >
        <Download className="w-3.5 h-3.5 shrink-0" />
        <span className="hidden sm:inline">{buttonLabel}</span>
        <span className="sm:hidden">{shortLabel}</span>
      </button>
      {modalContent}
    </>
  );
}
