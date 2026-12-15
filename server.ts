import path from 'node:path';
import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import { checkDatabaseHealth, saveContactMessage } from './server/contactService.ts';
import { validateContactInput } from './src/utils/contactValidation.ts';

dotenv.config();

const PORT = Number(process.env.PORT) || 3000;
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 12;
const requestLog = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (requestLog.get(ip) ?? []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  if (timestamps.length >= RATE_LIMIT_MAX) {
    requestLog.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  requestLog.set(ip, timestamps);
  return false;
}

function normalizeOrigin(raw: string): string {
  const trimmed = raw.trim().replace(/\/+$/, '');
  if (!trimmed) {
    return '';
  }
  const withScheme = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    return new URL(withScheme).origin.toLowerCase();
  } catch {
    return '';
  }
}

function buildAllowedOrigins(): string[] {
  const configured = (process.env.CORS_ORIGIN || '')
    .split(',')
    .map(normalizeOrigin)
    .filter(Boolean);

  const defaults = [
    'http://localhost:3000',
    'http://127.0.0.1:3000',
    'http://localhost:5173',
    normalizeOrigin(process.env.APP_URL || ''),
  ].filter(Boolean);

  return Array.from(new Set([...configured, ...defaults]));
}

function isOriginAllowed(origin: string, allowedOrigins: string[]): boolean {
  const normalized = normalizeOrigin(origin);
  if (!normalized) {
    return false;
  }
  if (allowedOrigins.includes(normalized)) {
    return true;
  }
  // Allow Vercel/Netlify preview or production origins when CORS_ORIGIN is not strictly pinned
  if (!process.env.CORS_ORIGIN?.trim()) {
    try {
      const host = new URL(normalized).hostname.toLowerCase();
      if (host.endsWith('.vercel.app') || host.endsWith('.netlify.app')) {
        return true;
      }
    } catch {
      return false;
    }
  }
  return false;
}

async function createServer() {
  const app = express();
  app.set('trust proxy', 1);

  const allowedOrigins = buildAllowedOrigins();

  app.use(
    cors({
      origin: (origin, callback) => {
        if (!origin) {
          callback(null, true);
          return;
        }
        if (isOriginAllowed(origin, allowedOrigins)) {
          callback(null, true);
          return;
        }
        callback(null, false);
      },
      methods: ['GET', 'POST', 'OPTIONS'],
      allowedHeaders: ['Content-Type'],
    }),
  );

  app.use(express.json({ limit: '16kb' }));

  app.get('/api/health', async (_req, res) => {
    const db = await checkDatabaseHealth();
    res.status(200).json({
      ok: true,
      service: 'nagadevi-portfolio-api',
      database: db.status,
      ...(db.hint ? { hint: db.hint } : {}),
      timestamp: new Date().toISOString(),
    });
  });

  app.post('/api/contact', async (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        message: 'Too many messages sent recently. Please wait a minute and try again.',
      });
      return;
    }

    const validation = validateContactInput(req.body);
    if (!validation.valid || !validation.sanitized) {
      res.status(400).json({
        ok: false,
        message: 'Please review the highlighted fields and try again.',
        errors: validation.errors,
      });
      return;
    }

    try {
      const receipt = await saveContactMessage(validation.sanitized);
      res.status(201).json({
        ok: true,
        message: 'Thank you for reaching out. Your message has been saved.',
        data: receipt,
      });
    } catch (error) {
      console.error('Failed to persist contact message:', error);
      res.status(500).json({
        ok: false,
        message: 'Unable to save your message right now. Please try emailing directly.',
      });
    }
  });

  if (process.env.NODE_ENV === 'production') {
    const distPath = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res, next) => {
      if (req.path.startsWith('/api/')) {
        next();
        return;
      }
      res.sendFile(path.join(distPath, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Portfolio server running on http://0.0.0.0:${PORT}`);
  });
}

createServer().catch((err) => {
  console.error('Server failed to start:', err);
  process.exit(1);
});
