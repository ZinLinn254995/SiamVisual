import type { IncomingMessage, ServerResponse } from 'http';
import { createApiApp } from '../server.ts';

const app = createApiApp();

function getHeaderString(req: IncomingMessage, name: string): string | null {
  const raw = req.headers[name];
  if (typeof raw === 'string' && raw.trim()) return raw.trim();
  if (Array.isArray(raw) && typeof raw[0] === 'string' && raw[0].trim()) {
    return raw[0].trim();
  }
  return null;
}

function normalizeVercelApiUrl(req: IncomingMessage): void {
  const currentUrl = req.url || '/';
  // If Vercel rewrites /api/<route> to /api/index and preserves the original path
  // in forwarded headers instead of req.url, restore the original /api/<route> URL.
  if (
    currentUrl === '/api/index' ||
    currentUrl.startsWith('/api/index?') ||
    currentUrl === '/api' ||
    currentUrl.startsWith('/api?')
  ) {
    const originalUrl =
      getHeaderString(req, 'x-vercel-original-url') ||
      getHeaderString(req, 'x-forwarded-uri') ||
      getHeaderString(req, 'x-original-url') ||
      getHeaderString(req, 'x-invoke-path');

    if (
      originalUrl &&
      originalUrl.startsWith('/api/') &&
      originalUrl !== '/api/index' &&
      !originalUrl.startsWith('/api/index?')
    ) {
      req.url = originalUrl;
    }
  }
}

export default function handler(req: IncomingMessage, res: ServerResponse) {
  normalizeVercelApiUrl(req);
  return app(req as Parameters<typeof app>[0], res as Parameters<typeof app>[1]);
}
