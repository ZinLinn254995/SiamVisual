import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Bookmark,
  BookmarkCheck,
  Check,
  Clapperboard,
  Copy,
  Loader2,
  RefreshCw,
  Sparkles,
  Trash2,
  Video,
  X,
} from 'lucide-react';
import type { Translations } from '../i18n';
import type {
  BilingualText,
  DeepVideoIdeaBlueprint,
  VideoProductionMode,
  VisualReferenceImageMode,
} from '../types';
import { VisualProductionSheetPanel } from './VisualProductionSheetPanel';

function normalizeBilingualPair(val?: BilingualText | null): {
  my: string;
  en: string;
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
      my,
      en,
      primary: my,
      primaryLang: 'my',
      secondary: en,
      secondaryLang: 'en',
    };
  }
  return {
    my: '',
    en: enRaw,
    primary: enRaw,
    primaryLang: 'en',
    secondary: '',
    secondaryLang: 'en',
  };
}

function formatBilingualCopyLines(
  val?: BilingualText | null,
  prefix = ''
): string[] {
  const pair = normalizeBilingualPair(val);
  if (!pair.primary) return [];
  const lines: string[] = [`${prefix}${pair.primary}`];
  if (pair.secondary) {
    lines.push(`${prefix ? '  ' : ''}EN: ${pair.secondary}`);
  }
  return lines;
}

function BilingualTextBlock({
  value,
  primaryClassName = 'text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed whitespace-pre-wrap select-text',
  secondaryClassName = 'mt-1.5 text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 leading-relaxed whitespace-pre-wrap select-text',
  quotePrimary = false,
}: {
  value?: BilingualText | null;
  primaryClassName?: string;
  secondaryClassName?: string;
  quotePrimary?: boolean;
}) {
  const pair = normalizeBilingualPair(value);
  if (!pair.primary) return null;
  return (
    <>
      <p lang={pair.primaryLang} className={primaryClassName}>
        {quotePrimary ? `“${pair.primary}”` : pair.primary}
      </p>
      {pair.secondary && (
        <p lang={pair.secondaryLang} className={secondaryClassName}>
          {quotePrimary ? `“${pair.secondary}”` : pair.secondary}
        </p>
      )}
    </>
  );
}

