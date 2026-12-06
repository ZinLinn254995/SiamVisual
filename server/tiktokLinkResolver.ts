const ALLOWED_TIKTOK_DOMAINS = ['tiktok.com', 'tiktokv.com'] as const;
const MAX_REDIRECT_HOPS = 6;
const DEFAULT_HOP_TIMEOUT_MS = 6000;
const MAX_HTML_BYTES = 262_144; // 256 KB upper bound for HTML fallback inspection
const CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour
const MAX_CACHE_ENTRIES = 500;

const BROWSER_USER_AGENT =
  'Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36';

export interface ResolvedTikTokShortLink {
  productId: string | null;
  resolvedUrl: string | null;
  reason: 'resolved' | 'not_a_product_link' | 'blocked_host' | 'timeout' | 'network_error';
}

interface CacheEntry {
  productId: string;
  resolvedUrl: string | null;
  expiresAt: number;
}

const resolvedLinkCache = new Map<string, CacheEntry>();

export function clearShortLinkResolverCacheForTests(): void {
  resolvedLinkCache.clear();
}

function getCachedResolution(key: string): CacheEntry | null {
  const entry = resolvedLinkCache.get(key);
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    resolvedLinkCache.delete(key);
    return null;
  }
  return entry;
}

function setCachedResolution(key: string, productId: string, resolvedUrl: string | null): void {
  if (resolvedLinkCache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = resolvedLinkCache.keys().next().value;
    if (oldestKey !== undefined) {
      resolvedLinkCache.delete(oldestKey);
    }
  }
  resolvedLinkCache.set(key, {
    productId,
    resolvedUrl,
    expiresAt: Date.now() + CACHE_TTL_MS,
  });
}

function stripZeroWidthChars(input: string): string {
  return input.replace(/[\u200B-\u200D\uFEFF]/g, '');
}

/**
 * Extracts the best HTTP(S) or bare TikTok/Kalodata URL from raw pasted input,
 * handling TikTok Shop mobile app share text that prepends titles, emojis, or extra URLs.
 */
export function extractUrlFromPastedText(rawInput: string): string | null {
  const cleaned = stripZeroWidthChars(rawInput).trim();
  if (!cleaned) return null;

  const explicitMatches = cleaned.match(/https?:\/\/[^\s<>"'`]+/gi);
  if (explicitMatches && explicitMatches.length > 0) {
    const sanitized = explicitMatches.map((m) => m.replace(/[.,!?;:)\]}]+$/, ''));
    const preferred = sanitized.find((u) =>
      /(?:tiktok\.com|tiktokv\.com|kalodata\.com)/i.test(u)
    );
    return preferred ?? sanitized[0];
  }

  const bareHostMatch = cleaned.match(
    /(?:^|[\s(])((?:[a-z0-9-]+\.)?(?:tiktok\.com|tiktokv\.com|kalodata\.com)\/[^\s<>"'`]+)/i
  );
  if (bareHostMatch?.[1]) {
    return `https://${bareHostMatch[1].replace(/[.,!?;:)\]}]+$/, '')}`;
  }

  return null;
}

function isIpLiteral(hostname: string): boolean {
  // IPv4 literal (including shorthand numeric forms)
  if (/^\d{1,3}(?:\.\d{1,3}){3}$/.test(hostname)) return true;
  if (/^\d+$/.test(hostname)) return true;
  // IPv6 literal
  if (hostname.includes(':') || hostname.startsWith('[') || hostname.endsWith(']')) {
    return true;
  }
  return false;
}

/**
 * Strict SSRF hostname allowlist: permits ONLY official TikTok domains and their subdomains.
 */
export function isAllowedTikTokHostname(hostname: string): boolean {
  const normalized = hostname.trim().toLowerCase().replace(/\.+$/, '');
  if (!normalized) return false;
  if (isIpLiteral(normalized)) return false;
  if (
    normalized === 'localhost' ||
    normalized.endsWith('.localhost') ||
    normalized.endsWith('.local') ||
    normalized.endsWith('.internal')
  ) {
    return false;
  }

  return ALLOWED_TIKTOK_DOMAINS.some(
    (domain) => normalized === domain || normalized.endsWith(`.${domain}`)
  );
}

/**
 * Validates that a URL is safe to fetch server-side for TikTok redirect resolution.
 * Enforces HTTP(S) only, no credentials, standard ports only, and strict TikTok hostname allowlist.
 */
export function validateTikTokFetchUrl(rawUrl: string): URL | null {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return null;
    }
    if (parsed.username || parsed.password) {
      return null;
    }
    if (parsed.port && parsed.port !== '443' && parsed.port !== '80') {
      return null;
    }
    if (!isAllowedTikTokHostname(parsed.hostname)) {
      return null;
    }
    // Upgrade http:// to https:// for TikTok domains
    if (parsed.protocol === 'http:') {
      parsed.protocol = 'https:';
    }
    return parsed;
  } catch {
    return null;
  }
}

