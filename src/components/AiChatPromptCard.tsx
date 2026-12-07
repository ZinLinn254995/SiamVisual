import { useMemo, useState } from 'react';
import { Check, ChevronDown, ChevronUp, Copy } from 'lucide-react';
import type { Translations } from '../i18n';
import {
  buildExternalAiChatPrompt,
  getIncludedDataInventory,
} from '../lib/aiChatPromptBuilder';
import { copyTextToClipboard } from '../lib/clipboard';
import type { ProductItem } from '../types';

interface AiChatPromptCardProps {
  product: ProductItem;
  t: Translations;
  onNotifyToast?: (text: string, tone?: 'neutral' | 'error') => void;
}

export function AiChatPromptCard({ product, t, onNotifyToast }: AiChatPromptCardProps) {
  const [showPreview, setShowPreview] = useState(false);
  const [copied, setCopied] = useState(false);

  const inventory = useMemo(() => getIncludedDataInventory(product), [product]);
  const promptText = useMemo(() => buildExternalAiChatPrompt(product), [product]);

  async function handleCopy() {
    const ok = await copyTextToClipboard(promptText);
    if (ok) {
      setCopied(true);
      onNotifyToast?.(t.studio.chatPrompt.copiedBtn, 'neutral');
      window.setTimeout(() => setCopied(false), 1800);
    } else {
      setShowPreview(true);
      onNotifyToast?.('Preview ဖွင့်ပေးထားပါတယ် — စာကို Select လုပ်ပြီး Copy ကူးနိုင်ပါတယ်', 'neutral');
    }
  }

  return (
    <section className="mt-3.5 sm:mt-4 rounded-xl bg-white dark:bg-[#131B24] border border-slate-200/90 dark:border-slate-800 p-3.5 sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="min-w-0">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            {t.studio.chatPrompt.title}
          </h3>
          {t.studio.chatPrompt.subtitle && (
            <p className="mt-0.5 text-[11.5px] text-slate-500 dark:text-slate-400 leading-snug">
              {t.studio.chatPrompt.subtitle}
            </p>
          )}
          <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-slate-500 dark:text-slate-400">
            <span>{t.studio.chatPrompt.packedDataLabel}:</span>
            <span className={inventory.hasSalesMetrics ? 'text-teal-700 dark:text-teal-400 font-medium' : ''}>
              {t.studio.analysisSrcSales}
            </span>
            <span aria-hidden="true">·</span>
            <span className={inventory.hasDetails ? 'text-teal-700 dark:text-teal-400 font-medium' : ''}>
              {t.studio.analysisSrcDetails}
            </span>
            <span aria-hidden="true">·</span>
            <span className={inventory.hasSpecs ? 'text-teal-700 dark:text-teal-400 font-medium' : ''}>
              {t.studio.analysisSrcSpecs}
            </span>
            <span aria-hidden="true">·</span>
            <span className={inventory.hasReviews ? 'text-teal-700 dark:text-teal-400 font-medium' : ''}>
              {t.studio.analysisSrcReviews}
            </span>
          </div>
          <p className="mt-0.5 text-[10.5px] text-slate-400 dark:text-slate-500">
            Video Strategy · 3-Pattern Video &amp; VO · On-Screen Text · AI Prompts · TikTok SEO · VO/TTS · ~{(promptText.length / 1000).toFixed(1)}k chars
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setShowPreview((prev) => !prev)}
            className="h-9 px-3 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-slate-300 dark:hover:border-slate-600 inline-flex items-center gap-1.5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
          >
            <span>
              {showPreview ? t.studio.chatPrompt.hidePreviewBtn : t.studio.chatPrompt.previewBtn}
            </span>
            {showPreview ? (
              <ChevronUp className="w-3.5 h-3.5" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" />
            )}
          </button>

          <button
            type="button"
            onClick={() => void handleCopy()}
            className="h-9 px-3.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? t.studio.chatPrompt.copiedBtn : t.studio.chatPrompt.copyBtn}</span>
          </button>
        </div>
      </div>

      {showPreview && (
        <pre className="mt-3 p-3 rounded-lg bg-slate-50 dark:bg-[#0D131A] border border-slate-200/80 dark:border-slate-800 text-[11px] font-mono text-slate-700 dark:text-slate-300 whitespace-pre-wrap break-words max-h-96 overflow-y-auto select-text">
          {promptText}
        </pre>
      )}
    </section>
  );
}
