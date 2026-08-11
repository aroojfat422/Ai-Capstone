import test from 'node:test';
import assert from 'node:assert/strict';
import {
  EMPTY_PROMPT_MESSAGE,
  validatePrompt,
  formatCharCount,
} from '../public/js/prompt-logic.js';

test('validatePrompt rejects empty string', () => {
  const result = validatePrompt('');
  assert.equal(result.ok, false);
  assert.equal(result.error, EMPTY_PROMPT_MESSAGE);
});

test('validatePrompt rejects whitespace-only input', () => {
  const result = validatePrompt('   \n\t  ');
  assert.equal(result.ok, false);
  assert.equal(result.error, EMPTY_PROMPT_MESSAGE);
});

test('validatePrompt rejects non-string input', () => {
  const result = validatePrompt(null);
  assert.equal(result.ok, false);
});

test('validatePrompt accepts trimmed prompt', () => {
  const result = validatePrompt('  Explain machine learning  ');
  assert.equal(result.ok, true);
  assert.equal(result.prompt, 'Explain machine learning');
});

test('formatCharCount returns current and max length', () => {
  assert.equal(formatCharCount(0), '0 / 2000');
  assert.equal(formatCharCount(42, 2000), '42 / 2000');
});
