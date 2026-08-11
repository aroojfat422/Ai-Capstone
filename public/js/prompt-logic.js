export const EMPTY_PROMPT_MESSAGE = 'Please enter a prompt before sending.';

export function validatePrompt(value) {
  const prompt = typeof value === 'string' ? value.trim() : '';
  if (!prompt) {
    return { ok: false, error: EMPTY_PROMPT_MESSAGE };
  }
  return { ok: true, prompt };
}

export function formatCharCount(length, max = 2000) {
  return `${length} / ${max}`;
}
