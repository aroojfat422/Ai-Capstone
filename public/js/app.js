const promptInput = document.getElementById('prompt-input');
const submitBtn = document.getElementById('submit-btn');
const charCount = document.getElementById('char-count');
const responseSection = document.getElementById('response-section');
const responseContent = document.getElementById('response-content');
const responseBadge = document.getElementById('response-badge');
const errorBanner = document.getElementById('error-banner');
const chips = document.querySelectorAll('.chip');

function updateCharCount() {
  const length = promptInput.value.length;
  charCount.textContent = `${length} / 2000`;
  submitBtn.disabled = !promptInput.value.trim();
}

function autoResize() {
  promptInput.style.height = 'auto';
  const height = Math.max(120, Math.min(promptInput.scrollHeight, 280));
  promptInput.style.height = `${height}px`;
}

function hideError() {
  errorBanner.classList.add('hidden');
  errorBanner.textContent = '';
}

function showError(message) {
  errorBanner.textContent = message;
  errorBanner.classList.remove('hidden');
}

function setLoading(isLoading) {
  submitBtn.disabled = isLoading || !promptInput.value.trim();
  submitBtn.classList.toggle('loading', isLoading);
  submitBtn.setAttribute('aria-busy', isLoading);
}

async function submitPrompt() {
  const prompt = promptInput.value.trim();
  if (!prompt) return;

  hideError();
  setLoading(true);

  try {
    const res = await fetch('/api/prompt', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt }),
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

promptInput.addEventListener('input', () => {
  updateCharCount();
  autoResize();
});

promptInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    if (!submitBtn.disabled) submitPrompt();
  }
});

submitBtn.addEventListener('click', submitPrompt);

chips.forEach((chip) => {
  chip.addEventListener('click', () => {
    promptInput.value = chip.dataset.prompt;
    updateCharCount();
    autoResize();
    promptInput.focus();
  });
});

updateCharCount();
