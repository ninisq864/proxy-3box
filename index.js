const express = require('express');
const fetch = require('node-fetch');
const app = express();

app.get('/seg', async (req, res) => {
  const url = req.query.url;
  if (!url) return res.status(400).json({ error: 'url manquante' });
  try {
    const r = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36',
        'Referer': 'https://flyx-main.vercel.app/',
        'Origin': 'https://flyx-main.vercel.app',
        'Accept': 'video/MP2T, application/octet-stream, */*',
      }
    });
    const buf = await r.buffer();
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Content-Type', 'video/MP2T');
    res.send(buf);
  } catch(e) {
    res.status(500).json({ error: e.message });
  }
});

app.get('/key', async (req, res) => {
  const url = req.query.url;
  if (!url) return res.status(400).json({ error: 'url manquante' });
  try {
    const r = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36',
        'Referer': 'https://flyx-main.vercel.app/',
        'Origin': 'https://flyx-main.vercel.app',
      }
    });
    const buf = await r.buffer();
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Content-Type', 'application/octet-stream');
    res.send(buf);
  } catch(e) {
    res.status(500).json({ error: e.message });
  }
});

app.listen(process.env.PORT || 3000, () => console.log('Proxy running'));
