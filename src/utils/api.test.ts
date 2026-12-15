import assert from 'node:assert/strict';
import test from 'node:test';
import { normalizeApiBaseUrl } from './api';

test('normalizeApiBaseUrl handles empty, bare domain, and trailing slashes', () => {
  assert.equal(normalizeApiBaseUrl(undefined), '');
  assert.equal(normalizeApiBaseUrl('   '), '');
  assert.equal(
    normalizeApiBaseUrl('https://nagadevi-api.onrender.com/'),
    'https://nagadevi-api.onrender.com',
  );
  assert.equal(
    normalizeApiBaseUrl('nagadevi-api.onrender.com/'),
    'https://nagadevi-api.onrender.com',
  );
});