export function buildDeepIdeaCopyText(
  idea: DeepVideoIdeaBlueprint,
  productTitle: string,
  t: Translations
): string {
  const vi = t.studio.videoIdeas;
  const bp = idea.blueprint;
  const modeTag =
    idea.productionMode === 'ai_production' ? vi.modeAiTag : vi.modeHumanTag;
  const titlePair = normalizeBilingualPair(idea.title);
  const angleText = idea.creativeAngle.my?.trim() || idea.creativeAngle.en?.trim() || '';
  const audienceText =
    idea.targetMyanmarAudience.my?.trim() || idea.targetMyanmarAudience.en?.trim() || '';
  const formatText = idea.ugcFormat.en?.trim() || idea.ugcFormat.my?.trim() || '';
  const hookTypeText =
    bp.hookStrategy.hookType.en?.trim() || bp.hookStrategy.hookType.my?.trim() || '';

  const metaParts = [
    modeTag,
    angleText,
    audienceText,
    vi.frameworks[idea.framework],
    vi.awarenessLevels[idea.awarenessLevel],
    formatText,
    idea.recommendedDuration,
  ].filter((part) => Boolean(part && part.trim()));

  const extraMy = bp.hookStrategy.extraHooks.my ?? [];
  const extraEn = bp.hookStrategy.extraHooks.en ?? [];
  const extraCount = Math.max(extraMy.length, extraEn.length);
  const extraLines: string[] = [];
  for (let i = 0; i < extraCount; i++) {
    const myLine = extraMy[i]?.trim() || '';
    const enLine = extraEn[i]?.trim() || '';
    const primary = myLine || enLine;
    if (!primary) continue;
    extraLines.push(`${i + 1}. ${primary}`);
    if (myLine && enLine && enLine.toLowerCase() !== myLine.toLowerCase()) {
      extraLines.push(`   EN: ${enLine}`);
    }
  }

  const scriptPair = normalizeBilingualPair(bp.fullSpokenScript);

  const lines: string[] = [
    `=== ${productTitle} ===`,
    titlePair.primary,
    ...(titlePair.secondary ? [titlePair.secondary] : []),
    ...(metaParts.length > 0 ? [metaParts.join(' · ')] : []),
    '',
    `[01 · ${vi.secConceptTitle}]`,
    ...formatBilingualCopyLines(bp.conceptAndStrategy),
    '',
    `[02 · ${vi.secPsychologyTitle}]`,
    ...formatBilingualCopyLines(bp.audiencePsychology),
    '',
    `[03 · ${vi.secHookTitle}]`,
    ...(hookTypeText ? [`Style: ${hookTypeText}`] : []),
    ...formatBilingualCopyLines(bp.hookStrategy.visualHook, `- ${vi.visualShortLabel}: `),
    ...formatBilingualCopyLines(bp.hookStrategy.verbalHook, `- ${vi.verbalHookLabel}: `),
    ...formatBilingualCopyLines(bp.hookStrategy.textHook, `- ${vi.onScreenShortLabel}: `),
    ...(extraLines.length > 0 ? ['', `${vi.extraHooksLabel}:`, ...extraLines] : []),
    '',
    `[04 · ${vi.secFlowTitle}]`,
    ...formatBilingualCopyLines(bp.videoFlow.bridgeHold, `- ${vi.bridgeSectionLabel}: `),
    ...formatBilingualCopyLines(bp.videoFlow.bodyAndVisualProof, `- ${vi.coreFlowLabel}: `),
    ...formatBilingualCopyLines(bp.videoFlow.objectionHandling, `- ${vi.objectionLabel}: `),
    ...formatBilingualCopyLines(bp.videoFlow.closingCta, `- ${vi.ctaShortLabel}: `),
    ...formatBilingualCopyLines(bp.videoFlow.muteTestNote, `- ${vi.muteTestLabel}: `),
    '',
    `[05 · ${vi.secScriptTitle}]`,
    scriptPair.primary,
    ...(scriptPair.secondary ? ['', `EN Reference:`, scriptPair.secondary] : []),
    '',
    `[06 · ${vi.secProductionTitle}]`,
    ...formatBilingualCopyLines(bp.productionAndTesting),
  ];

  return lines.join('\n').trim();
}

interface VideoIdeasSectionProps {
  productTitle: string;
  currentIdea: DeepVideoIdeaBlueprint | null;
  savedIdeas: DeepVideoIdeaBlueprint[];
  isAnalyzingProduct: boolean;
  analysisError: string | null;
  isGeneratingVisualPrompts?: boolean;
  visualPromptsError?: string | null;
  isOffline: boolean;
  copiedKey: string | null;
  t: Translations;
  onAnalyzeProduct: (
    userHint?: string,
    productionMode?: VideoProductionMode
  ) => Promise<void>;
  onGenerateVisualPrompts?: (
    idea: DeepVideoIdeaBlueprint,
    options?: { referenceImageMode?: VisualReferenceImageMode; userHint?: string }
  ) => Promise<void>;
  onToggleSaveIdea?: (idea: DeepVideoIdeaBlueprint) => void;
  onDeleteSavedIdea?: (ideaId: string) => void;
  onCopyText: (key: string, text: string) => void;
}

const SINGLE_LINE_HINT_HEIGHT_PX = 38;
const MAX_HINT_HEIGHT_PX = 132;

