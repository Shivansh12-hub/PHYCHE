const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 5173;

app.use(express.json({ limit: '1mb' }));
app.use(require('cors')());

const publicDir = path.join(__dirname);
app.use(express.static(publicDir));

app.get('/api/frames', (req, res) => {
  const imagesDir = path.join(__dirname, 'images');
  fs.readdir(imagesDir, (err, files) => {
    if (err) return res.status(500).json({ error: 'Unable to read images directory' });
    const frames = files.filter(f => /\.(png|jpg|jpeg|webp)$/i.test(f)).sort();
    res.json({ count: frames.length, frames });
  });
});

const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
const contactsFile = path.join(dataDir, 'contacts.json');

app.post('/api/contact', (req, res) => {
  const body = req.body || {};
  if (!body.name || !body.email) return res.status(400).json({ error: 'name and email required' });
  const entry = Object.assign({}, body, { receivedAt: new Date().toISOString() });

  fs.readFile(contactsFile, 'utf8', (err, data) => {
    let arr = [];
    if (!err) {
      try { arr = JSON.parse(data) || []; } catch (e) { arr = []; }
    }
    arr.push(entry);
    fs.writeFile(contactsFile, JSON.stringify(arr, null, 2), (err2) => {
      if (err2) return res.status(500).json({ error: 'failed to save contact' });
      res.json({ ok: true });
    });
  });
});

// fallback to index.html for SPA
app.get('*', (req, res) => {
  res.sendFile(path.join(publicDir, 'index.html'));
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