const NESTED_URL_PARAM_KEYS = [
  'redirect_url',
  'target_url',
  'fallback_url',
  'url',
  'share_url',
  'ec_share_url',
  'deep_link',
  'deeplink',
  'og_url',
  'next',
  'target',
  'u',
] as const;

const EMBEDDED_JSON_PARAM_KEYS = [
  'ec_search_share_params',
  'og_info',
  'share_params',
  'trackParams',
  'enter_from_info',
  'ec_biz_scene_params',
  'requestParams',
  'extra',
] as const;

const PRODUCT_PATH_PATTERNS = [
  /\/view\/product\/(\d{12,24})(?:\/|$)/i,
  /\/view\/pdp\/(\d{12,24})(?:\/|$)/i,
  /\/product\/(\d{12,24})(?:\/|$)/i,
  /\/shop\/(?:[a-z]{2}\/)?product\/(\d{12,24})(?:\/|$)/i,
  /\/shop\/(?:[a-z]{2}\/)?pdp\/(?:[^/]+\/)*(\d{12,24})(?:\/|$)/i,
  /\/shop\/(?:[a-z]{2}\/)?pdp\/[^/]*-(\d{12,24})(?:\/|$)/i,
  /\/pdp\/(?:[^/]+\/)*(\d{12,24})(?:\/|$)/i,
  /\/pdp\/[^/]*-(\d{12,24})(?:\/|$)/i,
];

