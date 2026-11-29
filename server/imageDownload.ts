const MAX_IMAGE_BYTES = 15 * 1024 * 1024; // 15 MB
const FETCH_TIMEOUT_MS = 15_000;
const MAX_REDIRECT_HOPS = 3;

export const ALLOWED_IMAGE_HOST_SUFFIXES = [
  'ibyteimg.com',
  'ibytedtos.com',
  'byteimg.com',
  'bytedtos.com',
  'tiktokcdn.com',
  'tiktokcdn-us.com',
  'tiktokcdn-eu.com',
  'tiktokcdn-in.com',
  'tiktokv.com',
  'ttwstatic.com',
  'muscdn.com',
  'kalodata.com',
  'kalocdn.com',
  'alicdn.com',
  'myqcloud.com',
  'aliyuncs.com',
] as const;

const ALLOWED_IMAGE_MIME_TO_EXT: Record<string, string> = {
  'image/jpeg': '.jpg',
  'image/jpg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
  'image/gif': '.gif',
  'image/avif': '.avif',
  'image/bmp': '.bmp',
  'image/heic': '.heic',
  'image/heif': '.heif',
};

export class ImageDownloadError extends Error {
  status: number;
  code: string;

  constructor(status: number, code: string, message: string) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

function isIpLiteralHostname(hostname: string): boolean {
  // Reject IPv4 literals (including decimal/octal forms) and IPv6 literals
  if (!hostname) return true;
  if (hostname.includes(':') || hostname.startsWith('[') || hostname.endsWith(']')) {
    return true;
  }
  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(hostname)) {
    return true;
  }
  if (/^0x[0-9a-f]+$/i.test(hostname) || /^\d+$/.test(hostname)) {
    return true;
  }
  return false;
}

/**
 * Strictly validates that an upstream product image URL uses HTTPS,
 * has no embedded credentials or non-standard port, is not a local/IP target,
 * and belongs to an allowlisted TikTok Shop / ByteDance / Kalodata CDN domain.
 */
export function isAllowedProductImageUrl(rawUrl: unknown): boolean {
  if (typeof rawUrl !== 'string') return false;
  const trimmed = rawUrl.trim();
  if (!trimmed || trimmed.length > 2048) return false;

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return false;
  }

  if (parsed.protocol !== 'https:') return false;
  if (parsed.username || parsed.password) return false;
  if (parsed.port && parsed.port !== '443') return false;

  const host = parsed.hostname.toLowerCase().replace(/\.$/, '');
  if (!host) return false;
  if (
    host === 'localhost' ||
    host.endsWith('.localhost') ||
    host.endsWith('.local') ||
    host.endsWith('.internal')
  ) {
    return false;
  }
  if (isIpLiteralHostname(host)) return false;

  return ALLOWED_IMAGE_HOST_SUFFIXES.some(
    (suffix) => host === suffix || host.endsWith(`.${suffix}`)
  );
}

/**
 * Produces an ASCII-only, header-safe filename for Content-Disposition attachment headers.
 */
