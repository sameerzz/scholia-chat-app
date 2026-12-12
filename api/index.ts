import type { IncomingMessage, ServerResponse } from 'node:http';
import app from '../src/server/app.ts';

export default function handler(req: IncomingMessage, res: ServerResponse) {
  const rawUrl = req.url || '/';
  if (rawUrl.startsWith('/api/index')) {
    try {
      const parsed = new URL(rawUrl, 'http://localhost');
      const originalPath = parsed.searchParams.get('__path');
      if (originalPath !== null) {
        parsed.searchParams.delete('__path');
        const remainingQuery = parsed.searchParams.toString();
        const cleaned = originalPath.replace(/^\/+/, '');
        const normalized = `/${cleaned}`;
        req.url = remainingQuery ? `${normalized}?${remainingQuery}` : normalized;
      }
    } catch {
      // Leave req.url untouched on malformed URL
    }
  }

  return app(req, res);
}
