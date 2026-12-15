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

async function ensureMongoConnection(): Promise<boolean> {
  const uri = process.env.MONGODB_URI?.trim();
  if (!uri) {
    return false;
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

export function getDatabaseStatus(): { configured: boolean; connected: boolean } {
  const configured = Boolean(process.env.MONGODB_URI?.trim());
  return {
    configured,
    connected: configured && mongoose.connection.readyState === 1,
  };
}