export function sanitizeDownloadFilename(
  rawName: unknown,
  contentType?: string | null
): string {
  const mime = String(contentType ?? '')
    .split(';')[0]
    .trim()
    .toLowerCase();
  const ext = ALLOWED_IMAGE_MIME_TO_EXT[mime] ?? '.jpg';

  const raw = typeof rawName === 'string' ? rawName : '';
  const withoutExistingExt = raw.replace(/\.(jpe?g|png|webp|gif|avif|bmp|heic|heif)$/i, '');
  const cleaned = withoutExistingExt
    .replace(/[\r\n\t\\/"'`<>:|?*]+/g, ' ')
    .replace(/[^a-zA-Z0-9._ -]+/g, ' ')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^[._-]+|[._-]+$/g, '')
    .slice(0, 64);

  const base = cleaned || 'product-image';
  return `${base}${ext}`;
}

export async function downloadAllowedProductImage(
  rawUrl: string
): Promise<{ buffer: Buffer; contentType: string; finalUrl: string }> {
  if (!isAllowedProductImageUrl(rawUrl)) {
    throw new ImageDownloadError(
      400,
      'INVALID_IMAGE_URL',
      'Image URL must be an HTTPS product image from a supported CDN.'
    );
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

  try {
    let currentUrl = rawUrl.trim();
    let response: Response | null = null;

    for (let hop = 0; hop <= MAX_REDIRECT_HOPS; hop++) {
      if (!isAllowedProductImageUrl(currentUrl)) {
        throw new ImageDownloadError(
          400,
          'DISALLOWED_REDIRECT_TARGET',
          'Image redirect target is not allowed.'
        );
      }

      const res = await fetch(currentUrl, {
        method: 'GET',
        redirect: 'manual',
        signal: controller.signal,
        headers: {
          Accept: 'image/avif,image/webp,image/png,image/jpeg,image/*;q=0.8',
          'User-Agent':
            'Mozilla/5.0 (compatible; SiamVisualImageFetcher/1.0)',
        },
      });

      if (res.status >= 300 && res.status < 400) {
        const location = res.headers.get('location');
        try {
          await res.body?.cancel();
        } catch {
          // Ignore body cancel errors on redirect
        }
        if (!location || hop === MAX_REDIRECT_HOPS) {
          throw new ImageDownloadError(
            502,
            'IMAGE_REDIRECT_LIMIT',
            'Unable to resolve product image redirect.'
          );
        }
        let nextUrl: string;
        try {
          nextUrl = new URL(location, currentUrl).toString();
        } catch {
          throw new ImageDownloadError(
            400,
            'DISALLOWED_REDIRECT_TARGET',
            'Invalid image redirect location.'
          );
        }
        currentUrl = nextUrl;
        continue;
      }

      response = res;
      break;
    }

    if (!response) {
      throw new ImageDownloadError(502, 'IMAGE_FETCH_FAILED', 'Unable to fetch product image.');
    }

    if (!response.ok) {
      throw new ImageDownloadError(
        502,
        'IMAGE_UPSTREAM_ERROR',
        `Image host returned status ${response.status}.`
      );
    }

    const rawMime = (response.headers.get('content-type') || '')
      .split(';')[0]
      .trim()
      .toLowerCase();

    if (!rawMime || !ALLOWED_IMAGE_MIME_TO_EXT[rawMime]) {
      throw new ImageDownloadError(
        415,
        'UNSUPPORTED_IMAGE_TYPE',
        'Requested resource is not a supported image format.'
      );
    }

    const declaredLength = Number(response.headers.get('content-length') || '0');
    if (Number.isFinite(declaredLength) && declaredLength > MAX_IMAGE_BYTES) {
      throw new ImageDownloadError(
        413,
        'IMAGE_TOO_LARGE',
        'Product image exceeds the maximum supported download size.'
      );
    }

    const chunks: Uint8Array[] = [];
    let totalBytes = 0;

    if (response.body) {
      const reader = response.body.getReader();
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        if (value) {
          totalBytes += value.byteLength;
          if (totalBytes > MAX_IMAGE_BYTES) {
            await reader.cancel();
            throw new ImageDownloadError(
              413,
              'IMAGE_TOO_LARGE',
              'Product image exceeds the maximum supported download size.'
            );
          }
          chunks.push(value);
        }
      }
    } else {
      const arr = new Uint8Array(await response.arrayBuffer());
      if (arr.byteLength > MAX_IMAGE_BYTES) {
        throw new ImageDownloadError(
          413,
          'IMAGE_TOO_LARGE',
          'Product image exceeds the maximum supported download size.'
        );
      }
      chunks.push(arr);
      totalBytes = arr.byteLength;
    }

    if (totalBytes === 0) {
      throw new ImageDownloadError(502, 'EMPTY_IMAGE', 'Downloaded image was empty.');
    }

    return {
      buffer: Buffer.concat(chunks.map((chunk) => Buffer.from(chunk))),
      contentType: rawMime,
      finalUrl: currentUrl,
    };
  } catch (err) {
    if (err instanceof ImageDownloadError) {
      throw err;
    }
    if (err instanceof Error && err.name === 'AbortError') {
      throw new ImageDownloadError(504, 'IMAGE_TIMEOUT', 'Image download timed out.');
    }
    throw new ImageDownloadError(502, 'IMAGE_FETCH_FAILED', 'Unable to download product image.');
  } finally {
    clearTimeout(timer);
  }
}
