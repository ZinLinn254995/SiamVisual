import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { Check, Copy, Languages, RotateCw, X } from 'lucide-react';
import {
  fetchProductTitleTranslations,
  getKnownTitleTranslations,
  hasAllRequiredLanguages,
  pickTooltipLanguages,
  TOOLTIP_LANGUAGE_META,
  type ProductTitleTranslations,
  type TitleSourceProduct,
  type TooltipLanguageCode,
  type TranslationKind,
} from '../lib/productTitleTranslate';

interface ActiveTooltipState {
  anchorEl: HTMLElement;
  text: string;
  product?: TitleSourceProduct;
  kind: TranslationKind;
  languages: TooltipLanguageCode[];
  translations: ProductTitleTranslations;
  loading: boolean;
  error: string | null;
}

interface ProductTitleTooltipContextValue {
  toggleTooltip: (params: {
    anchorEl: HTMLElement;
    text: string;
    product?: TitleSourceProduct;
    kind?: TranslationKind;
  }) => void;
  closeTooltip: () => void;
}

const ProductTitleTooltipContext = createContext<ProductTitleTooltipContextValue | null>(null);

export function useProductTitleTooltip() {
  return useContext(ProductTitleTooltipContext);
}

interface TooltipPosition {
  top: number;
  left: number;
  width: number;
  placement: 'bottom' | 'top';
}

