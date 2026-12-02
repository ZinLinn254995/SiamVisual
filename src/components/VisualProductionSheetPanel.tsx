import { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  Film,
  Image as ImageIcon,
  Loader2,
  RefreshCw,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import type { Translations } from '../i18n';
import { getVisualProductionSheetVersions } from '../lib/storage';
import type {
  AiVisualProductionSheet,
  DeepVideoIdeaBlueprint,
  VisualReferenceImageMode,
} from '../types';

export function buildMasterProductionSheetCopyText(
  sheet: AiVisualProductionSheet,
  productTitle: string
): string {
  const lines: string[] = [
    `=== AI VISUAL MASTER PRODUCTION SHEET: ${productTitle} ===`,
    `Product: ${sheet.projectOverview.productSummary}`,
    `Format & Duration: ${sheet.projectOverview.targetDurationAndFormat}`,
    `Visual Vibe: ${sheet.projectOverview.visualVibe}`,
    `Reference Image Mode: ${sheet.projectOverview.referenceImageModeLabel}`,
    '',
    '--- SECTION A: GLOBAL VISUAL ANCHOR SHEET (LOCKED) ---',
    `Product Anchor: ${sheet.anchorSheet.productAnchor}`,
    `Subject & Hand Anchor: ${sheet.anchorSheet.subjectAndHandAnchor}`,
    `Wardrobe Anchor: ${sheet.anchorSheet.wardrobeAnchor}`,
    `Environment & Surface Anchor: ${sheet.anchorSheet.environmentAndSurfaceAnchor}`,
    `Global Lighting & 60-30-10 Color Lock: ${sheet.anchorSheet.globalLightingAndColorLock}`,
    ...(sheet.anchorSheet.visualAssumptionsNote
      ? [`Visual Assumptions: ${sheet.anchorSheet.visualAssumptionsNote}`]
      : []),
    '',
    '--- SECTION B: SHOT-BY-SHOT PRODUCTION BLOCKS ---',
  ];

  for (const shot of sheet.shots) {
    const shotNum = String(shot.shotNumber).padStart(2, '0');
    const combinedKeyframe = shot.referenceProductLock?.trim()
      ? `${shot.keyframeImagePrompt.trim()} ${shot.referenceProductLock.trim()}`
      : shot.keyframeImagePrompt.trim();

    lines.push(
      '',
      `[Shot ${shotNum} · ${shot.timeRange} · ${shot.beatName}]`,
      `Synced Script Beat: ${shot.syncedScriptBeat}`,
      `Camera & Sensory Direction: ${shot.cameraAndSensoryDirection}`,
      `9:16 Keyframe Image Prompt:`,
      combinedKeyframe,
      `Image-to-Video Motion Prompt:`,
      shot.i2vMotionPrompt.trim(),
      `Transition & SFX Cue: ${shot.transitionAndSfxCue}`,
      ...(shot.stabilityGuardrail?.trim()
        ? [`Stability Guardrail: ${shot.stabilityGuardrail.trim()}`]
        : [])
    );
  }

  lines.push('', '--- SECTION C: INTERNAL SELF-QA ---', sheet.qaStatus);
  return lines.join('\n').trim();
}

function buildAnchorSheetCopyText(sheet: AiVisualProductionSheet): string {
  return [
    `Product Anchor: ${sheet.anchorSheet.productAnchor}`,
    `Subject & Hand Anchor: ${sheet.anchorSheet.subjectAndHandAnchor}`,
    `Wardrobe Anchor: ${sheet.anchorSheet.wardrobeAnchor}`,
    `Environment & Surface Anchor: ${sheet.anchorSheet.environmentAndSurfaceAnchor}`,
    `Global Lighting & 60-30-10 Color Lock: ${sheet.anchorSheet.globalLightingAndColorLock}`,
  ].join('\n');
}

function formatShortSavedTime(iso?: string): string {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  return `${hh}:${mm}`;
}

interface VisualProductionSheetPanelProps {
  idea: DeepVideoIdeaBlueprint;
  productTitle: string;
  isGeneratingVisualPrompts: boolean;
  visualPromptsError: string | null;
  isOffline: boolean;
  copiedKey: string | null;
  t: Translations;
  onGenerateVisualPrompts?: (
    idea: DeepVideoIdeaBlueprint,
    options?: { referenceImageMode?: VisualReferenceImageMode; userHint?: string }
  ) => Promise<void>;
  onDeleteVisualProductionSheetVersion?: (ideaId: string, sheetId: string) => void;
  onCopyText: (key: string, text: string) => void;
}

export function VisualProductionSheetPanel({
  idea,
  productTitle,
  isGeneratingVisualPrompts,
  visualPromptsError,
  isOffline,
  copiedKey,
  t,
  onGenerateVisualPrompts,
  onDeleteVisualProductionSheetVersion,
  onCopyText,
}: VisualProductionSheetPanelProps) {
  const sheetVersions = getVisualProductionSheetVersions(idea);
  const latestSheetId = sheetVersions[0]?.id ?? null;
  const [selectedSheetId, setSelectedSheetId] = useState<string | null>(null);

  useEffect(() => {
    setSelectedSheetId(null);
  }, [idea.id, latestSheetId]);

  const sheet =
    (selectedSheetId ? sheetVersions.find((item) => item.id === selectedSheetId) : null) ??
    sheetVersions[0] ??
    null;

  const [referenceImageMode, setReferenceImageMode] = useState<VisualReferenceImageMode>(
    () => sheet?.referenceImageMode ?? 'product_reference_attached'
  );
  const [visualHint, setVisualHint] = useState('');
  const vp = t.studio.videoIdeas.visualPrompts;

  const triggerGenerate = () => {
    if (!onGenerateVisualPrompts || isGeneratingVisualPrompts || isOffline) return;
    void onGenerateVisualPrompts(idea, {
      referenceImageMode,
      userHint: visualHint.trim() || undefined,
    });
  };

  return (
    <div
      data-testid="visual-production-sheet-panel"
      className="p-4 sm:p-5 bg-slate-50/45 dark:bg-slate-900/30 space-y-4"
    >
      {/* Header & Primary Action Row */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-start justify-between gap-2.5">
          <div className="min-w-0">
            <h4 className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Film className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
              <span>{vp.sectionTitle}</span>
            </h4>
          </div>

          {sheet && !isGeneratingVisualPrompts && (
            <button
              type="button"
              data-testid="copy-full-production-sheet-btn"
              onClick={() =>
                onCopyText(
                  `visual_sheet_all_${sheet.id}`,
                  buildMasterProductionSheetCopyText(sheet, productTitle)
                )
              }
              className="h-8 px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131B24] text-slate-700 dark:text-slate-200 hover:border-slate-300 dark:hover:border-slate-600 text-xs font-medium inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
            >
              {copiedKey === `visual_sheet_all_${sheet.id}` ? (
                <Check className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400 shrink-0" />
              ) : (
                <Copy className="w-3.5 h-3.5 shrink-0" />
              )}
              <span>
                {copiedKey === `visual_sheet_all_${sheet.id}`
                  ? t.studio.copied
                  : vp.copyFullSheetBtn}
              </span>
            </button>
          )}
        </div>

        {/* Reference Mode Toggle + Optional Visual Hint + Generate Button */}
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              {vp.referenceModeLabel}
            </span>
            <div
              role="radiogroup"
              aria-label={vp.referenceModeLabel}
              className="inline-flex rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131B24] p-0.5"
            >
              <button
                type="button"
                role="radio"
                aria-checked={referenceImageMode === 'product_reference_attached'}
                data-testid="ref-mode-attached"
                disabled={isGeneratingVisualPrompts}
                onClick={() => setReferenceImageMode('product_reference_attached')}
                className={`h-7 px-2.5 rounded-md text-[11px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer disabled:opacity-60 ${
                  referenceImageMode === 'product_reference_attached'
                    ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {vp.modeReferenceAttached}
              </button>
              <button
                type="button"
                role="radio"
                aria-checked={referenceImageMode === 'pure_concept'}
                data-testid="ref-mode-concept"
                disabled={isGeneratingVisualPrompts}
                onClick={() => setReferenceImageMode('pure_concept')}
                className={`h-7 px-2.5 rounded-md text-[11px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer disabled:opacity-60 ${
                  referenceImageMode === 'pure_concept'
                    ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {vp.modePureConcept}
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-2">
            <div className="relative flex-1 min-w-0">
              <input
                type="text"
                data-testid="visual-prompts-hint-input"
                value={visualHint}
                disabled={isGeneratingVisualPrompts || isOffline}
                onChange={(e) => setVisualHint(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !isGeneratingVisualPrompts && !isOffline) {
                    e.preventDefault();
                    triggerGenerate();
                  }
                }}
                placeholder={vp.hintPlaceholder}
                aria-label={vp.hintAriaLabel}
                maxLength={600}
                className={`block w-full h-[38px] rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131B24] pl-3 ${
                  visualHint ? 'pr-8' : 'pr-3'
                } text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-teal-500 dark:focus:border-teal-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 transition-colors disabled:opacity-60`}
              />
              {visualHint && !isGeneratingVisualPrompts && (
                <button
                  type="button"
                  aria-label={t.studio.videoIdeas.clearHintAria}
                  onClick={() => setVisualHint('')}
                  className="absolute right-1.5 top-[5px] h-7 w-7 rounded-md inline-flex items-center justify-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <button
              type="button"
              data-testid="generate-visual-prompts-btn"
              disabled={!onGenerateVisualPrompts || isGeneratingVisualPrompts || isOffline}
              onClick={triggerGenerate}
              className="h-[38px] px-3.5 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60 transition-colors bg-teal-600 hover:bg-teal-700 dark:bg-teal-500 dark:hover:bg-teal-400 text-white dark:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
            >
              {isGeneratingVisualPrompts ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
              ) : sheet ? (
                <RefreshCw className="w-3.5 h-3.5 shrink-0" />
              ) : (
                <Sparkles className="w-3.5 h-3.5 shrink-0" />
              )}
              <span>
                {isGeneratingVisualPrompts
                  ? vp.generatingBtn
                  : sheet
                    ? vp.regenerateBtn
                    : vp.generateBtn}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Loading Skeleton */}
      {isGeneratingVisualPrompts && (
        <div className="space-y-3 pt-1">
          <div className="rounded-lg border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-[#131B24] p-3.5 space-y-2 animate-pulse">
            <div className="h-3.5 w-1/3 rounded bg-slate-100 dark:bg-slate-800/80" />
            <div className="h-12 w-full rounded bg-slate-100 dark:bg-slate-800/60" />
          </div>
          {[1, 2, 3].map((slot) => (
            <div
              key={slot}
              className="rounded-lg border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-[#131B24] p-3.5 space-y-2 animate-pulse"
            >
              <div className="h-3.5 w-2/5 rounded bg-slate-100 dark:bg-slate-800/80" />
              <div className="h-16 w-full rounded bg-slate-100 dark:bg-slate-800/60" />
              <div className="h-12 w-full rounded bg-slate-100 dark:bg-slate-800/60" />
            </div>
          ))}
        </div>
      )}

      {/* Error State */}
      {!isGeneratingVisualPrompts && visualPromptsError && (
        <div className="rounded-lg border border-red-200/80 dark:border-red-900/50 bg-red-50/70 dark:bg-red-950/25 px-3.5 py-3 flex flex-wrap items-center justify-between gap-2.5">
          <p className="text-xs text-red-700 dark:text-red-300">{visualPromptsError}</p>
          <button
            type="button"
            onClick={triggerGenerate}
            className="h-8 px-3 rounded-md bg-red-600 hover:bg-red-700 text-white text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.discover.retry}
          </button>
        </div>
      )}

      {/* Auto-Saved Production Sheet Versions Switcher */}
      {!isGeneratingVisualPrompts && sheetVersions.length > 0 && (
        <div
          data-testid="visual-sheet-versions-bar"
          className="rounded-lg border border-slate-200/85 dark:border-slate-800 bg-white dark:bg-[#131B24] px-3 py-2.5 space-y-2"
        >
          <div className="flex items-center justify-between gap-2 text-[11px]">
            <span className="font-semibold text-slate-600 dark:text-slate-300 tabular-nums">
              Auto-saved Versions ({sheetVersions.length})
            </span>
            <span className="text-slate-400 dark:text-slate-500">
              အသစ်ထုတ်တိုင်း အဟောင်းများကိုပါ အလိုအလျောက်သိမ်းပေးထားသည်
            </span>
          </div>
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar touch-pan-x pb-0.5">
            {sheetVersions.map((ver, idx) => {
              const isSelected = sheet?.id === ver.id;
              const num = String(idx + 1).padStart(2, '0');
              const modeShort =
                ver.referenceImageMode === 'pure_concept' ? 'Concept' : 'Ref';
              const timeStr = formatShortSavedTime(ver.generatedAt);
              return (
                <div
                  key={ver.id}
                  className={`h-7 pl-2.5 pr-1 rounded-md text-[11px] font-medium inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors ${
                    isSelected
                      ? 'bg-teal-600 text-white dark:bg-teal-500 dark:text-slate-950'
                      : 'bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedSheetId(ver.id)}
                    className="inline-flex items-center gap-1 cursor-pointer"
                  >
                    <span className="font-mono tabular-nums opacity-80">#{num}</span>
                    <span>{idx === 0 ? 'Latest' : modeShort}</span>
                    {timeStr && (
                      <span className="font-mono tabular-nums opacity-75">· {timeStr}</span>
                    )}
                  </button>
                  {onDeleteVisualProductionSheetVersion && (
                    <button
                      type="button"
                      aria-label={`Delete visual sheet version ${num}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (selectedSheetId === ver.id) setSelectedSheetId(null);
                        onDeleteVisualProductionSheetVersion(idea.id, ver.id);
                      }}
                      className={`w-5 h-5 rounded inline-flex items-center justify-center cursor-pointer transition-colors ${
                        isSelected
                          ? 'hover:bg-white/20 text-white dark:text-slate-950'
                          : 'hover:bg-slate-200/80 dark:hover:bg-slate-800 text-slate-400 hover:text-red-500'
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

      {/* Rendered Master Production Sheet */}
      {!isGeneratingVisualPrompts && sheet && (
        <div data-testid="master-production-sheet" className="space-y-4">
          {/* Project Overview Inline Metadata Strip */}
          <div className="rounded-lg border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#131B24] px-3.5 py-3 space-y-1">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-teal-700 dark:text-teal-400">
              {vp.overviewLabel}
            </p>
            <p className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-slate-100 select-text">
              {sheet.projectOverview.productSummary}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed select-text">
              {[
                sheet.projectOverview.targetDurationAndFormat,
                sheet.projectOverview.visualVibe,
                sheet.projectOverview.referenceImageModeLabel,
              ]
                .filter((item) => Boolean(item && item.trim()))
                .join(' · ')}
            </p>
          </div>

          {/* Section A: Global Visual Anchor Sheet */}
          <div
            data-testid="visual-anchor-sheet"
            className="rounded-lg border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#131B24] overflow-hidden"
          >
            <div className="px-3.5 py-2.5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
              <h5 className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                {vp.sectionATitle}
              </h5>
              <button
                type="button"
                onClick={() =>
                  onCopyText(`visual_anchors_${sheet.id}`, buildAnchorSheetCopyText(sheet))
                }
                className="h-7 px-2.5 rounded-md border border-slate-200 dark:border-slate-700 text-[11px] font-medium text-slate-600 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-600 inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedKey === `visual_anchors_${sheet.id}` ? (
                  <Check className="w-3 h-3 text-teal-600 dark:text-teal-400" />
                ) : (
                  <Copy className="w-3 h-3" />
                )}
                <span>
                  {copiedKey === `visual_anchors_${sheet.id}`
                    ? t.studio.copied
                    : vp.copyAnchorsBtn}
                </span>
              </button>
            </div>

            <dl className="divide-y divide-slate-100 dark:divide-slate-800/80 text-xs">
              {[
                { label: vp.productAnchorLabel, value: sheet.anchorSheet.productAnchor },
                { label: vp.subjectAnchorLabel, value: sheet.anchorSheet.subjectAndHandAnchor },
                { label: vp.wardrobeAnchorLabel, value: sheet.anchorSheet.wardrobeAnchor },
                {
                  label: vp.environmentAnchorLabel,
                  value: sheet.anchorSheet.environmentAndSurfaceAnchor,
                },
                {
                  label: vp.lightingAnchorLabel,
                  value: sheet.anchorSheet.globalLightingAndColorLock,
                },
                ...(sheet.anchorSheet.visualAssumptionsNote?.trim()
                  ? [
                      {
                        label: vp.assumptionsLabel,
                        value: sheet.anchorSheet.visualAssumptionsNote,
                      },
                    ]
                  : []),
              ].map((row) => (
                <div
                  key={row.label}
                  className="px-3.5 py-2.5 grid grid-cols-1 sm:grid-cols-[165px_1fr] gap-1 sm:gap-3"
                >
                  <dt className="font-semibold text-slate-500 dark:text-slate-400">{row.label}</dt>
                  <dd className="text-slate-800 dark:text-slate-200 leading-relaxed select-text">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Section B: Shot-by-Shot 9:16 Execution Blocks */}
          <div className="space-y-3">
            <h5 className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              {vp.sectionBTitle}
            </h5>

            <div className="space-y-3">
              {sheet.shots.map((shot) => {
                const shotNum = String(shot.shotNumber).padStart(2, '0');
                const keyframeCopyKey = `kf_${sheet.id}_${shot.shotNumber}`;
                const motionCopyKey = `mv_${sheet.id}_${shot.shotNumber}`;
                const fullKeyframePrompt = shot.referenceProductLock?.trim()
                  ? `${shot.keyframeImagePrompt.trim()} ${shot.referenceProductLock.trim()}`
                  : shot.keyframeImagePrompt.trim();

                return (
                  <div
                    key={shot.shotNumber}
                    data-testid={`visual-shot-card-${shot.shotNumber}`}
                    className="rounded-lg border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#131B24] divide-y divide-slate-100 dark:divide-slate-800/80 overflow-hidden"
                  >
                    {/* Shot Header */}
                    <div className="px-3.5 py-2.5 bg-slate-50/70 dark:bg-slate-900/45 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
                        <span className="font-mono-num font-bold text-teal-700 dark:text-teal-400">
                          Shot {shotNum}
                        </span>
                        <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">
                          ·
                        </span>
                        <span className="font-mono-num font-medium text-slate-700 dark:text-slate-300">
                          {shot.timeRange}
                        </span>
                        <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">
                          ·
                        </span>
                        <span className="font-semibold text-slate-900 dark:text-slate-100">
                          {shot.beatName}
                        </span>
                      </div>
                    </div>

                    {/* Synced Beat + Camera Direction */}
                    <div className="px-3.5 py-2.5 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                      <div className="space-y-0.5">
                        <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                          {vp.syncedScriptLabel}
                        </p>
                        <p
                          lang="my"
                          className="text-slate-800 dark:text-slate-200 leading-relaxed select-text"
                        >
                          {shot.syncedScriptBeat}
                        </p>
                      </div>
                      <div className="space-y-0.5">
                        <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                          {vp.cameraSensoryLabel}
                        </p>
                        <p className="text-slate-700 dark:text-slate-300 leading-relaxed select-text">
                          {shot.cameraAndSensoryDirection}
                        </p>
                      </div>
                    </div>

                    {/* 9:16 Keyframe Image Prompt (Copy-Paste Ready) */}
                    <div className="px-3.5 py-3 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-300 inline-flex items-center gap-1.5">
                          <ImageIcon className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400 shrink-0" />
                          <span>{vp.keyframePromptLabel}</span>
                        </span>
                        <button
                          type="button"
                          data-testid={`copy-keyframe-${shot.shotNumber}`}
                          onClick={() => onCopyText(keyframeCopyKey, fullKeyframePrompt)}
                          className="h-7 px-2.5 rounded-md border border-slate-200 dark:border-slate-700 text-[11px] font-medium text-slate-700 dark:text-slate-200 hover:border-teal-400 dark:hover:border-teal-600 inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          {copiedKey === keyframeCopyKey ? (
                            <Check className="w-3 h-3 text-teal-600 dark:text-teal-400" />
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                          <span>
                            {copiedKey === keyframeCopyKey ? t.studio.copied : vp.copyKeyframeBtn}
                          </span>
                        </button>
                      </div>

                      <p className="rounded-md bg-slate-50/90 dark:bg-slate-900/55 border border-slate-200/75 dark:border-slate-800 px-3 py-2.5 text-xs text-slate-800 dark:text-slate-200 leading-relaxed whitespace-pre-wrap select-text">
                        {shot.keyframeImagePrompt}
                      </p>

                      {shot.referenceProductLock?.trim() && (
                        <p className="text-[11px] text-teal-700 dark:text-teal-300 leading-relaxed select-text">
                          <span className="font-semibold">{vp.referenceLockLabel}: </span>
                          {shot.referenceProductLock}
                        </p>
                      )}
                    </div>

                    {/* Image-to-Video Motion Prompt (Copy-Paste Ready) */}
                    <div className="px-3.5 py-3 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-300 inline-flex items-center gap-1.5">
                          <Film className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400 shrink-0" />
                          <span>{vp.motionPromptLabel}</span>
                        </span>
                        <button
                          type="button"
                          data-testid={`copy-motion-${shot.shotNumber}`}
                          onClick={() => onCopyText(motionCopyKey, shot.i2vMotionPrompt.trim())}
                          className="h-7 px-2.5 rounded-md border border-slate-200 dark:border-slate-700 text-[11px] font-medium text-slate-700 dark:text-slate-200 hover:border-teal-400 dark:hover:border-teal-600 inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          {copiedKey === motionCopyKey ? (
                            <Check className="w-3 h-3 text-teal-600 dark:text-teal-400" />
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                          <span>
                            {copiedKey === motionCopyKey ? t.studio.copied : vp.copyMotionBtn}
                          </span>
                        </button>
                      </div>

                      <p className="rounded-md bg-teal-50/45 dark:bg-teal-950/20 border border-teal-200/70 dark:border-teal-900/50 px-3 py-2.5 text-xs text-slate-900 dark:text-slate-100 leading-relaxed whitespace-pre-wrap select-text">
                        {shot.i2vMotionPrompt}
                      </p>

                      {shot.stabilityGuardrail?.trim() && (
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed select-text">
                          <span className="font-semibold text-slate-600 dark:text-slate-300">
                            {vp.stabilityGuardrailLabel}:{' '}
                          </span>
                          {shot.stabilityGuardrail}
                        </p>
                      )}
                    </div>

                    {/* Transition & SFX Cue */}
                    <div className="px-3.5 py-2.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed select-text">
                      <span className="font-semibold text-slate-500 dark:text-slate-400">
                        {vp.transitionSfxLabel}:{' '}
                      </span>
                      {shot.transitionAndSfxCue}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
