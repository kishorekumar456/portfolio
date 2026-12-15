import type { ContactPayload } from './contactValidation';

export interface ContactApiSuccess {
  ok: true;
  message: string;
  data: {
    id: string;
    name: string;
    subject: string;
    createdAt: string;
    storage: 'mongodb' | 'local-store';
  };
}

export interface ContactApiError {
  ok: false;
  message: string;
  errors?: Partial<Record<keyof ContactPayload, string>>;
}

export type ContactApiResponse = ContactApiSuccess | ContactApiError;

export function normalizeApiBaseUrl(raw: string | undefined): string {
  if (typeof raw !== 'string') {
    return '';
  }
  const trimmed = raw.trim().replace(/\/+$/, '');
  if (!trimmed) {
    return '';
  }
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

export function getApiBaseUrl(): string {
  return normalizeApiBaseUrl(import.meta.env.VITE_API_URL);
}

export async function submitContactForm(payload: ContactPayload): Promise<ContactApiResponse> {
  const baseUrl = getApiBaseUrl();
  const endpoint = `${baseUrl}/api/contact`;

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  const rawText = await response.text();
  let body: ContactApiResponse | null = null;
  try {
    body = JSON.parse(rawText) as ContactApiResponse;
  } catch {
    body = null;
  }

  if (!body) {
    if (!baseUrl && (response.status === 404 || response.status === 405)) {
      return {
        ok: false,
        message:
          'Backend API URL is not configured for this frontend. Set VITE_API_URL in Vercel and redeploy.',
      };
    }
    return {
      ok: false,
      message: `Server returned an unexpected response (HTTP ${response.status}). Please try again in a moment.`,
    };
  }

  if (!response.ok && body.ok !== false) {
    return {
      ok: false,
      message: 'Unable to submit message. Please try again.',
    };
  }

  return body;
}