function safeDecodeURIComponent(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function isNonProductTikTokPath(pathname: string): boolean {
  if (/\/@[^/]+\/(?:video|photo)\/\d+/i.test(pathname)) return true;
  if (/\/shop\/(?:[a-z]{2}\/)?store\/\d+/i.test(pathname)) return true;
  if (/\/(?:v|video)\/\d+(?:\.html)?(?:\/|$)/i.test(pathname)) return true;
  return false;
}

/**
 * Extracts a TikTok Shop / Kalodata numeric Product ID from a structured URL (including
 * app deep-link schemes like snssdk1233:// or tiktok://) without falsely capturing
 * non-product TikTok IDs (such as item_id video IDs, user_id, share_iid, group_id, or shop_id).
 */
export function extractProductIdFromTikTokUrl(rawUrl: string, depth = 0): string | null {
  if (!rawUrl || depth > 2) return null;

  try {
    const cleaned = stripZeroWidthChars(rawUrl).trim();
    const url = new URL(cleaned);
    const protocol = url.protocol.toLowerCase();
    const host = url.hostname.toLowerCase();
    const pathname = url.pathname;

    // 1) Explicit product-specific query parameters (NEVER `item_id` — on TikTok that is frequently a Video ID!)
    for (const key of ['product_id', 'productId', 'goods_id', 'goodsId']) {
      const val = url.searchParams.get(key)?.trim();
      if (val && /^\d{12,24}$/.test(val)) {
        return val;
      }
    }

    // 2) Structured product URL paths (take priority over any generic/tracking params)
    for (const pattern of PRODUCT_PATH_PATTERNS) {
      const match = pathname.match(pattern);
      if (match?.[1]) {
        return match[1];
      }
    }

    // 3) Generic `id` parameter is valid ONLY on Kalodata product detail or explicit TikTok product/pdp paths
    const genericId = url.searchParams.get('id')?.trim();
    if (genericId && /^\d{12,24}$/.test(genericId)) {
      const isKalodataProduct =
        host.includes('kalodata.com') && /\/product\b/i.test(pathname);
      const isTikTokProductPath =
        /\/(?:view\/product|view\/pdp|product|pdp)\b/i.test(pathname) &&
        !isNonProductTikTokPath(pathname);
      const isAppDeepLinkPdp =
        /^(?:tiktok|snssdk\d+|musically):$/.test(protocol) &&
        /(?:pdp|product)/i.test(`${host}${pathname}`);
      if (isKalodataProduct || isTikTokProductPath || isAppDeepLinkPdp) {
        return genericId;
      }
    }

    // 4) Nested redirect / deep-link URL query parameters (recursively decoded up to 2 levels)
    if (depth < 2) {
      for (const paramKey of NESTED_URL_PARAM_KEYS) {
        const rawParam = url.searchParams.get(paramKey)?.trim();
        if (!rawParam) continue;
        const candidates = [rawParam];
        const decodedOnce = safeDecodeURIComponent(rawParam);
        if (decodedOnce !== rawParam) candidates.push(decodedOnce);
        for (const candidate of candidates) {
          if (/^(?:https?|tiktok|snssdk\d+|musically):\/\//i.test(candidate)) {
            const nestedPid = extractProductIdFromTikTokUrl(candidate, depth + 1);
            if (nestedPid) return nestedPid;
          }
        }
      }
    }

    // 5) Embedded JSON query parameters used by TikTok Shop share redirects
    // e.g., ec_search_share_params={"product_id":"1732824442872301494",...}
    for (const jsonParamKey of EMBEDDED_JSON_PARAM_KEYS) {
      const rawParam = url.searchParams.get(jsonParamKey);
      if (!rawParam) continue;
      const decodedParam = safeDecodeURIComponent(rawParam);
      const jsonIdMatch = decodedParam.match(
        /"(?:product_id|productId|goods_id)"\s*:\s*"?(\d{12,24})"?/
      );
      if (jsonIdMatch?.[1]) {
        return jsonIdMatch[1];
      }
      if (depth < 2) {
        const embeddedUrlMatch = decodedParam.match(
          /"(?:og_url|product_url|share_url|pdp_url|url)"\s*:\s*"(https?:[^"]+)"/i
        );
        if (embeddedUrlMatch?.[1]) {
          const unescaped = embeddedUrlMatch[1]
            .replace(/\\u002F/gi, '/')
            .replace(/\\\//g, '/');
          const nestedPid = extractProductIdFromTikTokUrl(unescaped, depth + 1);
          if (nestedPid) return nestedPid;
        }
      }
    }

    return null;
  } catch {
    return null;
  }
}

const RECOMMENDATION_CONTEXT_PATTERN =
  /(?:recommend|related|similar|guess_you_like|hot_product|more_from_shop|other_product|ad_product|feed_list|card_list|banner_product|mall_recommend|recall_product|trending_product|shop_recommend|you_may_also_like|also_viewed|cross_sell|recommend_list|product_list|item_list)/i;

function isBareNonProductCanonical(urlStr: string): boolean {
  try {
    const parsed = new URL(urlStr);
    const host = parsed.hostname.toLowerCase();
    if (!isAllowedTikTokHostname(host)) return false;
    const pathname = parsed.pathname.replace(/\/+$/, '') || '/';
    if (pathname === '/' || /^\/(?:th|en|shop|explore|following|foryou|live|friends)$/i.test(pathname)) {
      return true;
    }
    if (isNonProductTikTokPath(pathname)) return true;
    if (/^\/@[^/]+$/i.test(pathname)) return true;
    return false;
  } catch {
    return false;
  }
}

