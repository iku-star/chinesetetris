// Example Express proxy for custom TTS routing.
// npm i express node-fetch
import express from "express";
import fetch from "node-fetch";
const app = express();
app.use(express.json({ limit: "1mb" }));

app.post('/tts', async (req, res) => {
  const { text, kind, voice, model } = req.body || {};
  // Replace this block with your preferred provider call.
  const providerRes = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voice}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'xi-api-key': process.env.ELEVENLABS_API_KEY,
      'Accept': 'audio/mpeg'
    },
    body: JSON.stringify({ text, model_id: model || 'eleven_multilingual_v2' })
  });
  if (!providerRes.ok) {
    const body = await providerRes.text();
    return res.status(providerRes.status).send(body);
  }
  res.setHeader('Content-Type', providerRes.headers.get('content-type') || 'audio/mpeg');
  providerRes.body.pipe(res);
});

app.listen(3000, () => console.log('TTS proxy on http://localhost:3000'));