export function ProductTitleTooltipProvider({ children }: { children: ReactNode }) {
  const [active, setActive] = useState<ActiveTooltipState | null>(null);
  const [position, setPosition] = useState<TooltipPosition | null>(null);
  const [copiedCode, setCopiedCode] = useState<TooltipLanguageCode | null>(null);
  const tooltipRef = useRef<HTMLDivElement | null>(null);
  const requestIdRef = useRef(0);

  const closeTooltip = useCallback(() => {
    requestIdRef.current += 1;
    setActive(null);
    setPosition(null);
    setCopiedCode(null);
  }, []);

  const loadMissingTranslations = useCallback(
    (
      text: string,
      product: TitleSourceProduct | undefined,
      kind: TranslationKind,
      reqId: number
    ) => {
      void fetchProductTitleTranslations(text, product, kind)
        .then((fetched) => {
          if (requestIdRef.current !== reqId) return;
          setActive((prev) =>
            prev
              ? {
                  ...prev,
                  translations: { ...prev.translations, ...fetched },
                  loading: false,
                  error: null,
                }
              : null
          );
        })
        .catch((err) => {
          if (requestIdRef.current !== reqId) return;
          const message =
            err instanceof Error && err.message.trim()
              ? err.message.trim()
              : 'Translation failed';
          setActive((prev) =>
            prev
              ? {
                  ...prev,
                  loading: false,
                  error: message,
                }
              : null
          );
        });
    },
    []
  );

  const toggleTooltip = useCallback(
    ({
      anchorEl,
      text,
      product,
      kind = 'title',
    }: {
      anchorEl: HTMLElement;
      text: string;
      product?: TitleSourceProduct;
      kind?: TranslationKind;
    }) => {
      const trimmed = text.trim();
      if (!trimmed) return;

      setCopiedCode(null);

      // Toggle off when clicking the exact same anchor element again
      if (active && active.anchorEl === anchorEl) {
        closeTooltip();
        return;
      }

      const languages = pickTooltipLanguages(trimmed);
      const known = getKnownTitleTranslations(trimmed, product, kind);
      const needsFetch = !hasAllRequiredLanguages(known, languages);

      const nextReqId = requestIdRef.current + 1;
      requestIdRef.current = nextReqId;

      setActive({
        anchorEl,
        text: trimmed,
        product,
        kind,
        languages,
        translations: known,
        loading: needsFetch,
        error: null,
      });

      if (needsFetch) {
        loadMissingTranslations(trimmed, product, kind, nextReqId);
      }
    },
    [active, closeTooltip, loadMissingTranslations]
  );

  const handleRetry = useCallback(() => {
    if (!active) return;
    const nextReqId = requestIdRef.current + 1;
    requestIdRef.current = nextReqId;
    setActive((prev) => (prev ? { ...prev, loading: true, error: null } : null));
    loadMissingTranslations(active.text, active.product, active.kind, nextReqId);
  }, [active, loadMissingTranslations]);

  const computePosition = useCallback(() => {
    if (!active) return;
    const { anchorEl, kind } = active;
    if (!anchorEl.isConnected) {
      closeTooltip();
      return;
    }

    const rect = anchorEl.getBoundingClientRect();
    // Auto-close if anchor has scrolled completely out of the viewport
    if (rect.bottom < 0 || rect.top > window.innerHeight || rect.width === 0) {
      closeTooltip();
      return;
    }

    const margin = 12;
    const gap = 8;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const isTablet = vw >= 640 && vw < 1024;
    const maxW = kind === 'description' ? 480 : 352;
    const width = isTablet
      ? Math.max(240, vw - margin * 2)
      : Math.min(maxW, Math.max(240, vw - margin * 2));
    const measuredHeight = tooltipRef.current?.offsetHeight || 136;

    const spaceAbove = rect.top - margin;
    const spaceBelow = vh - rect.bottom - margin;

    let placement: 'top' | 'bottom' = 'top';
    let top: number;

    if (spaceAbove >= measuredHeight + gap) {
      placement = 'top';
      top = rect.top - measuredHeight - gap;
    } else if (spaceBelow >= measuredHeight + gap || spaceBelow > spaceAbove) {
      placement = 'bottom';
      top = Math.min(vh - measuredHeight - margin, Math.max(margin, rect.bottom + gap));
    } else {
      placement = 'top';
      top = Math.max(margin, rect.top - measuredHeight - gap);
    }

    const left = isTablet
      ? margin
      : Math.min(vw - width - margin, Math.max(margin, rect.left));
    setPosition({ top, left, width, placement });
  }, [active, closeTooltip]);

  useLayoutEffect(() => {
    if (!active) return;
    computePosition();
  }, [active, computePosition]);

  useEffect(() => {
    if (!active) return;

    let rafId = 0;
    const scheduleReposition = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        computePosition();
      });
    };

    const resizeObserver =
      typeof ResizeObserver !== 'undefined' && tooltipRef.current
        ? new ResizeObserver(scheduleReposition)
        : null;
    if (resizeObserver && tooltipRef.current) {
      resizeObserver.observe(tooltipRef.current);
    }

    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as Node | null;
      if (!target) return;
      if (tooltipRef.current?.contains(target)) return;
      if (active.anchorEl.contains(target)) return;
      closeTooltip();
    };

    const handleKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeTooltip();
      }
    };

    document.addEventListener('pointerdown', handlePointerDown, true);
    document.addEventListener('keydown', handleKeyDown);
    window.addEventListener('scroll', scheduleReposition, true);
    window.addEventListener('resize', scheduleReposition);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      document.removeEventListener('pointerdown', handlePointerDown, true);
      document.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('scroll', scheduleReposition, true);
      window.removeEventListener('resize', scheduleReposition);
    };
  }, [active, closeTooltip, computePosition]);

  async function handleCopy(code: TooltipLanguageCode, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedCode(code);
      window.setTimeout(() => {
        setCopiedCode((prev) => (prev === code ? null : prev));
      }, 1500);
    } catch {
      // Ignore clipboard permission errors
    }
  }

  return (
    <ProductTitleTooltipContext.Provider value={{ toggleTooltip, closeTooltip }}>
      {children}
      {active &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={tooltipRef}
            role="dialog"
            aria-label="Product name translations"
            onClick={(e) => e.stopPropagation()}
            style={
              position
                ? {
                    position: 'fixed',
                    top: `${position.top}px`,
                    left: `${position.left}px`,
                    width: `${position.width}px`,
                  }
                : {
                    position: 'fixed',
                    top: '-9999px',
                    left: '-9999px',
                    width: '320px',
                    visibility: 'hidden',
                  }
            }
            className="z-[95] rounded-xl bg-white/98 dark:bg-[#131B24]/98 backdrop-blur-md border border-slate-200 dark:border-slate-700/90 shadow-xl shadow-slate-900/15 dark:shadow-black/50 p-3 text-left"
          >
            <div className="flex items-center justify-between gap-2 pb-2 mb-2 border-b border-slate-100 dark:border-slate-800">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-teal-700 dark:text-teal-400">
                <Languages className="w-3.5 h-3.5 shrink-0" />
                <span>
                  {active.languages
                    .map((code) => TOOLTIP_LANGUAGE_META[code].shortCode)
                    .join(' · ')}
                </span>
              </div>
              <button
                type="button"
                onClick={closeTooltip}
                aria-label="Close"
                className="w-6 h-6 -mr-1 inline-flex items-center justify-center rounded-md text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-2.5 max-h-[min(56vh,380px)] overflow-y-auto pr-0.5">
              {active.languages.map((code) => {
                const value = active.translations[code]?.trim();
                const meta = TOOLTIP_LANGUAGE_META[code];
                const isCopied = copiedCode === code;

                return (
                  <div key={code} className="flex items-start gap-2.5">
                    <span className="shrink-0 w-10 pt-[2px] text-[10px] font-mono-num font-bold tracking-wide text-slate-500 dark:text-slate-400">
                      {meta.label}
                    </span>

                    <div className="min-w-0 flex-1">
                      {value ? (
                        <p className="text-xs sm:text-[13px] font-medium text-slate-900 dark:text-slate-100 leading-relaxed whitespace-pre-line break-words select-text">
                          {value}
                        </p>
                      ) : active.loading ? (
                        <div className="space-y-1.5 py-1">
                          <div className="h-3 w-11/12 rounded bg-slate-200/80 dark:bg-slate-700/70 animate-pulse" />
                          <div className="h-3 w-2/3 rounded bg-slate-200/60 dark:bg-slate-700/50 animate-pulse" />
                        </div>
                      ) : (
                        <p className="text-xs text-slate-400 dark:text-slate-500">—</p>
                      )}
                    </div>

                    {value && (
                      <button
                        type="button"
                        onClick={() => void handleCopy(code, value)}
                        aria-label={`Copy ${meta.shortCode}`}
                        className="shrink-0 w-6 h-6 inline-flex items-center justify-center rounded-md text-slate-400 hover:text-teal-700 dark:hover:text-teal-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                      >
                        {isCopied ? (
                          <Check className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            {active.error && (
              <div className="mt-2.5 pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2 text-[11px] text-rose-600 dark:text-rose-400">
                <span className="truncate">{active.error}</span>
                <button
                  type="button"
                  onClick={handleRetry}
                  className="shrink-0 inline-flex items-center gap-1 font-semibold text-teal-700 dark:text-teal-400 hover:underline cursor-pointer"
                >
                  <RotateCw className="w-3 h-3" />
                  <span>Retry</span>
                </button>
              </div>
            )}
          </div>,
          document.body
        )}
    </ProductTitleTooltipContext.Provider>
  );
}

interface TranslatableProductNameProps {
  text: string;
  sourceText?: string;
  product?: TitleSourceProduct;
  kind?: TranslationKind;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'div' | 'span';
  id?: string;
  className?: string;
  stopPropagation?: boolean;
}

export function TranslatableProductName({
  text,
  sourceText,
  product,
  kind = 'title',
  as = 'span',
  id,
  className = '',
  stopPropagation = true,
}: TranslatableProductNameProps) {
  const ctx = useContext(ProductTitleTooltipContext);
  const textToTranslate = sourceText ?? text;

  const handleClick = (e: MouseEvent<HTMLElement>) => {
    if (typeof window !== 'undefined' && window.getSelection()?.toString().trim()) {
      return;
    }
    if (stopPropagation) {
      e.stopPropagation();
    }
    ctx?.toggleTooltip({
      anchorEl: e.currentTarget,
      text: textToTranslate,
      product,
      kind,
    });
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    if (e.target !== e.currentTarget) return;
    e.preventDefault();
    if (stopPropagation) {
      e.stopPropagation();
    }
    ctx?.toggleTooltip({
      anchorEl: e.currentTarget,
      text: textToTranslate,
      product,
      kind,
    });
  };

  const interactiveClass = `${className} cursor-pointer hover:text-teal-700 dark:hover:text-teal-300 transition-colors`.trim();

  const commonProps = {
    id,
    onClick: handleClick,
    onKeyDown: handleKeyDown,
    className: interactiveClass,
    'data-translatable-product-name': 'true',
  };

  switch (as) {
    case 'h1':
      return <h1 {...commonProps}>{text}</h1>;
    case 'h2':
      return <h2 {...commonProps}>{text}</h2>;
    case 'h3':
      return <h3 {...commonProps}>{text}</h3>;
    case 'p':
      return <p {...commonProps}>{text}</p>;
    case 'div':
      return <div {...commonProps}>{text}</div>;
    default:
      return <span {...commonProps}>{text}</span>;
  }
}
