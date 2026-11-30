import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  Check,
  ChevronLeft,
  ChevronRight,
  Download,
  Loader2,
  Maximize2,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { Translations } from '../i18n';
import { getStudioFallbackImage } from '../lib/media';
import { mergeProductImageUrlLists } from '../lib/storage';
import type { ProductItem } from '../types';

export interface ProductGalleryImagesResult {
  urls: string[];
  isFallbackOnly: boolean;
}

export function buildProductGalleryImages(product: ProductItem): ProductGalleryImagesResult {
  const urls = mergeProductImageUrlLists(product.imageUrl, product.imageUrls);
  if (urls.length > 0) {
    return { urls, isFallbackOnly: false };
  }
  return {
    urls: [getStudioFallbackImage(product.category)],
    isFallbackOnly: true,
  };
}

export interface ProductImageGalleryProps {
  product: ProductItem;
  isSaved: boolean;
  backLabel: string;
  hasFetchedDetails: boolean;
  t: Translations;
  onBack: () => void;
  onToggleSave: (product: ProductItem) => void;
  onNotifyToast?: (message: string) => void;
}

export function ProductImageGallery({
  product,
  isSaved,
  backLabel,
  hasFetchedDetails,
  t,
  onBack,
  onToggleSave,
  onNotifyToast,
}: ProductImageGalleryProps) {
  const gallery = useMemo(() => buildProductGalleryImages(product), [product]);
  const fallbackSrc = useMemo(() => getStudioFallbackImage(product.category), [product.category]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [brokenUrls, setBrokenUrls] = useState<Set<string>>(() => new Set());
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [lightboxZoom, setLightboxZoom] = useState(1);
  const [isSavingSingle, setIsSavingSingle] = useState(false);
  const [savedSingleDone, setSavedSingleDone] = useState(false);
  const [savingAllProgress, setSavingAllProgress] = useState<{
    current: number;
    total: number;
  } | null>(null);

  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);

  useEffect(() => {
    setActiveIndex(0);
    setBrokenUrls(new Set());
    setIsLightboxOpen(false);
    setLightboxZoom(1);
    setIsSavingSingle(false);
    setSavedSingleDone(false);
    setSavingAllProgress(null);
  }, [product.id]);

  const total = gallery.urls.length;
  const safeIndex = Math.min(activeIndex, Math.max(0, total - 1));
  const rawUrl = gallery.urls[safeIndex] ?? fallbackSrc;
  const isBroken = brokenUrls.has(rawUrl);
  const currentSrc = isBroken ? fallbackSrc : rawUrl;
  const isFallback = gallery.isFallbackOnly || isBroken;
  const hasMultiple = total > 1;

  const goPrev = () => {
    if (!hasMultiple) return;
    setLightboxZoom(1);
    setActiveIndex((prev) => (prev <= 0 ? total - 1 : prev - 1));
  };

  const goNext = () => {
    if (!hasMultiple) return;
    setLightboxZoom(1);
    setActiveIndex((prev) => (prev >= total - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    if (!isLightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setIsLightboxOpen(false);
        setLightboxZoom(1);
      } else if (e.key === 'ArrowLeft') {
        setLightboxZoom(1);
        setActiveIndex((prev) => (prev <= 0 ? total - 1 : prev - 1));
      } else if (e.key === 'ArrowRight') {
        setLightboxZoom(1);
        setActiveIndex((prev) => (prev >= total - 1 ? 0 : prev + 1));
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [isLightboxOpen, total]);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (!hasMultiple || e.touches.length !== 1) return;
    touchStartXRef.current = e.touches[0].clientX;
    touchStartYRef.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (
      !hasMultiple ||
      touchStartXRef.current === null ||
      touchStartYRef.current === null ||
      e.changedTouches.length !== 1
    ) {
      touchStartXRef.current = null;
      touchStartYRef.current = null;
      return;
    }
    const dx = e.changedTouches[0].clientX - touchStartXRef.current;
    const dy = e.changedTouches[0].clientY - touchStartYRef.current;
    touchStartXRef.current = null;
    touchStartYRef.current = null;

    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  const triggerDownloadUrl = async (url: string, idx: number): Promise<boolean> => {
    const filename = `siamvisual-${product.id}-${idx + 1}`;
    const downloadUrl = `/api/media/download?url=${encodeURIComponent(url)}&filename=${encodeURIComponent(filename)}`;
    try {
      const response = await fetch(downloadUrl);
      if (!response.ok) return false;
      const blob = await response.blob();
      const objectUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = objectUrl;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1500);
      return true;
    } catch {
      return false;
    }
  };

  const handleSaveCurrentImage = async () => {
    if (isFallback || isSavingSingle) return;
    setIsSavingSingle(true);
    const ok = await triggerDownloadUrl(rawUrl, safeIndex);
    setIsSavingSingle(false);
    if (ok) {
      setSavedSingleDone(true);
      onNotifyToast?.(t.studio.gallery.savedImageToast);
      window.setTimeout(() => setSavedSingleDone(false), 1800);
    } else {
      onNotifyToast?.(t.studio.gallery.saveFailedError);
    }
  };

  const handleSaveAllImages = async () => {
    if (isFallback || savingAllProgress) return;
    const validUrls = gallery.urls.filter((u) => !brokenUrls.has(u));
    if (validUrls.length === 0) return;

    let succeeded = 0;
    for (let i = 0; i < validUrls.length; i += 1) {
      setSavingAllProgress({ current: i + 1, total: validUrls.length });
      const ok = await triggerDownloadUrl(validUrls[i], i);
      if (ok) succeeded += 1;
    }
    setSavingAllProgress(null);
    if (succeeded > 0) {
      onNotifyToast?.(t.studio.gallery.savedAllToast(succeeded));
    } else {
      onNotifyToast?.(t.studio.gallery.saveFailedError);
    }
  };

  const handleImageError = () => {
    if (!isBroken && rawUrl !== fallbackSrc) {
      setBrokenUrls((prev) => {
        const next = new Set(prev);
        next.add(rawUrl);
        return next;
      });
    }
  };

  const g = t.studio.gallery;
  const saveProductLabel = isSaved ? t.card.unsaveProduct : t.card.saveProduct;

  return (
    <section className="w-full border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0D131A]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-3 pb-4 space-y-3">
        {/* Top Action Row: Back + Gallery Count + Save Product */}
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onBack}
            className="min-h-[38px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131B24] hover:border-slate-300 dark:hover:border-slate-600 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span className="truncate max-w-[200px] sm:max-w-none">{backLabel}</span>
          </button>

          <div className="flex items-center gap-2">
            {!isFallback && (
              <span className="hidden sm:inline-flex items-center text-xs font-medium text-slate-500 dark:text-slate-400">
                {g.allImagesHeading(total)}
              </span>
            )}
            <button
              type="button"
              onClick={() => onToggleSave(product)}
              aria-pressed={isSaved}
              aria-label={saveProductLabel}
              className={`min-h-[38px] px-3 rounded-xl border text-xs sm:text-sm font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                isSaved
                  ? 'border-teal-500/40 bg-teal-50 dark:bg-teal-950/40 text-teal-700 dark:text-teal-300'
                  : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131B24] text-slate-700 dark:text-slate-200 hover:border-slate-300 dark:hover:border-slate-600'
              }`}
            >
              <Bookmark className="w-4 h-4 shrink-0" fill={isSaved ? 'currentColor' : 'none'} />
              <span>{isSaved ? t.card.savedTag : t.card.saveShort}</span>
            </button>
          </div>
        </div>

        {/* Main Image Stage */}
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="group relative w-full h-[260px] sm:h-[340px] md:h-[380px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131B24] select-none flex items-center justify-center"
        >
          <img
            src={currentSrc}
            alt={g.imageAlt(safeIndex + 1, total)}
            referrerPolicy="no-referrer"
            onError={handleImageError}
            onClick={() => setIsLightboxOpen(true)}
            className={`w-full h-full cursor-zoom-in transition-opacity duration-150 ${
              isFallback ? 'object-cover' : 'object-contain p-3 sm:p-4'
            }`}
          />

          {hasMultiple && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  goPrev();
                }}
                aria-label={g.prevImageAria}
                className="absolute left-2.5 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/90 dark:bg-[#131B24]/90 hover:bg-white dark:hover:bg-[#1B2532] border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 shadow-sm backdrop-blur-sm transition-opacity cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  goNext();
                }}
                aria-label={g.nextImageAria}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/90 dark:bg-[#131B24]/90 hover:bg-white dark:hover:bg-[#1B2532] border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 shadow-sm backdrop-blur-sm transition-opacity cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          {/* Counter Pill */}
          <div className="absolute bottom-2.5 left-2.5 px-2.5 py-1 rounded-full bg-slate-900/75 text-white font-mono-num tabular-nums text-[11px] font-medium backdrop-blur-sm">
            {safeIndex + 1} / {total}
          </div>

          {/* Bottom-right Quick Controls */}
          <div className="absolute bottom-2.5 right-2.5 flex items-center gap-1.5">
            {!isFallback && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  void handleSaveCurrentImage();
                }}
                disabled={isSavingSingle}
                className="h-9 px-3 rounded-xl bg-white/92 dark:bg-[#131B24]/92 hover:bg-white dark:hover:bg-[#1B2532] border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5 shadow-sm backdrop-blur-sm transition-colors cursor-pointer disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
              >
                {isSavingSingle ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : savedSingleDone ? (
                  <Check className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                ) : (
                  <Download className="w-3.5 h-3.5" />
                )}
                <span>
                  {isSavingSingle
                    ? g.savingImageBtn
                    : savedSingleDone
                      ? g.savedImageBtn
                      : g.saveImageBtn}
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setIsLightboxOpen(true);
              }}
              aria-label={g.fullscreenBtn}
              className="h-9 px-3 rounded-xl bg-white/92 dark:bg-[#131B24]/92 hover:bg-white dark:hover:bg-[#1B2532] border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5 shadow-sm backdrop-blur-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{g.fullscreenBtn}</span>
            </button>
          </div>
        </div>

        {/* Thumbnails + Save All */}
        {(hasMultiple || (!hasFetchedDetails && !isFallback)) && (
          <div className="flex items-center justify-between gap-3">
            {hasMultiple ? (
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5 flex-1 min-w-0">
                {gallery.urls.map((url, idx) => {
                  const active = idx === safeIndex;
                  const thumbSrc = brokenUrls.has(url) ? fallbackSrc : url;
                  return (
                    <button
                      key={`${url}-${idx}`}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-current={active ? 'true' : undefined}
                      aria-label={g.imageAlt(idx + 1, total)}
                      className={`relative w-12 h-12 shrink-0 rounded-xl overflow-hidden border transition-all cursor-pointer bg-white dark:bg-[#131B24] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                        active
                          ? 'border-teal-600 dark:border-teal-400 ring-1 ring-teal-500'
                          : 'border-slate-200 dark:border-slate-700 opacity-75 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={thumbSrc}
                        alt=""
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="flex-1" />
            )}

            {hasMultiple && !isFallback && (
              <button
                type="button"
                onClick={() => void handleSaveAllImages()}
                disabled={Boolean(savingAllProgress)}
                className="h-9 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131B24] hover:border-teal-400 dark:hover:border-teal-500 text-xs font-medium text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5 shrink-0 transition-colors cursor-pointer disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
              >
                {savingAllProgress ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>
                      {g.savingAllProgress(savingAllProgress.current, savingAllProgress.total)}
                    </span>
                  </>
                ) : (
                  <>
                    <Download className="w-3.5 h-3.5" />
                    <span>{g.saveAllBtn(total)}</span>
                  </>
                )}
              </button>
            )}
          </div>
        )}
      </div>

      {/* Fullscreen Lightbox */}
      {isLightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={g.fullscreenBtn}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onClick={() => {
            setIsLightboxOpen(false);
            setLightboxZoom(1);
          }}
          className="fixed inset-0 z-[80] bg-black/92 backdrop-blur-sm flex flex-col"
        >
          <div className="pt-safe px-3 sm:px-5 h-14 flex items-center justify-between shrink-0">
            <span className="font-mono-num tabular-nums text-xs text-white/85">
              {safeIndex + 1} / {total}
            </span>
            <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                onClick={() => setLightboxZoom((z) => Math.max(1, Number((z - 0.5).toFixed(1))))}
                aria-label={g.zoomOutBtn}
                className="w-10 h-10 rounded-full text-white/90 hover:bg-white/15 inline-flex items-center justify-center cursor-pointer"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setLightboxZoom((z) => Math.min(3, Number((z + 0.5).toFixed(1))))}
                aria-label={g.zoomInBtn}
                className="w-10 h-10 rounded-full text-white/90 hover:bg-white/15 inline-flex items-center justify-center cursor-pointer"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              {!isFallback && (
                <button
                  type="button"
                  onClick={() => void handleSaveCurrentImage()}
                  aria-label={g.saveImageBtn}
                  className="w-10 h-10 rounded-full text-white/90 hover:bg-white/15 inline-flex items-center justify-center cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setIsLightboxOpen(false);
                  setLightboxZoom(1);
                }}
                aria-label={g.exitFullscreenAria}
                className="w-10 h-10 rounded-full text-white/90 hover:bg-white/15 inline-flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div
            className="flex-1 min-h-0 relative flex items-center justify-center p-4 overflow-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={currentSrc}
              alt={g.imageAlt(safeIndex + 1, total)}
              referrerPolicy="no-referrer"
              style={
                lightboxZoom > 1
                  ? { transform: `scale(${lightboxZoom})`, transition: 'transform 150ms ease-out' }
                  : undefined
              }
              className="max-w-full max-h-full object-contain rounded-xl"
            />
            {hasMultiple && (
              <>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label={g.prevImageAria}
                  className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-full bg-white/15 hover:bg-white/25 text-white cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label={g.nextImageAria}
                  className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-full bg-white/15 hover:bg-white/25 text-white cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
