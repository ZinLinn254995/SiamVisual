import type { ProductItem } from '../types';

export type TooltipLanguageCode = 'my' | 'en' | 'th';
export type TranslationKind = 'title' | 'description';

export interface ProductTitleTranslations {
  my?: string;
  en?: string;
  th?: string;
}

export type TitleSourceProduct = Pick<ProductItem, 'thaiTitle' | 'clearTitle' | 'aiAnalysis'>;

const STORAGE_KEY = 'siamvisual_title_translations_v1';
const MAX_CACHED_TITLES = 300;

const MYANMAR_CHAR_RE = /[\u1000-\u109F]/;
const THAI_CHAR_RE = /[\u0E00-\u0E7F]/;
const LATIN_WORD_RE = /\b[A-Za-z]{3,}\b/g;
const IGNORED_UNIT_WORDS = new Set([
  'ml',
  'pcs',
  'set',
  'pro',
  'max',
  'new',
  'hot',
  'box',
  'pack',
  'spf',
  'led',
  'usb',
  'uv',
  'mini',
  'size',
]);

const memoryCache = new Map<string, ProductTitleTranslations>();
const inflightRequests = new Map<string, Promise<ProductTitleTranslations>>();
let cacheHydrated = false;

export function normalizeTitleKey(title: string): string {
  return title.trim().replace(/\s+/g, ' ').toLowerCase();
}

export function hasMyanmarScript(text: string): boolean {
  return MYANMAR_CHAR_RE.test(text);
}

export function hasThaiScript(text: string): boolean {
  return THAI_CHAR_RE.test(text);
}

function hydrateCache() {
  if (cacheHydrated || typeof window === 'undefined') return;
  cacheHydrated = true;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw) as Record<string, ProductTitleTranslations>;
    if (!parsed || typeof parsed !== 'object') return;
    for (const [k, v] of Object.entries(parsed)) {
      if (v && typeof v === 'object') {
        memoryCache.set(k, {
          ...(typeof v.my === 'string' && v.my.trim() ? { my: v.my.trim() } : {}),
          ...(typeof v.en === 'string' && v.en.trim() ? { en: v.en.trim() } : {}),
          ...(typeof v.th === 'string' && v.th.trim() ? { th: v.th.trim() } : {}),
        });
      }
    }
  } catch {
    // Ignore corrupt cache entries
  }
}

function persistCache() {
  if (typeof window === 'undefined') return;
  try {
    const entries = Array.from(memoryCache.entries()).slice(-MAX_CACHED_TITLES);
    memoryCache.clear();
    for (const [k, v] of entries) {
      memoryCache.set(k, v);
    }
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(Object.fromEntries(entries)));
  } catch {
    // Ignore storage quota errors
  }
}

export type DisplayedTitleLanguage = 'my' | 'en' | 'th' | 'mixed_th_en';

export function detectDisplayedTitleLanguage(text: string): DisplayedTitleLanguage {
  const trimmed = text.trim();
  if (!trimmed) return 'th';

  const hasMy = hasMyanmarScript(trimmed);
  const hasTh = hasThaiScript(trimmed);

  if (hasMy && !hasTh) return 'my';

  if (hasTh) {
    const thaiCount = (trimmed.match(/[\u0E00-\u0E7F]/g) || []).length;
    const latinMatches = (trimmed.match(LATIN_WORD_RE) || []).filter(
      (word) => !IGNORED_UNIT_WORDS.has(word.toLowerCase())
    );
    const latinCount = (trimmed.match(/[A-Za-z]/g) || []).length;
    const totalAlpha = thaiCount + latinCount;
    if (latinMatches.length >= 2 && totalAlpha > 0 && latinCount / totalAlpha >= 0.35) {
      return 'mixed_th_en';
    }
    return 'th';
  }

  return 'en';
}

/**
 * Selects the most appropriate languages from Burmese (my), English (en), and Thai (th)
 * based on the clicked product name — always showing at least 2 languages.
 */
export function pickTooltipLanguages(displayedText: string): TooltipLanguageCode[] {
  const detected = detectDisplayedTitleLanguage(displayedText);
  switch (detected) {
    case 'th':
      return ['my', 'en'];
    case 'mixed_th_en':
      return ['my', 'en', 'th'];
    case 'en':
      return ['my', 'th'];
    case 'my':
      return ['en', 'th'];
  }
}

export const TOOLTIP_LANGUAGE_META: Record<
  TooltipLanguageCode,
  { shortCode: 'MY' | 'EN' | 'TH'; label: string }
> = {
  my: { shortCode: 'MY', label: 'မြန်မာ' },
  en: { shortCode: 'EN', label: 'English' },
  th: { shortCode: 'TH', label: 'ไทย' },
};

function isValidBurmeseCandidate(candidate: string | undefined): candidate is string {
  return typeof candidate === 'string' && candidate.trim().length > 0 && hasMyanmarScript(candidate);
}

