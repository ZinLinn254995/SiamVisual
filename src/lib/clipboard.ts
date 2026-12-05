/**
 * Reliable cross-browser clipboard copy helper supporting desktop browsers,
 * mobile browsers (Android Chrome / iOS Safari / in-app WebViews), and
 * restricted cross-origin iframe environments.
 *
 * Strategy order (preserving live synchronous user gesture across every layer):
 * 1. Synchronous Range + <span> selection + capture-phase `copy` event
 *    (avoids mobile keyboard flash, scroll jumps, and readonly/opacity traps).
 * 2. Synchronous offscreen <textarea> selection + capture-phase `copy` event
 *    (handles older WebViews and environments where Range selection fails).
 * 3. Async `navigator.clipboard.writeText` (invoked synchronously before await).
 * 4. Async `navigator.clipboard.write([ClipboardItem])` fallback.
 */

function attachCopyEventPayload(text: string): {
  cleanup: () => void;
  wasIntercepted: () => boolean;
} {
  let intercepted = false;
  const handleCopy = (event: ClipboardEvent) => {
    if (!event.clipboardData) return;
    event.preventDefault();
    event.clipboardData.setData('text/plain', text);
    intercepted = true;
  };
  document.addEventListener('copy', handleCopy, true);
  return {
    cleanup: () => document.removeEventListener('copy', handleCopy, true),
    wasIntercepted: () => intercepted,
  };
}

function saveAndClearSelection(): {
  restore: () => void;
} {
  if (typeof window === 'undefined' || !window.getSelection) {
    return { restore: () => {} };
  }
  const selection = window.getSelection();
  if (!selection) {
    return { restore: () => {} };
  }
  const savedRanges: Range[] = [];
  for (let i = 0; i < selection.rangeCount; i += 1) {
    try {
      savedRanges.push(selection.getRangeAt(i).cloneRange());
    } catch {
      // Ignore range clone errors
    }
  }
  try {
    selection.removeAllRanges();
  } catch {
    // Ignore selection clear errors
  }

  return {
    restore: () => {
      try {
        selection.removeAllRanges();
        for (const range of savedRanges) {
          selection.addRange(range);
        }
      } catch {
        // Ignore stale range restore errors
      }
    },
  };
}

function execCommandRangeCopy(text: string): boolean {
  if (
    typeof document === 'undefined' ||
    !document.body ||
    typeof window === 'undefined' ||
    typeof window.getSelection !== 'function' ||
    typeof document.createRange !== 'function' ||
    typeof document.execCommand !== 'function'
  ) {
    return false;
  }

  const selection = window.getSelection();
  if (!selection) return false;

  const savedSelection = saveAndClearSelection();
  const span = document.createElement('span');
  span.textContent = text;
  span.style.all = 'unset';
  span.style.position = 'fixed';
  span.style.top = '0';
  span.style.left = '0';
  span.style.clip = 'rect(0, 0, 0, 0)';
  span.style.whiteSpace = 'pre';
  span.style.userSelect = 'text';
  span.style.setProperty('-webkit-user-select', 'text');

  document.body.appendChild(span);
  const copyHook = attachCopyEventPayload(text);

  let copied = false;
  try {
    const range = document.createRange();
    range.selectNodeContents(span);
    selection.removeAllRanges();
    selection.addRange(range);
    copied = Boolean(document.execCommand('copy'));
  } catch {
    copied = false;
  } finally {
    copyHook.cleanup();
    if (span.parentNode) {
      span.parentNode.removeChild(span);
    }
    savedSelection.restore();
  }

  return copied;
}

function execCommandTextareaCopy(text: string): boolean {
  if (
    typeof document === 'undefined' ||
    !document.body ||
    typeof document.execCommand !== 'function'
  ) {
    return false;
  }

  const activeEl =
    typeof HTMLElement !== 'undefined' && document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;
  const savedSelection = saveAndClearSelection();

  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('tabindex', '-1');
  textarea.style.position = 'fixed';
  textarea.style.top = '0';
  textarea.style.left = '-9999px';
  textarea.style.width = '2em';
  textarea.style.height = '2em';
  textarea.style.padding = '0';
  textarea.style.border = '0';
  textarea.style.outline = 'none';
  textarea.style.boxShadow = 'none';
  textarea.style.background = 'transparent';
  textarea.style.fontSize = '16px';
  textarea.style.whiteSpace = 'pre';

  document.body.appendChild(textarea);
  const copyHook = attachCopyEventPayload(text);

  let copied = false;
  try {
    textarea.focus({ preventScroll: true });
    textarea.select();
    textarea.setSelectionRange(0, text.length);
    copied = Boolean(document.execCommand('copy'));
  } catch {
    copied = false;
  } finally {
    copyHook.cleanup();
    if (textarea.parentNode) {
      textarea.parentNode.removeChild(textarea);
    }
    savedSelection.restore();
    if (activeEl) {
      try {
        activeEl.focus({ preventScroll: true });
      } catch {
        // Ignore focus restore errors
      }
    }
  }

  return copied;
}

export function copyTextSynchronously(text: string): boolean {
  if (!text) return false;
  if (execCommandRangeCopy(text)) return true;
  if (execCommandTextareaCopy(text)) return true;
  return false;
}

export async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof text !== 'string' || text.length === 0) return false;

  // 1 & 2. Run synchronous execCommand strategies first while click gesture is live.
  // Because these are synchronous, if they return false we are still in the exact
  // same user-gesture tick and can immediately invoke the Async Clipboard API.
  if (copyTextSynchronously(text)) {
    return true;
  }

  // 3. Modern Clipboard API writeText (initiated synchronously inside click tick).
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to ClipboardItem fallback
    }
  }

  // 4. ClipboardItem fallback (supports Safari edge cases).
  if (
    typeof navigator !== 'undefined' &&
    typeof navigator.clipboard?.write === 'function' &&
    typeof ClipboardItem !== 'undefined' &&
    typeof Blob !== 'undefined'
  ) {
    try {
      const item = new ClipboardItem({
        'text/plain': new Blob([text], { type: 'text/plain' }),
      });
      await navigator.clipboard.write([item]);
      return true;
    } catch {
      return false;
    }
  }

  return false;
}
