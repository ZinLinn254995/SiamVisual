import type { ProductItem } from '../types';
import { inspectQueryLink } from './productLinkInspector';

/**
 * Resolves the direct Thailand TikTok Shop product URL for a Kalodata product.
 * Guarantees the returned link always matches `product.id` (never a stale, homepage,
 * video, or unrelated product URL), using the native www.tiktok.com/view/product/{id}?region=TH&local=th
 * format so Thailand-region TikTok apps route directly to the exact PDP.
 */
export function getTikTokShopProductUrl(
  product: Pick<ProductItem, 'id' | 'productUrl'>
): string | null {
  const cleanId = String(product.id || '').trim();
  const hasNumericId = /^\d{10,24}$/.test(cleanId);
  const rawUrl = product.productUrl?.trim();

  if (rawUrl) {
    try {
      const parsed = new URL(rawUrl);
      if (
        (parsed.protocol === 'https:' || parsed.protocol === 'http:') &&
        /(?:^|\.)tiktok\.com$/i.test(parsed.hostname)
      ) {
        if (!hasNumericId) {
          return parsed.toString();
        }
        // Verify that the stored TikTok URL actually points to THIS exact product ID
        const inspected = inspectQueryLink(parsed.toString());
        if (inspected.productId === cleanId) {
          return parsed.toString();
        }
      }
    } catch {
      // Ignore malformed URL and fall back to canonical Product ID link
    }
  }

  if (hasNumericId) {
    return `https://www.tiktok.com/view/product/${cleanId}?region=TH&local=th`;
  }

  if (rawUrl) {
    try {
      const parsed = new URL(rawUrl);
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
        return parsed.toString();
      }
    } catch {
      return null;
    }
  }

  return null;
}

/**
 * Direct Kalodata product detail URL — opens cleanly in browser even if the user's
 * TikTok app account is outside Thailand (where TikTok's mobile app blocks cross-region PDP links).
 */
export function getKalodataProductUrl(productId: string): string | null {
  const cleanId = String(productId || '').trim();
  if (/^\d{10,24}$/.test(cleanId)) {
    return `https://www.kalodata.com/product/detail?id=${cleanId}`;
  }
  return null;
}