function normalizeEscapedUrl(raw: string): string {
  return raw
    .replace(/&amp;/g, '&')
    .replace(/\\u002F/gi, '/')
    .replace(/\\u0026/gi, '&')
    .replace(/\\u003D/gi, '=')
    .replace(/\\u003F/gi, '?')
    .replace(/\\\//g, '/');
}

/**
 * Extracts a client-side meta-refresh or JS redirect target URL from a TikTok interstitial HTML page.
 */
export function extractHtmlRedirectUrl(html: string, baseUrl: URL): string | null {
  if (!html) return null;

  const metaRefreshPatterns = [
    /<meta[^>]+http-equiv=["']refresh["'][^>]+content=["'][^"']*url\s*=\s*([^"'\s>]+)["']/i,
    /<meta[^>]+content=["'][^"']*url\s*=\s*([^"'\s>]+)["'][^>]+http-equiv=["']refresh["']/i,
  ];
  for (const pattern of metaRefreshPatterns) {
    const match = html.match(pattern);
    if (match?.[1]) {
      try {
        return new URL(normalizeEscapedUrl(match[1]), baseUrl).toString();
      } catch {
        // Ignore invalid redirect URL
      }
    }
  }

  const jsRedirectPatterns = [
    /(?:window\.)?location\.(?:replace|assign)\(\s*["']([^"']+)["']\s*\)/i,
    /(?:window\.)?location\.href\s*=\s*["']([^"']+)["']/i,
  ];
  for (const pattern of jsRedirectPatterns) {
    const match = html.match(pattern);
    if (match?.[1]) {
      try {
        return new URL(normalizeEscapedUrl(match[1]), baseUrl).toString();
      } catch {
        // Ignore invalid redirect URL
      }
    }
  }

  return null;
}

/**
 * Fallback scanner for bounded HTML responses returned by TikTok Shop share pages.
 * Prioritizes canonical/OG/AppLink tags and main-product hydration blocks while actively
 * filtering out unrelated recommended/related/feed products.
 */
