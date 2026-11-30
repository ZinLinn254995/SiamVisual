import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Download, Maximize2, X } from 'lucide-react';
import { getStudioFallbackImage } from '../lib/media';
import { mergeProductImageUrlLists } from '../lib/storage';
import type { ProductItem } from '../types';
import { IconButton } from './IconButton';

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
  fullscreenLabel: string;
  downloadLabel: string;
  closeLabel: string;
  prevLabel: string;
  nextLabel: string;
  className?: string;
}

export function ProductImageGallery({
  product,
  fullscreenLabel,
  downloadLabel,
  closeLabel,
  prevLabel,
  nextLabel,
  className = '',
}: ProductImageGalleryProps) {
  const gallery = useMemo(() => buildProductGalleryImages(product), [product]);
  const fallbackSrc = useMemo(() => getStudioFallbackImage(product.category), [product.category]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [brokenUrls, setBrokenUrls] = useState<Set<string>>(() => new Set());
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);

  useEffect(() => {
    setActiveIndex(0);
    setBrokenUrls(new Set());
    setIsLightboxOpen(false);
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
    setActiveIndex((prev) => (prev <= 0 ? total - 1 : prev - 1));
  };

  const goNext = () => {
    if (!hasMultiple) return;
    setActiveIndex((prev) => (prev >= total - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    if (!isLightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setIsLightboxOpen(false);
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev <= 0 ? total - 1 : prev - 1));
      } else if (e.key === 'ArrowRight') {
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

  const handleDownloadCurrent = () => {
    if (isFallback) return;
    const filename = `siamvisual-${product.id}-${safeIndex + 1}`;
    const downloadUrl = `/api/media/download?url=${encodeURIComponent(rawUrl)}&filename=${encodeURIComponent(filename)}`;
    const link = document.createElement('a');
    link.href = downloadUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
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

  return (
    <div className={`space-y-2.5 ${className}`}>
      {/* Main Image Frame */}
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="group relative aspect-square sm:aspect-[4/4] w-full overflow-hidden rounded-[var(--radius-card)] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] select-none"
      >
        <img
          src={currentSrc}
          alt={product.thaiTitle}
          referrerPolicy="no-referrer"
          onError={handleImageError}
          onClick={() => setIsLightboxOpen(true)}
          className={`w-full h-full cursor-zoom-in transition-opacity duration-150 ${
            isFallback ? 'object-cover' : 'object-contain p-3'
          }`}
        />

        {/* Prev / Next arrows for multi-image */}
        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goPrev();
              }}
              aria-label={prevLabel}
              className="absolute left-2 top-1/2 -translate-y-1/2 inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-full bg-[var(--surface-card)]/85 hover:bg-[var(--surface-card)] border border-[var(--border-default)] text-[var(--text-primary)] backdrop-blur-sm transition-opacity sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goNext();
              }}
              aria-label={nextLabel}
              className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-full bg-[var(--surface-card)]/85 hover:bg-[var(--surface-card)] border border-[var(--border-default)] text-[var(--text-primary)] backdrop-blur-sm transition-opacity sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </>
        )}

        {/* Bottom-left counter */}
        {hasMultiple && (
          <div className="absolute bottom-2.5 left-2.5 px-2.5 py-1 rounded-full bg-[var(--surface-card)]/90 border border-[var(--border-subtle)] backdrop-blur-sm font-mono-num tabular-nums text-[11px] font-medium text-[var(--text-primary)]">
            {safeIndex + 1} / {total}
          </div>
        )}

        {/* Bottom-right compact icon controls */}
        <div className="absolute bottom-2 right-2 flex items-center gap-1">
          {!isFallback && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleDownloadCurrent();
              }}
              aria-label={downloadLabel}
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[var(--surface-card)]/90 hover:bg-[var(--surface-card)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] backdrop-blur-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
            >
              <Download className="w-3.5 h-3.5" />
            </button>
          )}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setIsLightboxOpen(true);
            }}
            aria-label={fullscreenLabel}
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[var(--surface-card)]/90 hover:bg-[var(--surface-card)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] backdrop-blur-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Horizontal Thumbnail Rail (only when >1 image) */}
      {hasMultiple && (
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
          {gallery.urls.map((url, idx) => {
            const active = idx === safeIndex;
            const thumbSrc = brokenUrls.has(url) ? fallbackSrc : url;
            return (
              <button
                key={`${url}-${idx}`}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-current={active ? 'true' : undefined}
                className={`relative w-12 h-12 shrink-0 rounded-xl overflow-hidden border transition-all cursor-pointer bg-[var(--surface-subtle)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                  active
                    ? 'border-[var(--accent)] ring-1 ring-[var(--accent)]'
                    : 'border-[var(--border-subtle)] opacity-75 hover:opacity-100'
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
      )}

      {/* Fullscreen Lightbox */}
      {isLightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={fullscreenLabel}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onClick={() => setIsLightboxOpen(false)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex flex-col"
        >
          <div className="pt-safe px-3 sm:px-5 h-14 flex items-center justify-between shrink-0">
            <span className="font-mono-num tabular-nums text-xs text-white/80">
              {hasMultiple ? `${safeIndex + 1} / ${total}` : ''}
            </span>
            <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
              {!isFallback && (
                <IconButton
                  icon={<Download className="w-4 h-4 text-white" />}
                  label={downloadLabel}
                  onClick={handleDownloadCurrent}
                  className="hover:bg-white/10"
                />
              )}
              <IconButton
                icon={<X className="w-5 h-5 text-white" />}
                label={closeLabel}
                onClick={() => setIsLightboxOpen(false)}
                className="hover:bg-white/10"
              />
            </div>
          </div>

          <div
            className="flex-1 min-h-0 relative flex items-center justify-center p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={currentSrc}
              alt={product.thaiTitle}
              referrerPolicy="no-referrer"
              className="max-w-full max-h-full object-contain rounded-xl"
            />
            {hasMultiple && (
              <>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label={prevLabel}
                  className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-full bg-white/15 hover:bg-white/25 text-white cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label={nextLabel}
                  className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-full bg-white/15 hover:bg-white/25 text-white cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