function isValidEnglishCandidate(
  candidate: string | undefined,
  thaiTitle?: string
): candidate is string {
  if (typeof candidate !== 'string') return false;
  const trimmed = candidate.trim();
  if (!trimmed) return false;
  if (hasThaiScript(trimmed) || hasMyanmarScript(trimmed)) return false;
  if (!/[A-Za-z]{2,}/.test(trimmed)) return false;
  if (thaiTitle && hasThaiScript(thaiTitle) && normalizeTitleKey(trimmed) === normalizeTitleKey(thaiTitle)) {
    return false;
  }
  return true;
}

function isValidThaiCandidate(candidate: string | undefined): candidate is string {
  return typeof candidate === 'string' && candidate.trim().length > 0 && hasThaiScript(candidate);
}

export function resolveSourceTitleForTranslation(
  displayedText: string,
  product?: TitleSourceProduct,
  kind: TranslationKind = 'title'
): string {
  if (kind === 'description') {
    return displayedText.trim();
  }
  const thai = product?.thaiTitle?.trim();
  if (thai) return thai;
  return displayedText.trim();
}

function makeCacheKey(text: string, kind: TranslationKind): string {
  const norm = normalizeTitleKey(text);
  return kind === 'description' ? `desc:${norm}` : norm;
}

export function getKnownTitleTranslations(
  displayedText: string,
  product?: TitleSourceProduct,
  kind: TranslationKind = 'title'
): ProductTitleTranslations {
  hydrateCache();

  const sourceTitle = resolveSourceTitleForTranslation(displayedText, product, kind);
  const key = makeCacheKey(sourceTitle, kind);
  const cached =
    memoryCache.get(key) ?? memoryCache.get(makeCacheKey(displayedText, kind));

  const result: ProductTitleTranslations = {
    ...(cached ?? {}),
  };

  if (kind === 'description') {
    if (!result.my && isValidBurmeseCandidate(sourceTitle)) {
      result.my = sourceTitle;
    }
    if (!result.en && isValidEnglishCandidate(sourceTitle)) {
      result.en = sourceTitle;
    }
    if (!result.th && isValidThaiCandidate(sourceTitle)) {
      result.th = sourceTitle;
    }
    return result;
  }

  if (!result.my) {
    const candidates = [product?.aiAnalysis?.cleanName?.my, product?.clearTitle?.my, displayedText];
    const valid = candidates.find(isValidBurmeseCandidate);
    if (valid) result.my = valid.trim();
  }

  if (!result.en) {
    const candidates = [product?.aiAnalysis?.cleanName?.en, product?.clearTitle?.en, product?.thaiTitle, displayedText];
    const valid = candidates.find((c) => isValidEnglishCandidate(c, product?.thaiTitle));
    if (valid) result.en = valid.trim();
  }

  if (!result.th) {
    const candidates = [product?.thaiTitle, displayedText];
    const valid = candidates.find(isValidThaiCandidate);
    if (valid) result.th = valid.trim();
  }

  return result;
}

export function hasAllRequiredLanguages(
  translations: ProductTitleTranslations,
  required: TooltipLanguageCode[]
): boolean {
  return required.every((code) => {
    const val = translations[code];
    return typeof val === 'string' && val.trim().length > 0;
  });
}

export async function fetchProductTitleTranslations(
  displayedText: string,
  product?: TitleSourceProduct,
  kind: TranslationKind = 'title'
): Promise<ProductTitleTranslations> {
  hydrateCache();

  const sourceTitle = resolveSourceTitleForTranslation(displayedText, product, kind);
  const cacheKey = makeCacheKey(sourceTitle, kind);

  const existing = getKnownTitleTranslations(displayedText, product, kind);
  const existingFull = memoryCache.get(cacheKey);
  if (existingFull && existingFull.my && existingFull.en && existingFull.th) {
    return existingFull;
  }

  const inflight = inflightRequests.get(cacheKey);
  if (inflight) {
    return inflight;
  }

  const requestPromise = (async () => {
    const response = await fetch('/api/products/translate-title', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: sourceTitle, kind }),
    });

    const data = (await response.json().catch(() => ({}))) as {
      my?: string;
      en?: string;
      th?: string;
      error?: string;
    };

    if (!response.ok) {
      throw new Error(data.error || 'Could not translate text.');
    }

    const merged: ProductTitleTranslations = {
      my: typeof data.my === 'string' && data.my.trim() ? data.my.trim() : existing.my,
      en: typeof data.en === 'string' && data.en.trim() ? data.en.trim() : existing.en,
      th: typeof data.th === 'string' && data.th.trim() ? data.th.trim() : existing.th,
    };

    memoryCache.set(cacheKey, merged);
    const displayKey = makeCacheKey(displayedText, kind);
    if (displayKey && displayKey !== cacheKey) {
      memoryCache.set(displayKey, merged);
    }
    persistCache();
    return merged;
  })();

  inflightRequests.set(cacheKey, requestPromise);
  try {
    return await requestPromise;
  } finally {
    inflightRequests.delete(cacheKey);
  }
}
