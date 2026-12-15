export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  sanitized?: ContactPayload;
  errors: Partial<Record<keyof ContactPayload, string>>;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function sanitizeText(raw: unknown): string {
  if (typeof raw !== 'string') {
    return '';
  }
  // Strip ASCII control characters except newlines/tabs, then collapse excess whitespace
  return raw
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim();
}

export function validateContactInput(input: unknown): ContactValidationResult {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return {
      valid: false,
      errors: {
        name: 'Please provide your name.',
        email: 'Please provide a valid email address.',
        subject: 'Please include a short subject.',
        message: 'Please write a message of at least 10 characters.',
      },
    };
  }

  const record = input as Record<string, unknown>;
  const errors: Partial<Record<keyof ContactPayload, string>> = {};

  const name = typeof record.name === 'string' ? sanitizeText(record.name) : '';
  const email = typeof record.email === 'string' ? sanitizeText(record.email).toLowerCase() : '';
  const subject = typeof record.subject === 'string' ? sanitizeText(record.subject) : '';
  const message = typeof record.message === 'string' ? sanitizeText(record.message) : '';

  if (typeof record.name !== 'string' || name.length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  } else if (name.length > 80) {
    errors.name = 'Name must be 80 characters or fewer.';
  }

  if (typeof record.email !== 'string' || !EMAIL_REGEX.test(email)) {
    errors.email = 'Enter a valid email address (e.g. alex@company.com).';
  } else if (email.length > 120) {
    errors.email = 'Email must be 120 characters or fewer.';
  }

  if (typeof record.subject !== 'string' || subject.length < 2) {
    errors.subject = 'Subject must be at least 2 characters.';
  } else if (subject.length > 140) {
    errors.subject = 'Subject must be 140 characters or fewer.';
  }

  if (typeof record.message !== 'string' || message.length < 10) {
    errors.message = 'Message must be at least 10 characters.';
  } else if (message.length > 2000) {
    errors.message = 'Message must be 2,000 characters or fewer.';
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    sanitized: { name, email, subject, message },
    errors: {},
  };
}
