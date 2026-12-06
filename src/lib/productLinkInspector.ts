export interface InspectedQueryLink {
  isLinkOrId: boolean;
  productId: string | null;
  isShortLink: boolean;
}

function stripZeroWidthChars(input: string): string {
  return input.replace(/[\u200B-\u200D\uFEFF]/g, '');
}

function safeDecodeURIComponent(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function extractUrlCandidate(cleaned: string): string | null {
  const explicitMatches = cleaned.match(/https?:\/\/[^\s<>"'`]+/gi);
  if (explicitMatches && explicitMatches.length > 0) {
    const sanitized = explicitMatches.map((m) => m.replace(/[.,!?;:)\]}]+$/, ''));
    const preferred = sanitized.find((u) =>
      /(?:tiktok\.com|tiktokv\.com|kalodata\.com)/i.test(u)
    );
    return preferred ?? sanitized[0];
  }
  const bareMatch = cleaned.match(
    /(?:^|[\s(])((?:[a-z0-9-]+\.)?(?:tiktok\.com|tiktokv\.com|kalodata\.com)\/[^\s<>"'`]+)/i
  );
  if (bareMatch?.[1]) {
    return `https://${bareMatch[1].replace(/[.,!?;:)\]}]+$/, '')}`;
  }
  return null;
}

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

function isNonProductPath(host: string, pathname: string): boolean {
  if (/\/@[^/]+\/(?:video|photo)\/\d+/i.test(pathname)) return true;
  if (/\/shop\/(?:[a-z]{2}\/)?store\/\d+/i.test(pathname)) return true;
  if (/\/(?:v|video)\/\d+(?:\.html)?(?:\/|$)/i.test(pathname)) return true;
  if (
    host.includes('kalodata.com') &&
    /\/(?:shop|video|creator|live)\b/i.test(pathname) &&
    !/\/product\b/i.test(pathname)
  ) {
    return true;
  }
  return false;
}

function extractStructuredProductIdFromUrl(rawUrl: string, depth = 0): string | null {
  if (!rawUrl || depth > 2) return null;

  try {
    const url = new URL(stripZeroWidthChars(rawUrl).trim());
    const protocol = url.protocol.toLowerCase();
    const host = url.hostname.toLowerCase();
    const pathname = url.pathname;

    // 1) Explicit product query params ONLY (never `item_id`, which is often a TikTok Video ID!)
    for (const key of ['product_id', 'productId', 'goods_id', 'goodsId']) {
      const val = url.searchParams.get(key)?.trim();
      if (val && /^\d{12,24}$/.test(val)) {
        return val;
      }
    }

    // 2) Structured product URL paths
    for (const pattern of PRODUCT_PATH_PATTERNS) {
      const pathMatch = pathname.match(pattern);
      if (pathMatch?.[1]) {
        return pathMatch[1];
      }
    }

    // 3) Generic `id` param ONLY on Kalodata product pages or explicit TikTok product/pdp paths
    const genericId = url.searchParams.get('id')?.trim();
    if (genericId && /^\d{12,24}$/.test(genericId)) {
      const isKalodataProduct =
        host.includes('kalodata.com') && /\/product\b/i.test(pathname);
      const isTikTokProductPath =
        /\/(?:view\/product|view\/pdp|product|pdp)\b/i.test(pathname) &&
        !isNonProductPath(host, pathname);
      const isAppDeepLinkPdp =
        /^(?:tiktok|snssdk\d+|musically):$/.test(protocol) &&
        /(?:pdp|product)/i.test(`${host}${pathname}`);
      if (isKalodataProduct || isTikTokProductPath || isAppDeepLinkPdp) {
        return genericId;
      }
    }

    // 4) Nested redirect / deep-link URL query parameters
    if (depth < 2) {
      for (const key of NESTED_URL_PARAM_KEYS) {
        const rawParam = url.searchParams.get(key)?.trim();
        if (!rawParam) continue;
        const candidates = [rawParam];
        const decoded = safeDecodeURIComponent(rawParam);
        if (decoded !== rawParam) candidates.push(decoded);
        for (const candidate of candidates) {
          if (/^(?:https?|tiktok|snssdk\d+|musically):\/\//i.test(candidate)) {
            const nested = extractStructuredProductIdFromUrl(candidate, depth + 1);
            if (nested) return nested;
          }
        }
      }
    }

    // 5) Embedded JSON query parameters (e.g. ec_search_share_params, og_info)
    for (const jsonKey of EMBEDDED_JSON_PARAM_KEYS) {
      const rawParam = url.searchParams.get(jsonKey);
      if (!rawParam) continue;
      const decodedParam = safeDecodeURIComponent(rawParam);
      const jsonId = decodedParam.match(
        /"(?:product_id|productId|goods_id)"\s*:\s*"?(\d{12,24})"?/
      );
      if (jsonId?.[1]) {
        return jsonId[1];
      }
      if (depth < 2) {
        const embeddedUrl = decodedParam.match(
          /"(?:og_url|product_url|share_url|pdp_url|url)"\s*:\s*"(https?:[^"]+)"/i
        )?.[1];
        if (embeddedUrl) {
          const unescaped = embeddedUrl.replace(/\\u002F/gi, '/').replace(/\\\//g, '/');
          const nested = extractStructuredProductIdFromUrl(unescaped, depth + 1);
          if (nested) return nested;
        }
      }
    }

    return null;
  } catch {
    return null;
  }
}

function isResolvableTikTokShareUrl(url: URL): boolean {
  const host = url.hostname.toLowerCase();
  const pathname = url.pathname;
  const isOfficialTikTok =
    host === 'tiktok.com' ||
    host.endsWith('.tiktok.com') ||
    host === 'tiktokv.com' ||
    host.endsWith('.tiktokv.com');
  if (!isOfficialTikTok) return false;
  if (isNonProductPath(host, pathname)) return false;

  if (host === 'vt.tiktok.com' || host === 'vm.tiktok.com' || host === 's.tiktok.com') {
    return pathname.length > 1;
  }
  if (/^\/(?:t|s)\/[A-Za-z0-9_-]+/i.test(pathname)) {
    return true;
  }
  if (/^\/(?:h5\/)?share\//i.test(pathname) || /^\/link\/v\d+/i.test(pathname)) {
    return true;
  }
  if (host.includes('tiktokv.com') && pathname.length > 1) {
    return true;
  }
  if (/^shop(?:-[a-z]{2})?\.tiktok\.com$/i.test(host) && pathname.length > 1) {
    return true;
  }
  return false;
}

/**
 * Inspects a user search input to distinguish normal keyword queries from
 * single TikTok Shop / Kalodata product URLs, TikTok app short links, or numeric product IDs.
 */
export function inspectQueryLink(rawInput: string): InspectedQueryLink {
  const trimmed = stripZeroWidthChars(rawInput).trim();
  if (!trimmed) {
    return { isLinkOrId: false, productId: null, isShortLink: false };
  }

  if (/^\d{12,24}$/.test(trimmed)) {
    return { isLinkOrId: true, productId: trimmed, isShortLink: false };
  }

  const extractedUrl = extractUrlCandidate(trimmed);
  const looksLikeUrl =
    Boolean(extractedUrl) ||
    /^https?:\/\//i.test(trimmed) ||
    /(?:tiktok\.com|tiktokv\.com|kalodata\.com)/i.test(trimmed);

  if (!looksLikeUrl) {
    return { isLinkOrId: false, productId: null, isShortLink: false };
  }

  const candidate = extractedUrl ?? (/^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`);

  try {
    const url = new URL(candidate);
    const host = url.hostname.toLowerCase();
    const pathname = url.pathname;

    const extractedPid = extractStructuredProductIdFromUrl(candidate);
    if (extractedPid) {
      return { isLinkOrId: true, productId: extractedPid, isShortLink: false };
    }

    if (isResolvableTikTokShareUrl(url)) {
      return { isLinkOrId: true, productId: null, isShortLink: true };
    }

    if (isNonProductPath(host, pathname)) {
      return { isLinkOrId: true, productId: null, isShortLink: false };
    }

    // Only allow path numeric fallback on explicit product paths (never arbitrary query params or store/video paths)
    if (
      (host.includes('kalodata.com') && /\/product\b/i.test(pathname)) ||
      /\/(?:view\/product|product|pdp)\b/i.test(pathname)
    ) {
      const fallbackPathMatch = pathname.match(/(\d{12,24})/);
      if (fallbackPathMatch?.[1]) {
        return { isLinkOrId: true, productId: fallbackPathMatch[1], isShortLink: false };
      }
    }
  } catch {
    // Fallback check for short-link hosts only; never blindly grab user_id / share_iid / item_id numbers
  }

  const isShort = /(?:v[tm]\.tiktok\.com\/|tiktok\.com\/t\/)/i.test(trimmed);
  if (isShort) {
    return { isLinkOrId: true, productId: null, isShortLink: true };
  }

  return {
    isLinkOrId: true,
    productId: null,
    isShortLink: false,
  };
}
