import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import mongoose from 'mongoose';
import type { ContactPayload } from '../src/utils/contactValidation.ts';

export interface SavedContactReceipt {
  id: string;
  name: string;
  subject: string;
  createdAt: string;
  storage: 'mongodb' | 'local-store';
}

interface StoredLocalMessage extends ContactPayload {
  id: string;
  createdAt: string;
}

const contactMessageSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 80 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 120 },
    subject: { type: String, required: true, trim: true, maxlength: 140 },
    message: { type: String, required: true, trim: true, maxlength: 2000 },
    source: { type: String, default: 'portfolio-web' },
  },
  {
    timestamps: true,
    collection: 'contact_messages',
  },
);

const ContactMessageModel =
  mongoose.models.ContactMessage || mongoose.model('ContactMessage', contactMessageSchema);

let mongoConnectionPromise: Promise<typeof mongoose> | null = null;

function cleanMongoUri(raw: string | undefined): string {
  if (!raw) {
    return '';
  }
  const cleaned = raw
    .trim()
    .replace(/^MONGODB_URI=/i, '')
    .trim()
    .replace(/^['"]|['"]$/g, '');

  if (/^MY_/i.test(cleaned)) {
    return '';
  }
  return cleaned;
}

function isValidMongoScheme(uri: string): boolean {
  return /^mongodb(\+srv)?:\/\//i.test(uri);
}

function classifyMongoError(err: unknown): string {
  const msg = err instanceof Error ? err.message : String(err);
  const lower = msg.toLowerCase();
  if (lower.includes('bad auth') || lower.includes('authentication failed')) {
    return 'auth-failed: Check MongoDB Atlas username and URL-encoded password.';
  }
  if (lower.includes('invalid scheme') || lower.includes('uri')) {
    return 'invalid-uri: MONGODB_URI must start with mongodb:// or mongodb+srv://.';
  }
  if (
    lower.includes('server selection') ||
    lower.includes('whitelist') ||
    lower.includes('timed out') ||
    lower.includes('enotfound') ||
    lower.includes('econnrefused')
  ) {
    return 'network-blocked: In MongoDB Atlas -> Network Access, allow 0.0.0.0/0 so Render can connect.';
  }
  return 'connection-error: Check MONGODB_URI and MongoDB Atlas cluster status.';
}

async function ensureMongoConnection(): Promise<boolean> {
  const uri = cleanMongoUri(process.env.MONGODB_URI);
  if (!uri) {
    return false;
  }
  if (!isValidMongoScheme(uri)) {
    throw new Error('Invalid scheme in MONGODB_URI');
  }

  if (mongoose.connection.readyState === 1) {
    return true;
  }

  if (!mongoConnectionPromise) {
    mongoConnectionPromise = mongoose
      .connect(uri, {
        dbName: process.env.MONGODB_DB_NAME?.trim() || 'portfolio',
        serverSelectionTimeoutMS: 5000,
      })
      .catch((err) => {
        mongoConnectionPromise = null;
        throw err;
      });
  }

  await mongoConnectionPromise;
  return Number(mongoose.connection.readyState) === 1;
}

function getLocalStorePath(): string {
  const baseDir = path.resolve(process.cwd(), '.data');
  const filePath = path.resolve(baseDir, 'contact-messages.json');
  if (!filePath.startsWith(baseDir + path.sep)) {
    throw new Error('Invalid local storage path.');
  }
  return filePath;
}

async function saveToLocalStore(payload: ContactPayload): Promise<SavedContactReceipt> {
  const filePath = getLocalStorePath();
  const dirPath = path.dirname(filePath);
  await fs.mkdir(dirPath, { recursive: true });

  let existing: StoredLocalMessage[] = [];
  try {
    const raw = await fs.readFile(filePath, 'utf-8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      existing = parsed;
    }
  } catch {
    existing = [];
  }

  const record: StoredLocalMessage = {
    id: crypto.randomUUID(),
    ...payload,
    createdAt: new Date().toISOString(),
  };

  existing.unshift(record);
  await fs.writeFile(filePath, JSON.stringify(existing.slice(0, 200), null, 2), 'utf-8');

  return {
    id: record.id,
    name: record.name,
    subject: record.subject,
    createdAt: record.createdAt,
    storage: 'local-store',
  };
}

export async function saveContactMessage(payload: ContactPayload): Promise<SavedContactReceipt> {
  const hasMongo = await ensureMongoConnection();

  if (hasMongo) {
    const doc = await ContactMessageModel.create({
      name: payload.name,
      email: payload.email,
      subject: payload.subject,
      message: payload.message,
      source: 'portfolio-web',
    });

    return {
      id: String(doc._id),
      name: doc.name,
      subject: doc.subject,
      createdAt: doc.createdAt ? new Date(doc.createdAt).toISOString() : new Date().toISOString(),
      storage: 'mongodb',
    };
  }

  return saveToLocalStore(payload);
}

export async function checkDatabaseHealth(): Promise<{
  configured: boolean;
  connected: boolean;
  status: 'mongodb-connected' | 'mongodb-error' | 'preview-local';
  hint?: string;
}> {
  const uri = cleanMongoUri(process.env.MONGODB_URI);
  const configured = Boolean(uri);
  if (!configured) {
    return { configured: false, connected: false, status: 'preview-local' };
  }

  try {
    const connected = await ensureMongoConnection();
    return {
      configured: true,
      connected,
      status: connected ? 'mongodb-connected' : 'mongodb-error',
    };
  } catch (err) {
    const hint = classifyMongoError(err);
    console.error('MongoDB health check failed:', hint);
    return { configured: true, connected: false, status: 'mongodb-error', hint };
  }
}
