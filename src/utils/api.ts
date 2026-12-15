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

export function getApiBaseUrl(): string {
  const configured = import.meta.env.VITE_API_URL;
  if (typeof configured === 'string' && configured.trim().length > 0) {
    return configured.trim().replace(/\/+$/, '');
  }
  return '';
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

  const body = (await response.json()) as ContactApiResponse;
  if (!response.ok && body.ok !== false) {
    return {
      ok: false,
      message: 'Unable to submit message. Please try again.',
    };
  }
  return body;
}
