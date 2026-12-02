import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  Copy,
  Hash,
  Loader2,
  RefreshCw,
  ShoppingBag,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import type { Translations } from '../i18n';
import type { BilingualText, ProductTikTokSeoPack, SeoLanguagePreference } from '../types';

function normalizeSeoBilingual(val?: BilingualText | null): {
  primary: string;
  primaryLang: 'my' | 'en';
  secondary: string;
  secondaryLang: 'my' | 'en';
} {
  const my = typeof val?.my === 'string' ? val.my.trim() : '';
  const enRaw = typeof val?.en === 'string' ? val.en.trim() : '';
  const en = enRaw && enRaw.toLowerCase() !== my.toLowerCase() ? enRaw : '';

  if (my) {
    return {
      primary: my,
      primaryLang: 'my',
      secondary: en,
      secondaryLang: 'en',
    };
  }
  return {
    primary: enRaw,
    primaryLang: 'en',
    secondary: '',
    secondaryLang: 'en',
  };
}

function formatSeoBilingualLines(val?: BilingualText | null, prefix = ''): string[] {
  const pair = normalizeSeoBilingual(val);
  if (!pair.primary) return [];
  const lines = [`${prefix}${pair.primary}`];
  if (pair.secondary) {
    lines.push(`${prefix ? '  ' : ''}EN: ${pair.secondary}`);
  }
  return lines;
}

function SeoBilingualText({
  value,
  primaryClassName = 'text-xs text-slate-500 dark:text-slate-400 leading-relaxed select-text',
  secondaryClassName = 'mt-1 text-[11px] text-slate-500/90 dark:text-slate-400/90 leading-relaxed select-text',
}: {
  value?: BilingualText | null;
  primaryClassName?: string;
  secondaryClassName?: string;
}) {
  const pair = normalizeSeoBilingual(value);
  if (!pair.primary) return null;
  return (
    <>
      <p lang={pair.primaryLang} className={primaryClassName}>
        {pair.primary}
      </p>
      {pair.secondary && (
        <p lang={pair.secondaryLang} className={secondaryClassName}>
          {pair.secondary}
        </p>
      )}
    </>
  );
}

export function getAllSeoHashtags(pack: ProductTikTokSeoPack): string[] {
  return [
    ...pack.hashtags.broad,
    ...pack.hashtags.niche,
    ...pack.hashtags.buyerIntent,
  ];
}

export function buildTikTokSeoPostCopyText(pack: ProductTikTokSeoPack): string {
  const allTags = getAllSeoHashtags(pack).join(' ');
  return [pack.caption.trim(), allTags].filter(Boolean).join('\n\n').trim();
}

export function buildTikTokSeoFullCopyText(
  pack: ProductTikTokSeoPack,
  productTitle: string,
  t: Translations
): string {
  const st = t.studio.seoTab;
  const allTags = getAllSeoHashtags(pack).join(' ');
  const basketNames = pack.basketProductNames ?? [];
  const hasBasketNames = basketNames.length > 0;
  const stepOffset = hasBasketNames ? 1 : 0;
  const fmtStep = (n: number) => String(n).padStart(2, '0');
  const chosenLabelEn = pack.chosenLanguageLabel?.en?.trim() || '';
  const chosenLabelMy = pack.chosenLanguageLabel?.my?.trim() || '';
  const chosenLabelDisplay =
    chosenLabelEn && chosenLabelMy && chosenLabelEn.toLowerCase() !== chosenLabelMy.toLowerCase()
      ? `${chosenLabelEn} (${chosenLabelMy})`
      : chosenLabelEn || chosenLabelMy;

  const lines: string[] = [
    `=== TikTok SEO Pack: ${productTitle} ===`,
    ...(chosenLabelDisplay ? [`${st.chosenLanguagePrefix}: ${chosenLabelDisplay}`] : []),
    ...formatSeoBilingualLines(pack.strategyRationale),
    ...(hasBasketNames
      ? [
          '',
          `[01 · ${st.secBasketNames}]`,
          ...basketNames.map((name, idx) => `${idx + 1}. ${name}`),
          ...formatSeoBilingualLines(pack.basketProductNamesMeaning),
        ]
      : []),
    '',
    `[${fmtStep(1 + stepOffset)} · ${st.secTitles}]`,
    ...pack.titles.map((title, idx) => `${idx + 1}. ${title}`),
    ...formatSeoBilingualLines(pack.titlesMeaning),
    '',
    `[${fmtStep(2 + stepOffset)} · ${st.secCaption}]`,
    pack.caption,
    ...formatSeoBilingualLines(pack.captionMeaning),
    '',
    `[${fmtStep(3 + stepOffset)} · ${st.secHashtags}]`,
    allTags,
    '',
    `[${fmtStep(4 + stepOffset)} · ${st.secKeywords}]`,
    `${st.primaryKeywordsLabel}: ${pack.searchKeywords.primary.join(', ')}`,
    `${st.longTailQueriesLabel}: ${pack.searchKeywords.longTailQueries.join(' | ')}`,
    '',
    `[${fmtStep(5 + stepOffset)} · ${st.secSignals}]`,
    `${st.coverTextLabel}: ${pack.algorithmSignals.coverTextOptions.join(' / ')}`,
    `${st.spokenKeywordsLabel}: ${pack.algorithmSignals.spokenKeywords.join(' · ')}`,
    `${st.pinnedCommentLabel}: ${pack.algorithmSignals.pinnedComment}`,
    ...formatSeoBilingualLines(pack.algorithmSignals.postingTip, `${st.postingTipLabel}: `),
  ];
  return lines.join('\n').trim();
}

