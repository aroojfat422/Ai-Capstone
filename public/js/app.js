import { validatePrompt, formatCharCount } from './prompt-logic.js';

const promptForm = document.getElementById('prompt-form');
const promptInput = document.getElementById('prompt-input');
const submitBtn = document.getElementById('submit-btn');
const charCount = document.getElementById('char-count');
const validationMessage = document.getElementById('validation-message');
const responseSection = document.getElementById('response-section');
const responseContent = document.getElementById('response-content');
const responseBadge = document.getElementById('response-badge');
const errorBanner = document.getElementById('error-banner');
const chips = document.querySelectorAll('.chip');

function updateCharCount() {
  charCount.textContent = formatCharCount(promptInput.value.length);
}

function autoResize() {
  promptInput.style.height = 'auto';
  const height = Math.max(120, Math.min(promptInput.scrollHeight, 280));
  promptInput.style.height = `${height}px`;
}

function hideValidation() {
  validationMessage.textContent = '';
  validationMessage.classList.add('hidden');
  promptInput.setAttribute('aria-invalid', 'false');
}

function showValidation(message) {
  validationMessage.textContent = message;
  validationMessage.classList.remove('hidden');
  promptInput.setAttribute('aria-invalid', 'true');
}

function hideError() {
  errorBanner.classList.add('hidden');
  errorBanner.textContent = '';
}

function showError(message) {
  errorBanner.textContent = message;
  errorBanner.classList.remove('hidden');
}

let isLoading = false;

function setLoading(loading) {
  isLoading = loading;
  submitBtn.disabled = loading;
  submitBtn.classList.toggle('loading', loading);
  submitBtn.setAttribute('aria-busy', String(loading));
}

async function submitPrompt() {
  if (isLoading) return;

  hideError();

  const result = validatePrompt(promptInput.value);
  if (!result.ok) {
    showValidation(result.error);
    promptInput.focus();
    return;
  }

  hideValidation();
  setLoading(true);

  try {
    const res = await fetch('/api/prompt', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt: result.prompt }),
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.error || 'Request failed.');
    }

    responseContent.textContent = data.reply;
    responseBadge.textContent = data.source === 'openai' ? 'Live AI' : 'Demo mode';
    responseBadge.classList.toggle('mock', data.source !== 'openai');
    responseSection.classList.remove('hidden');
  } catch (err) {
    showError(err.message);
  } finally {
    setLoading(false);
  }
}

promptForm.addEventListener('submit', (event) => {
  event.preventDefault();
  submitPrompt();
});

promptInput.addEventListener('input', () => {
  updateCharCount();
  autoResize();
  if (promptInput.value.trim()) {
    hideValidation();
  }
});

promptInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && !event.shiftKey) {
    event.preventDefault();
    submitPrompt();
  }
});

chips.forEach((chip) => {
  chip.addEventListener('click', () => {
    promptInput.value = chip.dataset.prompt;
    updateCharCount();
    autoResize();
    hideValidation();
    promptInput.focus();
  });
});

updateCharCount();
