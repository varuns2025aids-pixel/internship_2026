const MAX_PROMPT_LENGTH = 2000;

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { prompt } = req.body || {};
  if (typeof prompt !== 'string' || !prompt.trim()) {
    return res.status(400).json({ message: 'Invalid prompt' });
  }
  if (prompt.length > MAX_PROMPT_LENGTH) {
    return res.status(400).json({ message: 'Prompt is too long' });
  }

  const apiKey = process.env.OPENROUTER_API_KEY || process.env.OPENAI_API_KEY;
  if (!apiKey) {
    console.error('Missing OPENROUTER_API_KEY or OPENAI_API_KEY');
    return res.status(500).json({ message: 'AI service is not configured on the server.' });
  }

  try {
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': process.env.APP_URL || 'https://internship-2026-orcin.vercel.app',
        'X-Title': 'SECE AI',
      },
      body: JSON.stringify({
        model: process.env.OPENROUTER_MODEL || 'nvidia/nemotron-3-ultra-550b-a55b:free',
        messages: [{ role: 'user', content: prompt.trim() }],
        max_tokens: 1000,
      }),
    });

    const data = await response.json();
    if (!response.ok) {
      console.error('OpenRouter request failed:', response.status, data?.error?.message || data);
      return res.status(502).json({ message: 'The AI provider could not complete the request.' });
    }

    const answer = data?.choices?.[0]?.message?.content;
    if (!answer) {
      return res.status(502).json({ message: 'The AI provider returned an empty response.' });
    }

    return res.status(200).json({ answer });
  } catch (error) {
    console.error('AI request failed:', error);
    return res.status(502).json({ message: 'The AI provider could not be reached.' });
  }
};
