import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  Check,
  ChevronLeft,
  ChevronRight,
  Download,
  Loader2,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { Translations } from '../i18n';
import { getStudioFallbackImage } from '../lib/media';
import { useBackHistoryLayer } from '../lib/backHistory';
import type { ProductItem } from '../types';

interface ProductImageGalleryProps {
  product: ProductItem;
  isSaved: boolean;
  backLabel: string;
  hasFetchedDetails?: boolean;
  t: Translations;
  onBack: () => void;
  onToggleSave: (product: ProductItem) => void;
  onNotifyToast?: (message: string, tone?: 'neutral' | 'error') => void;
}

export function buildProductGalleryImages(product: ProductItem): {
  urls: string[];
  isFallbackOnly: boolean;
} {
  const seen = new Set<string>();
  const collected: string[] = [];

  const push = (candidate?: string) => {
    if (typeof candidate !== 'string') return;
    const trimmed = candidate.trim();
    if (!trimmed || seen.has(trimmed)) return;
    seen.add(trimmed);
    collected.push(trimmed);
  };

  push(product.imageUrl);
  if (Array.isArray(product.imageUrls)) {
    for (const url of product.imageUrls) {
      push(url);
    }
  }

  if (collected.length === 0) {
    return {
      urls: [getStudioFallbackImage(product.category)],
      isFallbackOnly: true,
    };
  }

  return {
    urls: collected,
    isFallbackOnly: false,
  };
}

function buildDownloadBaseName(productId: string, index: number): string {
  const safeId = String(productId || 'product')
    .replace(/[^a-zA-Z0-9_-]+/g, '')
    .slice(0, 32);
  return `siamvisual-${safeId || 'product'}-${index + 1}`;
}

function guessExtensionFromMime(contentType: string | null): string {
  const mime = String(contentType || '')
    .split(';')[0]
    .trim()
    .toLowerCase();
  if (mime === 'image/png') return '.png';
  if (mime === 'image/webp') return '.webp';
  if (mime === 'image/gif') return '.gif';
  if (mime === 'image/avif') return '.avif';
  return '.jpg';
}

function parseFilenameFromContentDisposition(header: string | null): string | null {
  if (!header) return null;
  const match = /filename="([^"]+)"/i.exec(header);
  return match?.[1] ? match[1].trim() : null;
}

async function triggerImageFileDownload(
  imageUrl: string,
  baseFilename: string
): Promise<void> {
  const isRemote = /^https?:\/\//i.test(imageUrl);
  const fetchUrl = isRemote
    ? `/api/media/download?url=${encodeURIComponent(imageUrl)}&filename=${encodeURIComponent(baseFilename)}`
    : imageUrl;

  const response = await fetch(fetchUrl, { method: 'GET' });
  if (!response.ok) {
    throw new Error(`Image download failed (${response.status})`);
  }

  const blob = await response.blob();
  if (!blob || blob.size === 0) {
    throw new Error('Downloaded image is empty');
  }

  const headerFilename = parseFilenameFromContentDisposition(
    response.headers.get('content-disposition')
  );
  const ext = guessExtensionFromMime(response.headers.get('content-type') || blob.type);
  const finalFilename = headerFilename || `${baseFilename}${ext}`;

  const objectUrl = URL.createObjectURL(blob);
  try {
    const link = document.createElement('a');
    link.href = objectUrl;
    link.download = finalFilename;
    link.rel = 'noopener noreferrer';
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  } finally {
    window.setTimeout(() => {
      URL.revokeObjectURL(objectUrl);
    }, 1500);
  }
}