function formatShortSeoTime(iso?: string): string {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

interface TikTokSeoPackSectionProps {
  productTitle: string;
  seoPack: ProductTikTokSeoPack | null;
  savedSeoPacks?: ProductTikTokSeoPack[];
  isGeneratingSeoPack: boolean;
  seoPackError: string | null;
  isOffline: boolean;
  copiedKey: string | null;
  t: Translations;
  onGenerateSeoPack: (options?: {
    languagePreference?: SeoLanguagePreference;
    userHint?: string;
  }) => Promise<void>;
  onDeleteSavedSeoPack?: (packId: string) => void;
  onCopyText: (key: string, text: string) => void;
}

const SINGLE_LINE_HINT_HEIGHT_PX = 38;
const MAX_HINT_HEIGHT_PX = 132;

const LANGUAGE_OPTIONS: SeoLanguagePreference[] = ['auto', 'my', 'th', 'en', 'mix'];

export function TikTokSeoPackSection({
  productTitle,
  seoPack,
  savedSeoPacks,
  isGeneratingSeoPack,
  seoPackError,
  isOffline,
  copiedKey,
  t,
  onGenerateSeoPack,
  onDeleteSavedSeoPack,
  onCopyText,
}: TikTokSeoPackSectionProps) {
  const allPacks = useMemo(() => {
    const raw: ProductTikTokSeoPack[] = [
      ...(seoPack ? [seoPack] : []),
      ...(Array.isArray(savedSeoPacks) ? savedSeoPacks : []),
    ];
    const byId = new Map<string, ProductTikTokSeoPack>();
    for (const item of raw) {
      if (!item?.id || byId.has(item.id)) continue;
      byId.set(item.id, item);
    }
    return Array.from(byId.values()).sort(
      (a, b) => (Date.parse(b.generatedAt) || 0) - (Date.parse(a.generatedAt) || 0)
    );
  }, [seoPack, savedSeoPacks]);

  const [selectedPackId, setSelectedPackId] = useState<string | null>(null);
  const [languagePreference, setLanguagePreference] = useState<SeoLanguagePreference>(
    () => seoPack?.requestedLanguage ?? 'auto'
  );
  const [seoHint, setSeoHint] = useState('');
  const hintTextareaRef = useRef<HTMLTextAreaElement | null>(null);

  const syncHintHeight = useCallback(() => {
    const el = hintTextareaRef.current;
    if (!el) return;
    if (!el.value) {
      el.style.height = `${SINGLE_LINE_HINT_HEIGHT_PX}px`;
      el.style.overflowY = 'hidden';
      return;
    }
    el.style.height = `${SINGLE_LINE_HINT_HEIGHT_PX}px`;
    const computed = typeof window !== 'undefined' ? window.getComputedStyle(el) : null;
    const borderY = computed
      ? (parseFloat(computed.borderTopWidth) || 0) + (parseFloat(computed.borderBottomWidth) || 0)
      : 2;
    const contentHeight = el.scrollHeight + borderY;
    const nextHeight = Math.max(
      SINGLE_LINE_HINT_HEIGHT_PX,
      Math.min(contentHeight, MAX_HINT_HEIGHT_PX)
    );
    el.style.height = `${nextHeight}px`;
    el.style.overflowY = contentHeight > MAX_HINT_HEIGHT_PX ? 'auto' : 'hidden';
  }, []);

  useEffect(() => {
    setSeoHint('');
    setSelectedPackId(null);
    setLanguagePreference(seoPack?.requestedLanguage ?? 'auto');
  }, [productTitle]);

  useEffect(() => {
    setSelectedPackId(null);
  }, [seoPack?.id]);

  useEffect(() => {
    syncHintHeight();
  }, [seoHint, syncHintHeight]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    window.addEventListener('resize', syncHintHeight);
    return () => window.removeEventListener('resize', syncHintHeight);
  }, [syncHintHeight]);

  const triggerGenerateSeo = () => {
    void onGenerateSeoPack({
      languagePreference,
      userHint: seoHint,
    });
  };

  const activePack =
    (selectedPackId ? allPacks.find((p) => p.id === selectedPackId) : null) ??
    allPacks[0] ??
    null;

  const st = t.studio.seoTab;
  const allHashtags = activePack ? getAllSeoHashtags(activePack) : [];
  const basketNames = activePack?.basketProductNames ?? [];
  const hasBasketNames = basketNames.length > 0;
  const secNum = (baseIndex: number) => String(baseIndex + (hasBasketNames ? 1 : 0)).padStart(2, '0');

  return (
    <section
      aria-label={st.title}
      className="mt-3.5 rounded-xl bg-white dark:bg-[#131B24] border border-slate-200/90 dark:border-slate-800 overflow-hidden"
    >
      {/* Top Header, Language Selector, Hint Composer & Generate CTA */}
      <div className="px-4 py-3.5 sm:px-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="min-w-0">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              {st.title}
            </h2>
          </div>

          {activePack && !isGeneratingSeoPack && (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                data-testid="copy-seo-post-btn"
                onClick={() =>
                  onCopyText(`seo_post_${activePack.id}`, buildTikTokSeoPostCopyText(activePack))
                }
                className="h-9 px-3 rounded-lg border border-teal-500/70 bg-teal-50 dark:bg-teal-950/50 text-teal-700 dark:text-teal-300 hover:bg-teal-100/70 dark:hover:bg-teal-950 text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
              >
                {copiedKey === `seo_post_${activePack.id}` ? (
                  <Check className="w-3.5 h-3.5 shrink-0" />
                ) : (
                  <Copy className="w-3.5 h-3.5 shrink-0" />
                )}
                <span>
                  {copiedKey === `seo_post_${activePack.id}` ? t.studio.copied : st.copyPostBtn}
                </span>
              </button>

              <button
                type="button"
                data-testid="copy-seo-full-btn"
                onClick={() =>
                  onCopyText(
                    `seo_full_${activePack.id}`,
                    buildTikTokSeoFullCopyText(activePack, productTitle, t)
                  )
                }
                className="h-9 px-3 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-slate-300 dark:hover:border-slate-600 text-xs font-medium inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
              >
                {copiedKey === `seo_full_${activePack.id}` ? (
                  <Check className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400 shrink-0" />
                ) : (
                  <Copy className="w-3.5 h-3.5 shrink-0" />
                )}
                <span>
                  {copiedKey === `seo_full_${activePack.id}` ? t.studio.copied : st.copyFullBtn}
                </span>
              </button>
            </div>
          )}
        </div>

        {/* Language Mode Segmented Selector (Any language / Auto Best) */}
        <div
          role="radiogroup"
          aria-label={st.languageSelectorAria}
          className="flex items-center gap-1.5 overflow-x-auto no-scrollbar touch-pan-x pb-0.5"
        >
          {LANGUAGE_OPTIONS.map((opt) => {
            const active = languagePreference === opt;
            return (
              <button
                key={opt}
                type="button"
                role="radio"
                aria-checked={active}
                disabled={isGeneratingSeoPack}
                onClick={() => setLanguagePreference(opt)}
                className={`h-8 px-3 rounded-lg text-xs font-medium inline-flex items-center whitespace-nowrap shrink-0 cursor-pointer transition-colors disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                  active
                    ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950'
                    : 'bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-600'
                }`}
              >
                {st.languageOptions[opt]}
              </button>
            );
          })}
        </div>

        {/* Auto-growing 1-line Hint Textbox + Generate CTA */}
        <div className="flex flex-col sm:flex-row sm:items-end gap-2">
          <div className="relative flex-1 min-w-0">
            <textarea
              ref={hintTextareaRef}
              data-testid="tiktok-seo-hint-input"
              rows={1}
              value={seoHint}
              disabled={isGeneratingSeoPack || isOffline}
              onChange={(e) => setSeoHint(e.target.value)}
              onKeyDown={(e) => {
                if (
                  (e.metaKey || e.ctrlKey) &&
                  e.key === 'Enter' &&
                  !isGeneratingSeoPack &&
                  !isOffline
                ) {
                  e.preventDefault();
                  triggerGenerateSeo();
                }
              }}
              placeholder={st.hintPlaceholder}
              aria-label={st.hintAriaLabel}
              maxLength={800}
              className={`block w-full min-h-[38px] max-h-[132px] resize-none overflow-y-auto no-scrollbar rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/50 pl-3 ${
                seoHint ? 'pr-8' : 'pr-3'
              } py-[7px] text-[13px] leading-[22px] text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-teal-500 dark:focus:border-teal-400 focus:bg-white dark:focus:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500/20 transition-colors disabled:opacity-60`}
            />
            {seoHint && !isGeneratingSeoPack && (
              <button
                type="button"
                aria-label={st.clearHintAria}
                onClick={() => {
                  setSeoHint('');
                  hintTextareaRef.current?.focus();
                }}
                className="absolute right-1.5 top-[5px] h-7 w-7 rounded-md inline-flex items-center justify-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <button
            type="button"
            data-testid="generate-seo-pack-btn"
            disabled={isGeneratingSeoPack || isOffline}
            onClick={triggerGenerateSeo}
            className="h-[38px] px-3.5 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60 bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-white text-white dark:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
          >
            {isGeneratingSeoPack ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
            ) : activePack ? (
              <RefreshCw className="w-3.5 h-3.5 shrink-0" />
            ) : (
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
            )}
            <span>
              {isGeneratingSeoPack
                ? st.generatingBtn
                : activePack
                  ? st.regenerateBtn
                  : st.generateBtn}
            </span>
          </button>
        </div>
      </div>

      {isOffline && !isGeneratingSeoPack && (
        <p className="px-4 sm:px-5 pb-3 text-xs font-medium text-amber-700 dark:text-amber-400">
          {t.kalodata.offlineNotice}
        </p>
      )}

      {/* Auto-Saved SEO Packs Switcher Bar */}
      {!isGeneratingSeoPack && allPacks.length > 0 && (
        <div
          data-testid="saved-seo-packs-bar"
          className="px-4 py-2.5 sm:px-5 border-t border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/40 space-y-2"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400 tabular-nums">
              Auto-saved SEO Packs ({allPacks.length})
            </span>
            <span className="text-[11px] text-slate-400 dark:text-slate-500">
              အသစ်ထုတ်တိုင်း အဟောင်းများကိုပါ သိမ်းပေးထားသည်
            </span>
          </div>
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar touch-pan-x pb-0.5">
            {allPacks.map((pack, idx) => {
              const isSelected = activePack?.id === pack.id;
              const num = String(idx + 1).padStart(2, '0');
              const langLabel =
                pack.chosenLanguageLabel?.en?.trim() ||
                pack.chosenLanguageLabel?.my?.trim() ||
                pack.requestedLanguage.toUpperCase();
              const timeStr = formatShortSeoTime(pack.generatedAt);
              return (
                <div
                  key={pack.id}
                  className={`h-8 pl-2.5 pr-1 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors ${
                    isSelected
                      ? 'bg-teal-600 text-white dark:bg-teal-500 dark:text-slate-950'
                      : 'bg-white dark:bg-[#131B24] border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedPackId(pack.id)}
                    className="max-w-[200px] truncate cursor-pointer text-left inline-flex items-center gap-1"
                    title={`${langLabel}${timeStr ? ` · ${timeStr}` : ''}`}
                  >
                    <span className="font-mono tabular-nums opacity-75">#{num}</span>
                    <span className="truncate">{idx === 0 ? `Latest · ${langLabel}` : langLabel}</span>
                    {timeStr && (
                      <span className="font-mono text-[11px] tabular-nums opacity-75">
                        · {timeStr}
                      </span>
                    )}
                  </button>
                  {onDeleteSavedSeoPack && (
                    <button
                      type="button"
                      aria-label={`Delete saved SEO pack ${num}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (selectedPackId === pack.id) setSelectedPackId(null);
                        onDeleteSavedSeoPack(pack.id);
                      }}
                      className={`w-6 h-6 rounded inline-flex items-center justify-center cursor-pointer transition-colors ${
                        isSelected
                          ? 'hover:bg-white/20 text-white dark:text-slate-950'
                          : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-red-500'
                      }`}
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Loading Skeleton */}
      {isGeneratingSeoPack && (
        <div className="p-4 sm:p-5 border-t border-slate-100 dark:border-slate-800 space-y-4">
          <div className="space-y-2 animate-pulse">
            <div className="h-4 w-1/3 rounded bg-slate-100 dark:bg-slate-800/80" />
            <div className="h-3.5 w-3/4 rounded bg-slate-100 dark:bg-slate-800/60" />
          </div>
          {[1, 2, 3, 4].map((slot) => (
            <div
              key={slot}
              className="p-4 rounded-lg border border-slate-100 dark:border-slate-800 space-y-2 animate-pulse"
            >
              <div className="h-3.5 w-1/4 rounded bg-slate-100 dark:bg-slate-800/80" />
              <div className="h-12 w-full rounded bg-slate-100 dark:bg-slate-800/60" />
            </div>
          ))}
        </div>
      )}

      {/* Error State */}
      {!isGeneratingSeoPack && seoPackError && (
        <div className="p-4 sm:p-5 border-t border-red-200/80 dark:border-red-900/50 bg-red-50/50 dark:bg-red-950/20 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs sm:text-sm text-red-700 dark:text-red-300">{seoPackError}</p>
          <button
            type="button"
            onClick={triggerGenerateSeo}
            className="h-9 px-3.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-medium whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
          >
            {t.discover.retry}
          </button>
        </div>
      )}

      {/* Empty State */}
      {!isGeneratingSeoPack && !activePack && !seoPackError && (
        <div className="min-h-[50vh] sm:min-h-[55vh] flex items-center justify-center px-4 py-12 sm:px-6 border-t border-slate-100 dark:border-slate-800 text-center">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            {st.emptyTitle}
          </p>
        </div>
      )}

      {/* Generated 5-Section Winning TikTok SEO Pack */}
      {!isGeneratingSeoPack && activePack && (
        <article
          data-testid="tiktok-seo-pack-blueprint"
          className="border-t border-slate-100 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800/90"
        >
          {/* Winning Language & Strategy Rationale */}
          <div className="p-4 sm:p-5 space-y-1.5">
            {(activePack.chosenLanguageLabel.en || activePack.chosenLanguageLabel.my) && (
              <p className="text-xs font-semibold text-teal-700 dark:text-teal-300 select-text">
                {st.chosenLanguagePrefix}:{' '}
                {[
                  activePack.chosenLanguageLabel.en?.trim(),
                  activePack.chosenLanguageLabel.my?.trim(),
                ]
                  .filter(
                    (part, idx, arr) =>
                      Boolean(part) &&
                      arr.findIndex((p) => p?.toLowerCase() === part?.toLowerCase()) === idx
                  )
                  .join(' · ')}
              </p>
            )}
            <SeoBilingualText
              value={activePack.strategyRationale}
              primaryClassName="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed select-text"
              secondaryClassName="mt-1 text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 leading-relaxed select-text"
            />
          </div>

          {/* 01. Affiliate Yellow Basket Product Names */}
          {hasBasketNames && (
            <div data-testid="tiktok-seo-basket-names" className="p-4 sm:p-5 space-y-2.5">
              <h3 className="text-xs font-semibold text-slate-600 dark:text-slate-300 flex items-center gap-2">
                <span className="font-mono-num text-amber-600 dark:text-amber-400 font-bold">01</span>
                <ShoppingBag className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400 shrink-0" />
                <span>{st.secBasketNames}</span>
              </h3>

              <ol className="space-y-2">
                {basketNames.map((name, idx) => {
                  const key = `seo_basket_${activePack.id}_${idx}`;
                  return (
                    <li
                      key={idx}
                      className="flex items-center justify-between gap-2.5 rounded-lg bg-amber-50/55 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-800/45 px-3 py-2.5"
                    >
                      <div className="flex items-start gap-2 min-w-0">
                        <span className="font-mono-num text-[11px] font-semibold text-amber-600 dark:text-amber-400 shrink-0 mt-0.5">
                          0{idx + 1}
                        </span>
                        <span className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-slate-100 leading-relaxed select-text">
                          {name}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onCopyText(key, name)}
                        aria-label={t.studio.copy}
                        className="h-7 px-2 rounded-md border border-amber-200 dark:border-amber-800/70 bg-white/80 dark:bg-slate-900/60 text-[11px] font-medium text-slate-700 dark:text-slate-200 hover:border-amber-300 dark:hover:border-amber-700 inline-flex items-center gap-1 shrink-0 cursor-pointer"
                      >
                        {copiedKey === key ? (
                          <Check className="w-3 h-3 text-teal-600 dark:text-teal-400" />
                        ) : (
                          <Copy className="w-3 h-3" />
                        )}
                        <span>{copiedKey === key ? t.studio.copied : t.studio.copy}</span>
                      </button>
                    </li>
                  );
                })}
              </ol>

              <SeoBilingualText value={activePack.basketProductNamesMeaning} />
            </div>
          )}

          {/* Search-Indexed Titles */}
          <div className="p-4 sm:p-5 space-y-2.5">
            <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-2">
              <span className="font-mono-num text-teal-600 dark:text-teal-400 font-bold">
                {secNum(1)}
              </span>
              <span>{st.secTitles}</span>
            </h3>

            <ol className="space-y-2">
              {activePack.titles.map((title, idx) => {
                const key = `seo_title_${activePack.id}_${idx}`;
                return (
                  <li
                    key={idx}
                    className="flex items-start justify-between gap-2.5 rounded-lg bg-slate-50/80 dark:bg-slate-900/45 border border-slate-200/70 dark:border-slate-800 px-3 py-2.5"
                  >
                    <div className="flex items-start gap-2 min-w-0">
                      <span className="font-mono-num text-[11px] font-semibold text-teal-600 dark:text-teal-400 shrink-0 mt-0.5">
                        0{idx + 1}
                      </span>
                      <span className="text-xs sm:text-sm font-medium text-slate-900 dark:text-slate-100 leading-relaxed select-text">
                        {title}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onCopyText(key, title)}
                      aria-label={t.studio.copy}
                      className="h-7 px-2 rounded-md border border-slate-200 dark:border-slate-700 text-[11px] font-medium text-slate-600 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-600 inline-flex items-center gap-1 shrink-0 cursor-pointer"
                    >
                      {copiedKey === key ? (
                        <Check className="w-3 h-3 text-teal-600 dark:text-teal-400" />
                      ) : (
                        <Copy className="w-3 h-3" />
                      )}
                      <span>{copiedKey === key ? t.studio.copied : t.studio.copy}</span>
                    </button>
                  </li>
                );
              })}
            </ol>

            <SeoBilingualText value={activePack.titlesMeaning} />
          </div>

          {/* 02. Ready-to-Paste TikTok Caption */}
          <div className="p-4 sm:p-5 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-2">
                <span className="font-mono-num text-teal-600 dark:text-teal-400 font-bold">
                  {secNum(2)}
                </span>
                <span>{st.secCaption}</span>
              </h3>
              <button
                type="button"
                onClick={() => onCopyText(`seo_caption_${activePack.id}`, activePack.caption)}
                className="h-7 px-2.5 rounded-md border border-slate-200 dark:border-slate-700 text-[11px] font-medium text-slate-600 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-600 inline-flex items-center gap-1 cursor-pointer"
              >
                {copiedKey === `seo_caption_${activePack.id}` ? (
                  <Check className="w-3 h-3 text-teal-600 dark:text-teal-400" />
                ) : (
                  <Copy className="w-3 h-3" />
                )}
                <span>
                  {copiedKey === `seo_caption_${activePack.id}` ? t.studio.copied : st.copyCaptionBtn}
                </span>
              </button>
            </div>

            <div
              data-testid="tiktok-seo-caption-box"
              className="rounded-lg bg-teal-50/40 dark:bg-teal-950/20 border border-teal-200/70 dark:border-teal-900/50 p-3.5 sm:p-4"
            >
              <p className="text-xs sm:text-sm text-slate-900 dark:text-slate-100 leading-relaxed whitespace-pre-wrap select-text">
                {activePack.caption}
              </p>
            </div>

            <SeoBilingualText value={activePack.captionMeaning} />
          </div>

          {/* 03. 3-Tier Strategic Hashtags */}
          <div className="p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-2">
                <span className="font-mono-num text-teal-600 dark:text-teal-400 font-bold">
                  {secNum(3)}
                </span>
                <span>{st.secHashtags}</span>
              </h3>
              {allHashtags.length > 0 && (
                <button
                  type="button"
                  onClick={() => onCopyText(`seo_tags_${activePack.id}`, allHashtags.join(' '))}
                  className="h-7 px-2.5 rounded-md border border-slate-200 dark:border-slate-700 text-[11px] font-medium text-slate-600 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-600 inline-flex items-center gap-1 cursor-pointer"
                >
                  {copiedKey === `seo_tags_${activePack.id}` ? (
                    <Check className="w-3 h-3 text-teal-600 dark:text-teal-400" />
                  ) : (
                    <Hash className="w-3 h-3" />
                  )}
                  <span>
                    {copiedKey === `seo_tags_${activePack.id}` ? t.studio.copied : st.copyHashtagsBtn}
                  </span>
                </button>
              )}
            </div>

            <div className="space-y-2.5 text-xs sm:text-sm">
              {activePack.hashtags.broad.length > 0 && (
                <div>
                  <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    {st.hashtagsBroadLabel}
                  </p>
                  <p className="mt-0.5 text-teal-700 dark:text-teal-300 font-medium leading-relaxed select-text">
                    {activePack.hashtags.broad.join('  ')}
                  </p>
                </div>
              )}

              {activePack.hashtags.niche.length > 0 && (
                <div>
                  <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    {st.hashtagsNicheLabel}
                  </p>
                  <p className="mt-0.5 text-teal-700 dark:text-teal-300 font-medium leading-relaxed select-text">
                    {activePack.hashtags.niche.join('  ')}
                  </p>
                </div>
              )}

              {activePack.hashtags.buyerIntent.length > 0 && (
                <div>
                  <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    {st.hashtagsBuyerIntentLabel}
                  </p>
                  <p className="mt-0.5 text-teal-700 dark:text-teal-300 font-medium leading-relaxed select-text">
                    {activePack.hashtags.buyerIntent.join('  ')}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* 04. Search Keywords & Long-Tail Buyer Queries */}
          <div className="p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-2">
                <span className="font-mono-num text-teal-600 dark:text-teal-400 font-bold">
                  {secNum(4)}
                </span>
                <span>{st.secKeywords}</span>
              </h3>
              <button
                type="button"
                onClick={() =>
                  onCopyText(
                    `seo_kw_${activePack.id}`,
                    [
                      ...activePack.searchKeywords.primary,
                      ...activePack.searchKeywords.longTailQueries,
                    ].join(', ')
                  )
                }
                className="h-7 px-2.5 rounded-md border border-slate-200 dark:border-slate-700 text-[11px] font-medium text-slate-600 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-600 inline-flex items-center gap-1 cursor-pointer"
              >
                {copiedKey === `seo_kw_${activePack.id}` ? (
                  <Check className="w-3 h-3 text-teal-600 dark:text-teal-400" />
                ) : (
                  <Copy className="w-3 h-3" />
                )}
                <span>
                  {copiedKey === `seo_kw_${activePack.id}` ? t.studio.copied : st.copyKeywordsBtn}
                </span>
              </button>
            </div>

            <div className="space-y-2.5 text-xs sm:text-sm">
              {activePack.searchKeywords.primary.length > 0 && (
                <div>
                  <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    {st.primaryKeywordsLabel}
                  </p>
                  <p className="mt-0.5 text-slate-800 dark:text-slate-200 leading-relaxed select-text">
                    {activePack.searchKeywords.primary.join(' · ')}
                  </p>
                </div>
              )}

              {activePack.searchKeywords.longTailQueries.length > 0 && (
                <div>
                  <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    {st.longTailQueriesLabel}
                  </p>
                  <ul className="mt-1 space-y-1 text-slate-700 dark:text-slate-300 list-disc pl-4 leading-relaxed select-text">
                    {activePack.searchKeywords.longTailQueries.map((query, i) => (
                      <li key={i}>{query}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          {/* 05. 4-Signal Algorithm Boosters & Posting Strategy */}
          <div className="p-4 sm:p-5 space-y-3">
            <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-2">
              <span className="font-mono-num text-teal-600 dark:text-teal-400 font-bold">
                {secNum(5)}
              </span>
              <span>{st.secSignals}</span>
            </h3>

            <div className="space-y-3 text-xs sm:text-sm">
              {activePack.algorithmSignals.coverTextOptions.length > 0 && (
                <div>
                  <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    {st.coverTextLabel}
                  </p>
                  <ul className="mt-1 space-y-1 text-slate-800 dark:text-slate-200 list-disc pl-4 leading-relaxed select-text">
                    {activePack.algorithmSignals.coverTextOptions.map((line, i) => (
                      <li key={i}>{line}</li>
                    ))}
                  </ul>
                </div>
              )}

              {activePack.algorithmSignals.spokenKeywords.length > 0 && (
                <div>
                  <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    {st.spokenKeywordsLabel}
                  </p>
                  <p className="mt-0.5 text-slate-800 dark:text-slate-200 leading-relaxed select-text">
                    {activePack.algorithmSignals.spokenKeywords.join(' · ')}
                  </p>
                </div>
              )}

              {activePack.algorithmSignals.pinnedComment && (
                <div className="rounded-lg bg-slate-50/80 dark:bg-slate-900/45 border border-slate-200/75 dark:border-slate-800 p-3 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      {st.pinnedCommentLabel}
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        onCopyText(
                          `seo_pin_${activePack.id}`,
                          activePack.algorithmSignals.pinnedComment
                        )
                      }
                      className="h-6 px-2 rounded border border-slate-200 dark:border-slate-700 text-[11px] font-medium text-slate-600 dark:text-slate-300 inline-flex items-center gap-1 cursor-pointer"
                    >
                      {copiedKey === `seo_pin_${activePack.id}` ? (
                        <Check className="w-3 h-3 text-teal-600 dark:text-teal-400" />
                      ) : (
                        <Copy className="w-3 h-3" />
                      )}
                      <span>
                        {copiedKey === `seo_pin_${activePack.id}` ? t.studio.copied : t.studio.copy}
                      </span>
                    </button>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-900 dark:text-slate-100 leading-relaxed select-text">
                    {activePack.algorithmSignals.pinnedComment}
                  </p>
                </div>
              )}

              {(activePack.algorithmSignals.postingTip.my?.trim() ||
                activePack.algorithmSignals.postingTip.en?.trim()) && (
                <div className="pt-1 border-t border-slate-100 dark:border-slate-800/80">
                  <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    {st.postingTipLabel}
                  </p>
                  <SeoBilingualText
                    value={activePack.algorithmSignals.postingTip}
                    primaryClassName="mt-0.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed select-text"
                    secondaryClassName="mt-1 text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed select-text"
                  />
                </div>
              )}
            </div>
          </div>
        </article>
      )}
    </section>
  );
}
