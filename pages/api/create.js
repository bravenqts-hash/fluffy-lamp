export default async function handler(req, res) {
  // Allow GET so you can quickly verify the route is mounted (prevents 404).
  if (req.method === 'GET') {
    return res.status(200).json({ ok: true, message: '/api/create is mounted (pages router).' });
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', ['GET', 'POST']);
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  try {
    const { prompt } = req.body || {};

    if (!prompt || typeof prompt !== 'string' || !prompt.trim()) {
      return res.status(400).json({ error: 'prompt is required in the request body' });
    }

    // TODO: Replace this placeholder logic with your generation/minting logic.
    const token_id = Date.now().toString();
    const content = `Generated myth for prompt: ${prompt.trim()}`;
    const status = 'created';

    // If you produce an image, return a stable URL (preferred). Set to null if none.
    const image_url = null;

    return res.status(200).json({ token_id, content, status, image_url });
  } catch (err) {
    console.error('/api/create error:', err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}