export function ProductImageGallery({
  product,
  isSaved,
  backLabel,
  t,
  onBack,
  onToggleSave,
  onNotifyToast,
}: ProductImageGalleryProps) {
  const fallbackSrc = getStudioFallbackImage(product.category);
  const { urls: galleryUrls, isFallbackOnly } = useMemo(
    () => buildProductGalleryImages(product),
    [product.id, product.imageUrl, product.imageUrls, product.category]
  );

  const [activeIndex, setActiveIndex] = useState(0);
  const [failedMap, setFailedMap] = useState<Record<string, boolean>>({});
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);
  const [savingIndex, setSavingIndex] = useState<number | null>(null);
  const [savedIndex, setSavedIndex] = useState<number | null>(null);
  const [saveAllProgress, setSaveAllProgress] = useState<{ current: number; total: number } | null>(
    null
  );
  const [downloadError, setDownloadError] = useState<string | null>(null);

  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  // Reset viewer state when switching products
  useEffect(() => {
    setActiveIndex(0);
    setFailedMap({});
    setIsFullscreen(false);
    setIsZoomed(false);
    setSavingIndex(null);
    setSavedIndex(null);
    setSaveAllProgress(null);
    setDownloadError(null);
  }, [product.id]);

  // Clamp activeIndex if gallery list changes length
  useEffect(() => {
    if (activeIndex >= galleryUrls.length) {
      setActiveIndex(0);
    }
  }, [activeIndex, galleryUrls.length]);

  const totalImages = galleryUrls.length;
  const safeActiveIndex = Math.min(activeIndex, Math.max(0, totalImages - 1));
  const rawActiveUrl = galleryUrls[safeActiveIndex] || fallbackSrc;
  const activeSrc = failedMap[rawActiveUrl] ? fallbackSrc : rawActiveUrl;
  const isActiveFallback = isFallbackOnly || Boolean(failedMap[rawActiveUrl]);

  const goPrev = useCallback(() => {
    if (totalImages <= 1) return;
    setIsZoomed(false);
    setActiveIndex((prev) => (prev - 1 + totalImages) % totalImages);
  }, [totalImages]);

  const goNext = useCallback(() => {
    if (totalImages <= 1) return;
    setIsZoomed(false);
    setActiveIndex((prev) => (prev + 1) % totalImages);
  }, [totalImages]);

  const closeFullscreen = useCallback(() => {
    setIsFullscreen(false);
    setIsZoomed(false);
  }, []);

  // Mobile Back button / swipe-back closes fullscreen smoothly without exiting Studio
  useBackHistoryLayer(isFullscreen, closeFullscreen, 'studio_image_fullscreen');

  // Lock background scroll & enable keyboard controls in Fullscreen Lightbox
  useEffect(() => {
    if (!isFullscreen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeFullscreen();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'z' || e.key === 'Z' || e.key === '+' || e.key === '=') {
        e.preventDefault();
        setIsZoomed((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isFullscreen, closeFullscreen, goPrev, goNext]);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length !== 1 || isZoomed) return;
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStartRef.current || e.changedTouches.length === 0 || isZoomed) {
      touchStartRef.current = null;
      return;
    }
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (Math.abs(dx) >= 44 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) {
        goNext();
      } else {
        goPrev();
      }
    }
  };

  const handleSaveCurrentImage = async () => {
    if (savingIndex !== null || saveAllProgress !== null) return;
    setDownloadError(null);
    setSavingIndex(safeActiveIndex);
    try {
      await triggerImageFileDownload(
        activeSrc,
        buildDownloadBaseName(product.id, safeActiveIndex)
      );
      setSavedIndex(safeActiveIndex);
      onNotifyToast?.(t.studio.gallery.savedImageToast, 'neutral');
      window.setTimeout(() => {
        setSavedIndex((prev) => (prev === safeActiveIndex ? null : prev));
      }, 2200);
    } catch {
      setDownloadError(t.studio.gallery.saveFailedError);
      onNotifyToast?.(t.studio.gallery.saveFailedError, 'error');
    } finally {
      setSavingIndex(null);
    }
  };

  const handleSaveAllImages = async () => {
    if (savingIndex !== null || saveAllProgress !== null || totalImages <= 1) return;
    setDownloadError(null);
    let succeeded = 0;
    try {
      for (let i = 0; i < galleryUrls.length; i++) {
        setSaveAllProgress({ current: i + 1, total: galleryUrls.length });
        const raw = galleryUrls[i];
        const url = failedMap[raw] ? fallbackSrc : raw;
        try {
          await triggerImageFileDownload(url, buildDownloadBaseName(product.id, i));
          succeeded += 1;
        } catch {
          // Continue saving remaining images cleanly
        }
        if (i < galleryUrls.length - 1) {
          await new Promise((resolve) => window.setTimeout(resolve, 260));
        }
      }
      if (succeeded > 0) {
        onNotifyToast?.(t.studio.gallery.savedAllToast(succeeded), 'neutral');
      } else {
        setDownloadError(t.studio.gallery.saveFailedError);
        onNotifyToast?.(t.studio.gallery.saveFailedError, 'error');
      }
    } finally {
      setSaveAllProgress(null);
    }
  };

  const isSavingCurrent = savingIndex === safeActiveIndex;
  const isSavedCurrent = savedIndex === safeActiveIndex;

  return (
    <section
      aria-label={t.studio.gallery.allImagesHeading(totalImages)}
      className="w-full"
    >
      {/* App-Theme-Consistent Top Bar (Back + Optional Counter + Save) */}
      <div className="w-full bg-white dark:bg-[#0B0F14] border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-12 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onBack}
            aria-label={backLabel}
            title={backLabel}
            className="w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131B24] text-slate-700 dark:text-slate-200 hover:border-slate-300 dark:hover:border-slate-600 hover:text-slate-900 dark:hover:text-white inline-flex items-center justify-center transition-all active:scale-[0.98] shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
          </button>

          {totalImages > 1 && (
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
              {safeActiveIndex + 1} / {totalImages}
            </span>
          )}

          <button
            type="button"
            onClick={() => onToggleSave(product)}
            aria-pressed={isSaved}
            aria-label={isSaved ? t.card.unsaveProduct : t.card.saveProduct}
            title={isSaved ? t.card.unsaveProduct : t.card.saveProduct}
            className={`w-9 h-9 rounded-lg border inline-flex items-center justify-center transition-all active:scale-[0.98] shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
              isSaved
                ? 'border-teal-500/70 dark:border-teal-500/60 bg-teal-50/80 dark:bg-teal-950/40 text-teal-700 dark:text-teal-300'
                : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131B24] text-slate-600 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-600 hover:text-teal-700 dark:hover:text-teal-400'
            }`}
          >
            <Bookmark className="w-4 h-4 shrink-0" fill={isSaved ? 'currentColor' : 'none'} />
          </button>
        </div>
      </div>

      {/* Full-Bleed Edge-to-Edge Product Image Hero Stage */}
      <div
        className="relative w-full sm:h-[min(66vh,560px)] bg-slate-100 dark:bg-[#0A0F16] overflow-hidden select-none border-b border-slate-200/80 dark:border-slate-800"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Subtle ambient blurred fill on wide screens only (mobile renders the photo 100% edge-to-edge) */}
        <img
          src={activeSrc}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="hidden sm:block absolute inset-0 w-full h-full object-cover scale-110 blur-2xl opacity-30 pointer-events-none"
        />

        {/* Main Interactive Product Photo (Tap to Open Fullscreen) */}
        <button
          type="button"
          onClick={() => setIsFullscreen(true)}
          aria-label={`${t.studio.gallery.fullscreenBtn} (${safeActiveIndex + 1}/${totalImages})`}
          className="relative z-10 w-full sm:h-full flex items-center justify-center p-0 cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-teal-400"
        >
          <img
            src={activeSrc}
            alt={t.studio.gallery.imageAlt(safeActiveIndex + 1, totalImages)}
            referrerPolicy="no-referrer"
            onError={() => {
              if (!failedMap[rawActiveUrl]) {
                setFailedMap((prev) => ({ ...prev, [rawActiveUrl]: true }));
              }
            }}
            className={`block w-full transition-transform duration-200 ${
              isActiveFallback
                ? 'aspect-square sm:aspect-auto sm:h-full object-cover'
                : 'h-auto max-h-[78vh] sm:h-full sm:max-h-full object-contain'
            }`}
          />
        </button>

        {/* Left / Right Gallery Arrows when multiple images exist */}
        {totalImages > 1 && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goPrev();
              }}
              aria-label={t.studio.gallery.prevImageAria}
              className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/55 hover:bg-black/80 backdrop-blur-md border border-white/15 text-white flex items-center justify-center transition-all active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goNext();
              }}
              aria-label={t.studio.gallery.nextImageAria}
              className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/55 hover:bg-black/80 backdrop-blur-md border border-white/15 text-white flex items-center justify-center transition-all active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}
      </div>

      {/* Fullscreen Lightbox Modal */}
      {isFullscreen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t.studio.gallery.fullscreenBtn}
          className="fixed inset-0 z-[70] bg-[#060A0F]/96 backdrop-blur-md flex flex-col select-none"
        >
          {/* Fullscreen Top Toolbar */}
          <div className="shrink-0 flex items-center justify-between gap-2 px-3 sm:px-5 pt-[max(0.75rem,env(safe-area-inset-top))] pb-3 border-b border-white/10">
            <div className="min-w-0 flex items-center gap-2.5">
              <span className="px-2.5 py-1 rounded-md bg-white/10 text-xs font-semibold text-white tabular-nums shrink-0">
                {safeActiveIndex + 1} / {totalImages}
              </span>
              <p className="text-xs sm:text-sm font-medium text-white/80 truncate hidden sm:block">
                {product.thaiTitle}
              </p>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setIsZoomed((prev) => !prev)}
                className="min-h-[40px] px-2.5 sm:px-3 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-medium text-white inline-flex items-center gap-1.5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
              >
                {isZoomed ? (
                  <ZoomOut className="w-4 h-4 shrink-0" />
                ) : (
                  <ZoomIn className="w-4 h-4 shrink-0" />
                )}
                <span className="hidden sm:inline">
                  {isZoomed ? t.studio.gallery.zoomOutBtn : t.studio.gallery.zoomInBtn}
                </span>
              </button>

              <button
                type="button"
                onClick={handleSaveCurrentImage}
                disabled={isSavingCurrent || saveAllProgress !== null}
                className="min-h-[40px] px-3 rounded-lg bg-teal-600 hover:bg-teal-500 text-xs font-semibold text-white inline-flex items-center gap-1.5 transition-colors disabled:opacity-60 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300"
              >
                {isSavingCurrent ? (
                  <Loader2 className="w-4 h-4 animate-spin shrink-0" />
                ) : isSavedCurrent ? (
                  <Check className="w-4 h-4 shrink-0" />
                ) : (
                  <Download className="w-4 h-4 shrink-0" />
                )}
                <span>
                  {isSavingCurrent
                    ? t.studio.gallery.savingImageBtn
                    : isSavedCurrent
                      ? t.studio.gallery.savedImageBtn
                      : t.studio.gallery.saveImageBtn}
                </span>
              </button>

              {totalImages > 1 && (
                <button
                  type="button"
                  onClick={handleSaveAllImages}
                  disabled={savingIndex !== null || saveAllProgress !== null}
                  className="hidden sm:inline-flex min-h-[40px] px-3 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-medium text-white items-center gap-1.5 transition-colors disabled:opacity-60 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
                >
                  {saveAllProgress ? (
                    <Loader2 className="w-4 h-4 animate-spin shrink-0" />
                  ) : (
                    <Download className="w-4 h-4 shrink-0" />
                  )}
                  <span className="tabular-nums">
                    {saveAllProgress
                      ? t.studio.gallery.savingAllProgress(
                          saveAllProgress.current,
                          saveAllProgress.total
                        )
                      : t.studio.gallery.saveAllBtn(totalImages)}
                  </span>
                </button>
              )}

              <button
                type="button"
                onClick={closeFullscreen}
                aria-label={t.studio.gallery.exitFullscreenAria}
                className="w-10 h-10 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Fullscreen Download Error Banner */}
          {downloadError && (
            <div
              role="alert"
              className="shrink-0 bg-rose-950/90 border-b border-rose-500/40 px-4 py-2 text-center text-xs text-rose-200"
            >
              {downloadError}
            </div>
          )}

          {/* Fullscreen Image Stage */}
          <div
            className={`relative flex-1 min-h-0 w-full flex items-center justify-center ${
              isZoomed ? 'overflow-auto' : 'overflow-hidden'
            }`}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                closeFullscreen();
              }
            }}
          >
            {totalImages > 1 && !isZoomed && (
              <>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label={t.studio.gallery.prevImageAria}
                  className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/12 hover:bg-white/25 border border-white/15 text-white flex items-center justify-center transition-all active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label={t.studio.gallery.nextImageAria}
                  className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/12 hover:bg-white/25 border border-white/15 text-white flex items-center justify-center transition-all active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}

            <img
              src={activeSrc}
              alt={t.studio.gallery.imageAlt(safeActiveIndex + 1, totalImages)}
              referrerPolicy="no-referrer"
              onClick={() => setIsZoomed((prev) => !prev)}
              onError={() => {
                if (!failedMap[rawActiveUrl]) {
                  setFailedMap((prev) => ({ ...prev, [rawActiveUrl]: true }));
                }
              }}
              className={`transition-all duration-200 ${
                isZoomed
                  ? 'max-w-none w-[170vw] sm:w-[130vw] lg:w-[110vw] h-auto object-contain cursor-zoom-out p-4'
                  : 'max-w-[94vw] max-h-full object-contain cursor-zoom-in p-2 sm:p-6'
              }`}
            />
          </div>

          {/* Fullscreen Bottom Thumbnail Strip */}
          {totalImages > 1 && (
            <div className="shrink-0 border-t border-white/10 bg-black/50 px-3 sm:px-6 pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
              <div className="max-w-4xl mx-auto flex items-center justify-start sm:justify-center gap-2 overflow-x-auto no-scrollbar touch-pan-x overscroll-x-contain">
                {galleryUrls.map((url, idx) => {
                  const thumbSrc = failedMap[url] ? fallbackSrc : url;
                  const isSelected = idx === safeActiveIndex;
                  return (
                    <button
                      key={`fs-${url}-${idx}`}
                      type="button"
                      onClick={() => {
                        setActiveIndex(idx);
                        setIsZoomed(false);
                      }}
                      aria-label={t.studio.gallery.imageAlt(idx + 1, totalImages)}
                      className={`relative w-14 h-14 rounded-lg overflow-hidden shrink-0 border transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 ${
                        isSelected
                          ? 'border-teal-400 ring-2 ring-teal-400/50 opacity-100 scale-[1.03]'
                          : 'border-white/15 opacity-55 hover:opacity-90'
                      }`}
                    >
                      <img
                        src={thumbSrc}
                        alt={t.studio.gallery.imageAlt(idx + 1, totalImages)}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