export function VideoIdeasSection({
  productTitle,
  currentIdea,
  savedIdeas,
  isAnalyzingProduct,
  analysisError,
  isGeneratingVisualPrompts = false,
  visualPromptsError = null,
  isOffline,
  copiedKey,
  t,
  onAnalyzeProduct,
  onGenerateVisualPrompts,
  onToggleSaveIdea,
  onDeleteSavedIdea,
  onCopyText,
}: VideoIdeasSectionProps) {
  const [selectedIdeaId, setSelectedIdeaId] = useState<string | null>(null);
  const [productionMode, setProductionMode] = useState<VideoProductionMode>(
    () => currentIdea?.productionMode ?? 'human_filming'
  );
  const [ideaHint, setIdeaHint] = useState('');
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

  // Reset hint and sync mode when switching to a different product
  useEffect(() => {
    setIdeaHint('');
    setProductionMode(currentIdea?.productionMode ?? 'human_filming');
  }, [productTitle]);

  // Keep textarea height synced to line count (1-line default, capped at MAX_HINT_HEIGHT_PX)
  useEffect(() => {
    syncHintHeight();
  }, [ideaHint, syncHintHeight]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    window.addEventListener('resize', syncHintHeight);
    return () => window.removeEventListener('resize', syncHintHeight);
  }, [syncHintHeight]);

  // Whenever a brand-new idea is generated, jump back to display it immediately
  useEffect(() => {
    setSelectedIdeaId(null);
    if (currentIdea?.productionMode) {
      setProductionMode(currentIdea.productionMode);
    }
  }, [currentIdea?.id]);

  const triggerGenerateWithHint = () => {
    void onAnalyzeProduct(ideaHint, productionMode);
  };

  const activeIdea: DeepVideoIdeaBlueprint | null =
    (selectedIdeaId ? savedIdeas.find((item) => item.id === selectedIdeaId) : null) ??
    currentIdea ??
    savedIdeas[0] ??
    null;

  const isViewingSavedOnly = Boolean(
    activeIdea && currentIdea && activeIdea.id !== currentIdea.id
  );
  const isActiveIdeaSaved = Boolean(
    activeIdea && savedIdeas.some((item) => item.id === activeIdea.id)
  );
  const hasAnyIdea = Boolean(currentIdea || savedIdeas.length > 0);
  const vi = t.studio.videoIdeas;

  const titlePair = activeIdea ? normalizeBilingualPair(activeIdea.title) : null;
  const hookTypeBadge = activeIdea
    ? activeIdea.blueprint.hookStrategy.hookType.en?.trim() ||
      activeIdea.blueprint.hookStrategy.hookType.my?.trim() ||
      ''
    : '';
  const extraHookRows = activeIdea
    ? (() => {
        const myHooks = activeIdea.blueprint.hookStrategy.extraHooks.my ?? [];
        const enHooks = activeIdea.blueprint.hookStrategy.extraHooks.en ?? [];
        const total = Math.max(myHooks.length, enHooks.length);
        const rows: Array<{ primary: string; primaryLang: 'my' | 'en'; secondary: string }> = [];
        for (let i = 0; i < total; i++) {
          const myText = myHooks[i]?.trim() || '';
          const enText = enHooks[i]?.trim() || '';
          if (myText) {
            rows.push({
              primary: myText,
              primaryLang: 'my',
              secondary: enText && enText.toLowerCase() !== myText.toLowerCase() ? enText : '',
            });
          } else if (enText) {
            rows.push({ primary: enText, primaryLang: 'en', secondary: '' });
          }
        }
        return rows;
      })()
    : [];
  const spokenScriptPair = activeIdea
    ? normalizeBilingualPair(activeIdea.blueprint.fullSpokenScript)
    : null;

  const metaParts = activeIdea
    ? [
        activeIdea.productionMode === 'ai_production' ? vi.modeAiTag : vi.modeHumanTag,
        activeIdea.creativeAngle.my?.trim() || activeIdea.creativeAngle.en?.trim() || '',
        activeIdea.targetMyanmarAudience.my?.trim() ||
          activeIdea.targetMyanmarAudience.en?.trim() ||
          '',
        vi.frameworks[activeIdea.framework],
        vi.awarenessLevels[activeIdea.awarenessLevel],
        activeIdea.ugcFormat.en?.trim() || activeIdea.ugcFormat.my?.trim() || '',
        activeIdea.recommendedDuration,
      ].filter((part) => Boolean(part && part.trim()))
    : [];

  return (
    <section
      aria-label={vi.audienceSubtitle}
      className="mt-3.5 rounded-xl bg-white dark:bg-[#131B24] border border-slate-200/90 dark:border-slate-800 overflow-hidden"
    >
      {/* Top Header, Hint Composer & Primary Actions */}
      <div className="px-4 py-3.5 sm:px-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="min-w-0">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              {vi.audienceSubtitle}
            </h2>
          </div>

          {activeIdea && !isAnalyzingProduct && (
            <div className="flex flex-wrap items-center gap-2">
              {onToggleSaveIdea && (
                <button
                  type="button"
                  data-testid="save-video-idea-btn"
                  onClick={() => onToggleSaveIdea(activeIdea)}
                  className={`h-9 px-3 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                    isActiveIdeaSaved
                      ? 'border border-teal-500/70 bg-teal-50 dark:bg-teal-950/50 text-teal-700 dark:text-teal-300'
                      : 'border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-teal-400 dark:hover:border-teal-600'
                  }`}
                >
                  {isActiveIdeaSaved ? (
                    <BookmarkCheck className="w-3.5 h-3.5 shrink-0" />
                  ) : (
                    <Bookmark className="w-3.5 h-3.5 shrink-0" />
                  )}
                  <span>{isActiveIdeaSaved ? vi.savedIdeaBtn : vi.saveIdeaBtn}</span>
                </button>
              )}

              <button
                type="button"
                onClick={() =>
                  onCopyText(
                    `deep_idea_${activeIdea.id}`,
                    buildDeepIdeaCopyText(activeIdea, productTitle, t)
                  )
                }
                className="h-9 px-3 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-slate-300 dark:hover:border-slate-600 text-xs font-medium inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
              >
                {copiedKey === `deep_idea_${activeIdea.id}` ? (
                  <Check className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400 shrink-0" />
                ) : (
                  <Copy className="w-3.5 h-3.5 shrink-0" />
                )}
                <span>
                  {copiedKey === `deep_idea_${activeIdea.id}`
                    ? t.studio.copied
                    : t.studio.analysisCopyBtn}
                </span>
              </button>
            </div>
          )}
        </div>

        {/* Production Mode Selector (Human Filming vs AI Video Creation) */}
        <div
          role="radiogroup"
          aria-label={vi.productionModeLabel}
          className="grid grid-cols-2 gap-2"
        >
          <button
            type="button"
            role="radio"
            aria-checked={productionMode === 'human_filming'}
            data-testid="production-mode-human"
            disabled={isAnalyzingProduct}
            onClick={() => setProductionMode('human_filming')}
            className={`h-10 px-3 rounded-lg border text-left transition-colors cursor-pointer disabled:opacity-60 inline-flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
              productionMode === 'human_filming'
                ? 'border-teal-600 dark:border-teal-400 bg-teal-50/55 dark:bg-teal-950/35 text-slate-900 dark:text-slate-100'
                : 'border-slate-200 dark:border-slate-700/90 bg-white dark:bg-[#131B24] text-slate-600 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-600'
            }`}
          >
            <Video
              className={`w-4 h-4 shrink-0 ${
                productionMode === 'human_filming'
                  ? 'text-teal-600 dark:text-teal-400'
                  : 'text-slate-400 dark:text-slate-500'
              }`}
            />
            <span className="text-xs font-semibold truncate">{vi.modeHumanLabel}</span>
          </button>

          <button
            type="button"
            role="radio"
            aria-checked={productionMode === 'ai_production'}
            data-testid="production-mode-ai"
            disabled={isAnalyzingProduct}
            onClick={() => setProductionMode('ai_production')}
            className={`h-10 px-3 rounded-lg border text-left transition-colors cursor-pointer disabled:opacity-60 inline-flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
              productionMode === 'ai_production'
                ? 'border-teal-600 dark:border-teal-400 bg-teal-50/55 dark:bg-teal-950/35 text-slate-900 dark:text-slate-100'
                : 'border-slate-200 dark:border-slate-700/90 bg-white dark:bg-[#131B24] text-slate-600 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-600'
            }`}
          >
            <Clapperboard
              className={`w-4 h-4 shrink-0 ${
                productionMode === 'ai_production'
                  ? 'text-teal-600 dark:text-teal-400'
                  : 'text-slate-400 dark:text-slate-500'
              }`}
            />
            <span className="text-xs font-semibold truncate">{vi.modeAiLabel}</span>
          </button>
        </div>

        {/* Auto-growing 1-line Hint Textbox + Generate / Try Another CTA */}
        <div className="flex flex-col sm:flex-row sm:items-end gap-2">
          <div className="relative flex-1 min-w-0">
            <textarea
              ref={hintTextareaRef}
              data-testid="video-idea-hint-input"
              rows={1}
              value={ideaHint}
              disabled={isAnalyzingProduct || isOffline}
              onChange={(e) => setIdeaHint(e.target.value)}
              onKeyDown={(e) => {
                if ((e.metaKey || e.ctrlKey) && e.key === 'Enter' && !isAnalyzingProduct && !isOffline) {
                  e.preventDefault();
                  triggerGenerateWithHint();
                }
              }}
              placeholder={
                productionMode === 'ai_production' ? vi.aiHintPlaceholder : vi.hintPlaceholder
              }
              aria-label={vi.hintAriaLabel}
              maxLength={800}
              className={`block w-full min-h-[38px] max-h-[132px] resize-none overflow-y-auto no-scrollbar rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/50 pl-3 ${
                ideaHint ? 'pr-8' : 'pr-3'
              } py-[7px] text-[13px] leading-[22px] text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-teal-500 dark:focus:border-teal-400 focus:bg-white dark:focus:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500/20 transition-colors disabled:opacity-60`}
            />
            {ideaHint && !isAnalyzingProduct && (
              <button
                type="button"
                aria-label={vi.clearHintAria}
                onClick={() => {
                  setIdeaHint('');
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
            disabled={isAnalyzingProduct || isOffline}
            onClick={triggerGenerateWithHint}
            className="h-[38px] px-3.5 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60 bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-white text-white dark:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
          >
            {isAnalyzingProduct ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
            ) : hasAnyIdea ? (
              <RefreshCw className="w-3.5 h-3.5 shrink-0" />
            ) : (
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
            )}
            <span>
              {isAnalyzingProduct
                ? t.studio.analysisRunningBtn
                : hasAnyIdea
                  ? t.studio.analysisReBtn
                  : t.studio.analysisBtn}
            </span>
          </button>
        </div>
      </div>

      {isOffline && !isAnalyzingProduct && (
        <p className="px-4 sm:px-5 pb-3 text-xs font-medium text-amber-700 dark:text-amber-400">
          {t.kalodata.offlineNotice}
        </p>
      )}

      {/* Saved Ideas Switcher Bar (appears once user saves 1 or more favorite ideas) */}
      {!isAnalyzingProduct && savedIdeas.length > 0 && (
        <div
          data-testid="saved-ideas-bar"
          className="px-4 py-2.5 sm:px-5 border-t border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/40 space-y-2"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {vi.savedIdeasHeading(savedIdeas.length)}
            </span>
            {isViewingSavedOnly && currentIdea && (
              <button
                type="button"
                onClick={() => setSelectedIdeaId(null)}
                className="text-xs font-semibold text-teal-700 dark:text-teal-300 hover:underline cursor-pointer"
              >
                {vi.latestDraftTab}
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar touch-pan-x pb-0.5">
            {currentIdea && !savedIdeas.some((s) => s.id === currentIdea.id) && (
              <button
                type="button"
                onClick={() => setSelectedIdeaId(null)}
                className={`h-8 px-3 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  !selectedIdeaId
                    ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950'
                    : 'bg-white dark:bg-[#131B24] border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                }`}
              >
                <Sparkles className="w-3 h-3 shrink-0" />
                <span>{vi.latestDraftTab}</span>
              </button>
            )}

            {savedIdeas.map((saved, idx) => {
              const isSelected = activeIdea?.id === saved.id;
              const label =
                saved.title.my?.trim() || saved.title.en?.trim() || vi.ideaTabLabel(idx + 1);
              return (
                <div
                  key={saved.id}
                  className={`h-8 pl-2.5 pr-1 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors ${
                    isSelected
                      ? 'bg-teal-600 text-white dark:bg-teal-500 dark:text-slate-950'
                      : 'bg-white dark:bg-[#131B24] border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedIdeaId(saved.id)}
                    className="max-w-[180px] truncate cursor-pointer text-left"
                    title={label}
                  >
                    <span className="font-mono-num opacity-75 mr-1">0{idx + 1}</span>
                    {label}
                  </button>
                  {onDeleteSavedIdea && (
                    <button
                      type="button"
                      aria-label={vi.deleteSavedIdeaAria}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (selectedIdeaId === saved.id) {
                          setSelectedIdeaId(null);
                        }
                        onDeleteSavedIdea(saved.id);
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
      {isAnalyzingProduct && (
        <div className="p-4 sm:p-5 border-t border-slate-100 dark:border-slate-800 space-y-4">
          <div className="space-y-2 animate-pulse">
            <div className="h-5 w-3/4 rounded bg-slate-100 dark:bg-slate-800/80" />
            <div className="h-3.5 w-1/2 rounded bg-slate-100 dark:bg-slate-800/60" />
          </div>
          {[1, 2, 3, 4].map((slot) => (
            <div
              key={slot}
              className="p-4 rounded-lg border border-slate-100 dark:border-slate-800 space-y-2 animate-pulse"
            >
              <div className="h-3.5 w-1/3 rounded bg-slate-100 dark:bg-slate-800/80" />
              <div className="h-14 w-full rounded bg-slate-100 dark:bg-slate-800/60" />
            </div>
          ))}
        </div>
      )}

      {/* Error State */}
      {!isAnalyzingProduct && analysisError && (
        <div className="p-4 sm:p-5 border-t border-red-200/80 dark:border-red-900/50 bg-red-50/50 dark:bg-red-950/20 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs sm:text-sm text-red-700 dark:text-red-300">{analysisError}</p>
          <button
            type="button"
            onClick={triggerGenerateWithHint}
            className="h-9 px-3.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-medium whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
          >
            {t.discover.retry}
          </button>
        </div>
      )}

      {/* Empty State */}
      {!isAnalyzingProduct && !activeIdea && !analysisError && (
        <div className="min-h-[50vh] sm:min-h-[55vh] flex items-center justify-center px-4 py-12 sm:px-6 border-t border-slate-100 dark:border-slate-800 text-center">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            {vi.emptyTitle}
          </p>
        </div>
      )}

      {/* Single Deep 13-Lesson Video Idea Blueprint */}
      {!isAnalyzingProduct && activeIdea && (
        <article
          data-testid="deep-video-idea-blueprint"
          className="border-t border-slate-100 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800/90"
        >
          {/* Idea Title & Inline Metadata Strip */}
          <div className="p-4 sm:p-5 space-y-1.5">
            {titlePair && (
              <>
                <h3
                  lang={titlePair.primaryLang}
                  className="text-base sm:text-lg font-semibold text-slate-900 dark:text-slate-100 leading-snug select-text"
                >
                  {titlePair.primary}
                </h3>
                {titlePair.secondary && (
                  <p
                    lang={titlePair.secondaryLang}
                    className="text-xs text-slate-500 dark:text-slate-400 leading-snug select-text"
                  >
                    {titlePair.secondary}
                  </p>
                )}
              </>
            )}
            {metaParts.length > 0 && (
              <p lang="my" className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed select-text">
                {metaParts.join(' · ')}
              </p>
            )}
          </div>

          {/* 01. Concept & Strategy */}
          <div className="p-4 sm:p-5 space-y-1.5">
            <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-2">
              <span className="font-mono-num text-teal-600 dark:text-teal-400 font-bold">01</span>
              <span>{vi.secConceptTitle}</span>
            </h4>
            <BilingualTextBlock value={activeIdea.blueprint.conceptAndStrategy} />
          </div>

          {/* 02. Myanmar Buyer Psychology */}
          <div className="p-4 sm:p-5 space-y-1.5">
            <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-2">
              <span className="font-mono-num text-teal-600 dark:text-teal-400 font-bold">02</span>
              <span>{vi.secPsychologyTitle}</span>
            </h4>
            <BilingualTextBlock value={activeIdea.blueprint.audiencePsychology} />
          </div>

          {/* 03. 3-Layer Hook (0-3s) & Extra Hooks */}
          <div className="p-4 sm:p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-2">
                <span className="font-mono-num text-teal-600 dark:text-teal-400 font-bold">03</span>
                <span>{vi.secHookTitle}</span>
              </h4>
              {hookTypeBadge && (
                <span className="text-[11px] font-medium text-teal-700 dark:text-teal-300 select-text">
                  {hookTypeBadge}
                </span>
              )}
            </div>

            <div className="rounded-lg bg-slate-50/90 dark:bg-slate-900/50 border border-slate-200/75 dark:border-slate-800/80 p-3.5 space-y-2.5 text-xs sm:text-sm">
              <div>
                <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  {vi.verbalHookLabel}
                </p>
                <BilingualTextBlock
                  value={activeIdea.blueprint.hookStrategy.verbalHook}
                  quotePrimary
                  primaryClassName="mt-0.5 font-medium text-slate-900 dark:text-slate-100 leading-relaxed select-text"
                  secondaryClassName="mt-1 text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 leading-relaxed select-text"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 border-t border-slate-200/70 dark:border-slate-800">
                <div>
                  <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    {vi.visualShortLabel}
                  </p>
                  <BilingualTextBlock
                    value={activeIdea.blueprint.hookStrategy.visualHook}
                    primaryClassName="mt-0.5 text-xs text-slate-700 dark:text-slate-300 leading-relaxed select-text"
                    secondaryClassName="mt-1 text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed select-text"
                  />
                </div>
                <div>
                  <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    {vi.onScreenShortLabel}
                  </p>
                  <BilingualTextBlock
                    value={activeIdea.blueprint.hookStrategy.textHook}
                    primaryClassName="mt-0.5 text-xs font-medium text-slate-900 dark:text-slate-100 leading-relaxed select-text"
                    secondaryClassName="mt-1 text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed select-text"
                  />
                </div>
              </div>
            </div>

            {extraHookRows.length > 0 && (
              <div className="space-y-1.5">
                <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  {vi.extraHooksLabel}
                </p>
                <ol className="space-y-1.5 text-xs text-slate-700 dark:text-slate-200">
                  {extraHookRows.map((row, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 rounded-md bg-slate-50/70 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800/80 px-3 py-2"
                    >
                      <span className="font-mono-num text-[11px] font-semibold text-teal-600 dark:text-teal-400 shrink-0 mt-0.5">
                        #{i + 1}
                      </span>
                      <div className="min-w-0 space-y-0.5">
                        <p lang={row.primaryLang} className="leading-relaxed select-text">
                          {row.primary}
                        </p>
                        {row.secondary && (
                          <p
                            lang="en"
                            className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed select-text"
                          >
                            {row.secondary}
                          </p>
                        )}
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>

          {/* 04. 4-Part Ad Structure & Visual Proof */}
          <div className="p-4 sm:p-5 space-y-3">
            <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-2">
              <span className="font-mono-num text-teal-600 dark:text-teal-400 font-bold">04</span>
              <span>{vi.secFlowTitle}</span>
            </h4>

            <div className="space-y-3 text-xs sm:text-sm">
              <div className="space-y-0.5">
                <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  {vi.bridgeSectionLabel}
                </p>
                <BilingualTextBlock value={activeIdea.blueprint.videoFlow.bridgeHold} />
              </div>

              <div className="space-y-0.5">
                <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  {vi.coreFlowLabel}
                </p>
                <BilingualTextBlock value={activeIdea.blueprint.videoFlow.bodyAndVisualProof} />
              </div>

              <div className="space-y-0.5">
                <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  {vi.objectionLabel}
                </p>
                <BilingualTextBlock value={activeIdea.blueprint.videoFlow.objectionHandling} />
              </div>

              <div className="space-y-0.5">
                <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  {vi.ctaShortLabel}
                </p>
                <BilingualTextBlock
                  value={activeIdea.blueprint.videoFlow.closingCta}
                  primaryClassName="font-medium text-teal-700 dark:text-teal-300 leading-relaxed whitespace-pre-wrap select-text"
                  secondaryClassName="mt-1 text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 leading-relaxed whitespace-pre-wrap select-text"
                />
              </div>

              <div className="space-y-0.5 pt-1.5 border-t border-slate-100 dark:border-slate-800/80">
                <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  {vi.muteTestLabel}
                </p>
                <BilingualTextBlock
                  value={activeIdea.blueprint.videoFlow.muteTestNote}
                  primaryClassName="text-xs text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-wrap select-text"
                  secondaryClassName="mt-1 text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed whitespace-pre-wrap select-text"
                />
              </div>
            </div>
          </div>

          {/* 05. Full Natural Spoken Burmese Script */}
          <div className="p-4 sm:p-5 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-2">
                <span className="font-mono-num text-teal-600 dark:text-teal-400 font-bold">05</span>
                <span>{vi.secScriptTitle}</span>
              </h4>
              <button
                type="button"
                onClick={() =>
                  onCopyText(
                    `script_${activeIdea.id}`,
                    spokenScriptPair?.primary ?? ''
                  )
                }
                className="h-7 px-2.5 rounded-md border border-slate-200 dark:border-slate-700 text-[11px] font-medium text-slate-600 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-600 inline-flex items-center gap-1 cursor-pointer"
              >
                {copiedKey === `script_${activeIdea.id}` ? (
                  <Check className="w-3 h-3 text-teal-600 dark:text-teal-400" />
                ) : (
                  <Copy className="w-3 h-3" />
                )}
                <span>
                  {copiedKey === `script_${activeIdea.id}` ? t.studio.copied : vi.copyScriptBtn}
                </span>
              </button>
            </div>

            {spokenScriptPair && (
              <>
                <div
                  data-testid="deep-idea-spoken-script"
                  className="rounded-lg bg-teal-50/40 dark:bg-teal-950/20 border border-teal-200/70 dark:border-teal-900/50 p-3.5 sm:p-4"
                >
                  <p
                    lang={spokenScriptPair.primaryLang}
                    className="text-xs sm:text-sm text-slate-900 dark:text-slate-100 leading-relaxed whitespace-pre-wrap select-text"
                  >
                    {spokenScriptPair.primary}
                  </p>
                </div>

                {spokenScriptPair.secondary && (
                  <div className="rounded-lg bg-slate-50/80 dark:bg-slate-900/45 border border-slate-200/70 dark:border-slate-800 px-3.5 py-2.5">
                    <p
                      lang={spokenScriptPair.secondaryLang}
                      className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-wrap select-text"
                    >
                      {spokenScriptPair.secondary}
                    </p>
                  </div>
                )}
              </>
            )}
          </div>

          {/* 06. Shooting, Watch-outs & Iteration */}
          <div className="p-4 sm:p-5 space-y-1.5">
            <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-2">
              <span className="font-mono-num text-teal-600 dark:text-teal-400 font-bold">06</span>
              <span>{vi.secProductionTitle}</span>
            </h4>
            <BilingualTextBlock
              value={activeIdea.blueprint.productionAndTesting}
              primaryClassName="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-wrap select-text"
              secondaryClassName="mt-1.5 text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 leading-relaxed whitespace-pre-wrap select-text"
            />
          </div>

          {/* 07. AI Image & Video Prompt Generator (Part 2 · Lesson 11 Master Production Sheet) */}
          <VisualProductionSheetPanel
            key={activeIdea.id}
            idea={activeIdea}
            productTitle={productTitle}
            isGeneratingVisualPrompts={isGeneratingVisualPrompts}
            visualPromptsError={visualPromptsError}
            isOffline={isOffline}
            copiedKey={copiedKey}
            t={t}
            onGenerateVisualPrompts={onGenerateVisualPrompts}
            onCopyText={onCopyText}
          />
        </article>
      )}
    </section>
  );
}
