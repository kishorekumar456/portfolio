import assert from 'node:assert/strict';
import test from 'node:test';
import { validateContactInput } from './contactValidation';

test('accepts and trims valid contact payload', () => {
  const result = validateContactInput({
    name: '  Aarav Kumar  ',
    email: '  AARAV@Example.COM ',
    subject: '  Internship Inquiry  ',
    message: '  Hello Nagadevi, we would love to discuss a full-stack role.  ',
  });

  assert.equal(result.valid, true);
  assert.deepEqual(result.sanitized, {
    name: 'Aarav Kumar',
    email: 'aarav@example.com',
    subject: 'Internship Inquiry',
    message: 'Hello Nagadevi, we would love to discuss a full-stack role.',
  });
});

test('rejects invalid email and short message with field-level errors', () => {
  const result = validateContactInput({
    name: 'N',
    email: 'not-an-email',
    subject: 'Hi',
    message: 'Short',
  });

  assert.equal(result.valid, false);
  assert.ok(result.errors.name);
  assert.ok(result.errors.email);
  assert.ok(result.errors.message);
  assert.equal(result.errors.subject, undefined);
});

test('rejects non-string NoSQL operator objects safely', () => {
  const result = validateContactInput({
    name: { $gt: '' },
    email: { $ne: null },
    subject: 'Test Subject',
    message: 'Valid length message body here.',
  });

  assert.equal(result.valid, false);
  assert.ok(result.errors.name);
  assert.ok(result.errors.email);
});