export function extractProductIdFromHtml(html: string): string | null {
  if (!html) return null;

  // 1) Canonical, OpenGraph, and AppLink deep-link meta tags (highest confidence — always target the shared item)
  const tagPatterns = [
    /<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i,
    /<link[^>]+href=["']([^"']+)["'][^>]+rel=["']canonical["']/i,
    /<meta[^>]+property=["']og:url["'][^>]+content=["']([^"']+)["']/i,
    /<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:url["']/i,
    /<meta[^>]+(?:property|name)=["']al:(?:ios|android):url["'][^>]+content=["']([^"']+)["']/i,
    /<meta[^>]+content=["']([^"']+)["'][^>]+(?:property|name)=["']al:(?:ios|android):url["']/i,
    /<meta[^>]+(?:property|name)=["']twitter:app:url:(?:iphone|ipad|googleplay)["'][^>]+content=["']([^"']+)["']/i,
    /<meta[^>]+content=["']([^"']+)["'][^>]+(?:property|name)=["']twitter:app:url:(?:iphone|ipad|googleplay)["']/i,
  ];

  let sawExplicitNonProductCanonical = false;
  for (let i = 0; i < tagPatterns.length; i++) {
    const match = html.match(tagPatterns[i]);
    if (!match?.[1]) continue;
    const decodedUrl = normalizeEscapedUrl(match[1]);
    const pid = extractProductIdFromTikTokUrl(decodedUrl);
    if (pid) return pid;
    // Canonical & og:url are the first 4 patterns; if they explicitly point to a video/profile/homepage, record that
    if (i < 4 && isBareNonProductCanonical(decodedUrl)) {
      sawExplicitNonProductCanonical = true;
    }
  }

  // Also check meta refresh / JS redirect URLs for an embedded product ID
  const metaRefresh = html.match(
    /<meta[^>]+http-equiv=["']refresh["'][^>]+content=["'][^"']*url\s*=\s*([^"'\s>]+)["']/i
  );
  if (metaRefresh?.[1]) {
    const pid = extractProductIdFromTikTokUrl(normalizeEscapedUrl(metaRefresh[1]));
    if (pid) return pid;
  }

  // If canonical / og:url explicitly says this is a TikTok video, profile, shop homepage, or bare homepage,
  // DO NOT scrape arbitrary `"product_id"` fields from the page (which belong to ads/recommendations/feed).
  if (sawExplicitNonProductCanonical) {
    return null;
  }

  // 2) Explicit canonical/share/page URL fields inside SSR hydration JSON
  const normalizedHtml = html
    .replace(/\\u002F/gi, '/')
    .replace(/\\\//g, '/');

  const keyUrlMatch = normalizedHtml.match(
    /"(?:canonicalUrl|canonical_url|shareUrl|share_url|og_url|pageUrl|pdpUrl|pdp_url|productUrl|product_url)"\s*:\s*"(https?:\/\/[^"]+)"/gi
  );
  if (keyUrlMatch) {
    for (const entry of keyUrlMatch) {
      const urlVal = entry.match(/"(https?:\/\/[^"]+)"/i)?.[1];
      if (!urlVal) continue;
      const pid = extractProductIdFromTikTokUrl(normalizeEscapedUrl(urlVal));
      if (pid) return pid;
    }
  }

  // 3) Explicit main-product JSON containers (before scanning generic product_id fields)
  const mainProductJsonPatterns = [
    /"(?:page_product_id|main_product_id|target_product_id|pdp_product_id)"\s*:\s*"?(\d{12,24})"?/,
    /"(?:product_base|pdp_info|productInfo|productDetail|mainProduct)"\s*:\s*\{[^{}]{0,400}"(?:product_id|productId|id)"\s*:\s*"?(\d{12,24})"?/,
  ];
  for (const pattern of mainProductJsonPatterns) {
    const match = normalizedHtml.match(pattern);
    if (match?.[1]) {
      return match[1];
    }
  }

  // 4) Embedded TikTok Shop product URLs in scripts/markup (supports regional hosts & slugged PDP paths)
  const embeddedUrlRegex =
    /https?:\/\/(?:[a-z0-9-]+\.)?tiktok\.com\/(?:view\/product\/|view\/pdp\/|product\/|shop\/(?:[a-z]{2}\/)?product\/|shop\/(?:[a-z]{2}\/)?pdp\/(?:[^/"'<\s]+\/)*(?:[^/"'<\s]*-)?|pdp\/(?:[^/"'<\s]+\/)*(?:[^/"'<\s]*-)?)(\d{12,24})(?:[/"'?&#\s<]|$)/gi;
  for (const match of normalizedHtml.matchAll(embeddedUrlRegex)) {
    const pid = match[1];
    const idx = match.index ?? 0;
    const contextBefore = normalizedHtml.slice(Math.max(0, idx - 240), idx);
    if (RECOMMENDATION_CONTEXT_PATTERN.test(contextBefore)) {
      continue;
    }
    if (pid) return pid;
  }

  // 5) Final fallback: generic JSON `"product_id"` field, explicitly skipping recommended/related/feed lists
  const genericJsonRegex = /"(?:product_id|productId)"\s*:\s*"(\d{12,24})"/g;
  for (const match of normalizedHtml.matchAll(genericJsonRegex)) {
    const pid = match[1];
    const idx = match.index ?? 0;
    const contextBefore = normalizedHtml.slice(Math.max(0, idx - 240), idx);
    if (RECOMMENDATION_CONTEXT_PATTERN.test(contextBefore)) {
      continue;
    }
    if (pid) return pid;
  }

  return null;
}

async function readBoundedText(response: Response, maxBytes: number): Promise<string> {
  if (!response.body) {
    const fallback = await response.text();
    return fallback.slice(0, maxBytes);
  }

  const reader = response.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;

  try {
    while (total < maxBytes) {
      const { done, value } = await reader.read();
      if (done || !value) break;
      const remaining = maxBytes - total;
      if (value.byteLength > remaining) {
        chunks.push(value.subarray(0, remaining));
        total += remaining;
        break;
      }
      chunks.push(value);
      total += value.byteLength;
    }
  } finally {
    try {
      await reader.cancel();
    } catch {
      // Ignore cancel errors on already-closed streams
    }
  }

  const merged = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    merged.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return new TextDecoder('utf-8', { fatal: false }).decode(merged);
}

/**
 * Securely resolves a TikTok Shop app short share link (e.g. vt.tiktok.com, vm.tiktok.com,
 * tiktok.com/t/...) to its numeric TikTok Shop Product ID using manual hop-by-hop redirect
 * validation against a strict TikTok hostname allowlist.
 */
export async function resolveTikTokShortLinkProductId(
  rawInput: string,
  options?: {
    fetchImpl?: typeof fetch;
    timeoutMs?: number;
    maxHops?: number;
  }
): Promise<ResolvedTikTokShortLink> {
  const extractedUrl = extractUrlFromPastedText(rawInput);
  if (!extractedUrl) {
    return { productId: null, resolvedUrl: null, reason: 'not_a_product_link' };
  }

  // Fast path: if the extracted URL already contains a Product ID, no network fetch needed
  const directPid = extractProductIdFromTikTokUrl(extractedUrl);
  if (directPid) {
    return { productId: directPid, resolvedUrl: extractedUrl, reason: 'resolved' };
  }

  const initialUrl = validateTikTokFetchUrl(extractedUrl);
  if (!initialUrl) {
    return { productId: null, resolvedUrl: null, reason: 'blocked_host' };
  }

  const cacheKey = initialUrl.toString();
  const cached = getCachedResolution(cacheKey);
  if (cached) {
    return {
      productId: cached.productId,
      resolvedUrl: cached.resolvedUrl,
      reason: 'resolved',
    };
  }

  const fetchImpl = options?.fetchImpl ?? fetch;
  const timeoutMs = options?.timeoutMs ?? DEFAULT_HOP_TIMEOUT_MS;
  const maxHops = Math.max(1, Math.min(8, options?.maxHops ?? MAX_REDIRECT_HOPS));

  let currentUrl = initialUrl.toString();

  for (let hop = 0; hop < maxHops; hop++) {
    const validatedCurrent = validateTikTokFetchUrl(currentUrl);
    if (!validatedCurrent) {
      return { productId: null, resolvedUrl: null, reason: 'blocked_host' };
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);

    let response: Response;
    try {
      response = await fetchImpl(validatedCurrent.toString(), {
        method: 'GET',
        redirect: 'manual',
        signal: controller.signal,
        headers: {
          'User-Agent': BROWSER_USER_AGENT,
          Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
          'Accept-Language': 'th-TH,th;q=0.9,en-US;q=0.8,en;q=0.7',
        },
      });
    } catch (err) {
      clearTimeout(timer);
      const isAbort =
        err instanceof Error &&
        (err.name === 'AbortError' || /abort|timeout/i.test(err.message));
      return {
        productId: null,
        resolvedUrl: currentUrl,
        reason: isAbort ? 'timeout' : 'network_error',
      };
    } finally {
      clearTimeout(timer);
    }

    // Handle HTTP 3xx redirects manually so EVERY hop is validated against the allowlist
    if (response.status >= 300 && response.status < 400) {
      const locationHeader = response.headers.get('location');
      // Cancel body stream immediately on redirects
      try {
        await response.body?.cancel();
      } catch {
        // Ignore
      }
      if (!locationHeader) {
        return { productId: null, resolvedUrl: currentUrl, reason: 'not_a_product_link' };
      }

      let nextUrlStr: string;
      try {
        nextUrlStr = new URL(locationHeader, validatedCurrent).toString();
      } catch {
        return { productId: null, resolvedUrl: currentUrl, reason: 'blocked_host' };
      }

      const validatedNext = validateTikTokFetchUrl(nextUrlStr);
      if (!validatedNext) {
        return { productId: null, resolvedUrl: null, reason: 'blocked_host' };
      }

      // Check immediately if the redirect target already reveals the Product ID!
      const nextPid = extractProductIdFromTikTokUrl(validatedNext.toString());
      if (nextPid) {
        setCachedResolution(cacheKey, nextPid, validatedNext.toString());
        return {
          productId: nextPid,
          resolvedUrl: validatedNext.toString(),
          reason: 'resolved',
        };
      }

      // If the redirect clearly landed on a regular TikTok video or shop storefront (without product_id), stop immediately
      if (isNonProductTikTokPath(validatedNext.pathname)) {
        return {
          productId: null,
          resolvedUrl: validatedNext.toString(),
          reason: 'not_a_product_link',
        };
      }

      currentUrl = validatedNext.toString();
      continue;
    }

    // Non-redirect response (e.g., 200 OK): inspect URL and bounded HTML fallback
    const urlPid = extractProductIdFromTikTokUrl(currentUrl);
    if (urlPid) {
      try {
        await response.body?.cancel();
      } catch {
        // Ignore
      }
      setCachedResolution(cacheKey, urlPid, currentUrl);
      return { productId: urlPid, resolvedUrl: currentUrl, reason: 'resolved' };
    }

    if (isNonProductTikTokPath(validatedCurrent.pathname)) {
      try {
        await response.body?.cancel();
      } catch {
        // Ignore
      }
      return { productId: null, resolvedUrl: currentUrl, reason: 'not_a_product_link' };
    }

    const contentType = response.headers.get('content-type') || '';
    if (response.ok && /(?:text\/html|application\/xhtml|text\/plain)/i.test(contentType)) {
      try {
        const html = await readBoundedText(response, MAX_HTML_BYTES);
        const htmlPid = extractProductIdFromHtml(html);
        if (htmlPid) {
          setCachedResolution(cacheKey, htmlPid, currentUrl);
          return { productId: htmlPid, resolvedUrl: currentUrl, reason: 'resolved' };
        }

        // Follow safe meta-refresh / JS redirect hops inside TikTok interstitial pages
        const htmlRedirect = extractHtmlRedirectUrl(html, validatedCurrent);
        if (htmlRedirect && htmlRedirect !== currentUrl) {
          const validatedHtmlNext = validateTikTokFetchUrl(htmlRedirect);
          if (validatedHtmlNext) {
            const redirectPid = extractProductIdFromTikTokUrl(validatedHtmlNext.toString());
            if (redirectPid) {
              setCachedResolution(cacheKey, redirectPid, validatedHtmlNext.toString());
              return {
                productId: redirectPid,
                resolvedUrl: validatedHtmlNext.toString(),
                reason: 'resolved',
              };
            }
            if (!isNonProductTikTokPath(validatedHtmlNext.pathname)) {
              currentUrl = validatedHtmlNext.toString();
              continue;
            }
          }
        }
      } catch {
        return { productId: null, resolvedUrl: currentUrl, reason: 'network_error' };
      }
    } else {
      try {
        await response.body?.cancel();
      } catch {
        // Ignore
      }
    }

    return { productId: null, resolvedUrl: currentUrl, reason: 'not_a_product_link' };
  }

  return { productId: null, resolvedUrl: currentUrl, reason: 'not_a_product_link' };
}
