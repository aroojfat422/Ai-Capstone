const express = require('express');
const path = require('path');

const PORT = process.env.PORT || 3000;

function getMockReply(prompt) {
  return (
    `Thanks for your prompt: "${prompt}"\n\n` +
    'This is a demo response. To connect a real AI model, set your `OPENAI_API_KEY` ' +
    'environment variable and restart the server.'
  );
}

function createApp() {
  const app = express();

  app.use(express.json());
  app.use(express.static(path.join(__dirname, 'public')));

  app.post('/api/prompt', async (req, res) => {
    const { prompt } = req.body;

    if (!prompt || typeof prompt !== 'string' || !prompt.trim()) {
      return res.status(400).json({ error: 'Please enter a prompt.' });
    }

    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      return res.json({
        reply: getMockReply(prompt.trim()),
        source: 'mock',
      });
    }

    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [{ role: 'user', content: prompt.trim() }],
          max_tokens: 500,
        }),
      });

      if (!response.ok) {
        const error = await response.json().catch(() => ({}));
        throw new Error(error.error?.message || 'AI request failed.');
      }

      const data = await response.json();
      const reply = data.choices?.[0]?.message?.content?.trim();

      if (!reply) {
        throw new Error('No response received from AI.');
      }

      return res.json({ reply, source: 'openai' });
    } catch (err) {
      return res.status(500).json({ error: err.message || 'Something went wrong.' });
    }
  });

  return app;
}

if (require.main === module) {
  createApp().listen(PORT, () => {
    console.log(`AI Capstone running at http://localhost:${PORT}`);
  });
}

module.exports = { createApp, getMockReply };
