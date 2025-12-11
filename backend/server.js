require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const sqlite3 = require('sqlite3').verbose();
const axios = require('axios');
const path = require('path');
const fs = require('fs');

// ---------------------
// CONFIG
// ---------------------
const app = express();
const PORT = process.env.PORT || 4000;
const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || '';
const TELEGRAM_CHAT_ID = process.env.LOG_CHAT_ID || '';

// ---------------------
// MIDDLEWARE
// ---------------------
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve frontend build if exists
const BUILD_DIR = path.join(__dirname, 'frontend', 'build');
if (fs.existsSync(BUILD_DIR)) {
  app.use(express.static(BUILD_DIR));
}

// ---------------------
// DATABASE (SQLite)
// ---------------------
const DB_PATH = path.join(__dirname, 'logs.db');
const db = new sqlite3.Database(DB_PATH, (err) => {
  if (err) {
    console.error('SQLite bağlanamadı:', err.message);
    process.exit(1);
  }
  console.log('SQLite bağlı:', DB_PATH);
});

// Create tables
db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      type TEXT,
      student TEXT,
      module TEXT,
      topic TEXT,
      pdfOpened INTEGER,
      imgOpened INTEGER,
      linkOpened INTEGER,
      duration INTEGER,
      time TEXT
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS topic_codes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      code TEXT UNIQUE,
      title TEXT,
      link TEXT
  )`);
});

// ---------------------
// HELPERS
// ---------------------
function escapeHtml(str) {
  return str ? String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;') : '';
}

function sendTelegram(text) {
  if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
    console.warn('Telegram token veya chat id ayarlı değil, gönderim atlandı.');
    return Promise.resolve();
  }
  return axios.post(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
    chat_id: TELEGRAM_CHAT_ID,
    text: text,
    parse_mode: 'HTML',
    disable_web_page_preview: true
  }).catch(err => console.error('Telegram gönderim hatası:', err.response?.data || err.message));
}

function saveLogToDB(log, cb) {
  const stmt = db.prepare(`INSERT INTO logs (type,student,module,topic,pdfOpened,imgOpened,linkOpened,duration,time) VALUES (?,?,?,?,?,?,?,?,?)`);
  stmt.run(
    log.type || '', log.student || '', log.module || '', log.topic || '',
    log.pdfOpened ? 1 : 0, log.imgOpened ? 1 : 0, log.linkOpened ? 1 : 0,
    log.duration || 0, log.time || new Date().toISOString(),
    function (err) { stmt.finalize(); if (cb) cb(err, this.lastID); else if (err) console.error('DB insert hatası:', err.message); }
  );
}

function formatMessage(log) {
  const user = escapeHtml(log.student || 'Bilinmiyor');
  const time = new Date(log.time || new Date().toISOString()).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });

  switch (log.type) {
    case 'panel_open':
      return `🟢 <b>Panel Açıldı</b>
👤 Öğrenci: ${user}
⏰ Saat: ${time}`;
    case 'module_open':
      return `🔵 <b>Modül Açıldı</b>
👤 Öğrenci: ${user}
📚 Modül: ${escapeHtml(log.module || '-') }
⏰ Saat: ${time}`;
    case 'topic_open':
      return `🟡 <b>Konu Açıldı</b>
👤 Öğrenci: ${user}
📚 Modül: ${escapeHtml(log.module || '-') }
📖 Konu: ${escapeHtml(log.topic || '-') }
⏰ Saat: ${time}`;
    case 'topic_close':
      return `🔴 <b>Konu Kapatıldı</b>
👤 Öğrenci: ${user}
📚 Modül: ${escapeHtml(log.module || '-') }
📖 Konu: ${escapeHtml(log.topic || '-') }
⏰ Saat: ${time}`;
    case 'module_add':
      return `🟣 <b>Modül Eklendi</b>
👤 Öğrenci: ${user}
📚 Modül: ${escapeHtml(log.module || '-') }
⏰ Saat: ${time}`;
    case 'topic_add':
      return `🟠 <b>Konu Eklendi</b>
👤 Öğrenci: ${user}
📚 Modül: ${escapeHtml(log.module || '-') }
📖 Konu: ${escapeHtml(log.topic || '-') }
⏰ Saat: ${time}`;
    default:
      return `ℹ️ <b>Log</b>
👤 ${user}
📌 ${escapeHtml(JSON.stringify(log).slice(0, 500)) }
⏰ Saat: ${time}`;
  }
}

// ---------------------
// ROUTES - LOGS
// ---------------------
app.get('/', (req, res) => res.send('ZB Logs Backend çalışıyor'));

app.get('/api/logs', (req, res) => {
  const limit = parseInt(req.query.limit) || 50;
  db.all(`SELECT * FROM logs ORDER BY id DESC LIMIT ?`, [limit], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.post('/api/logs', (req, res) => {
  const log = req.body || {};
  log.time = log.time || new Date().toISOString();
  saveLogToDB(log, (err, id) => {
    if (err) return res.status(500).json({ ok: false, error: 'DB error' });
    try { sendTelegram(formatMessage(log)); } catch (e) { console.error('Mesaj format hatası:', e); }
    res.json({ ok: true, id });
  });
});

app.delete('/api/logs', (req, res) => {
  db.run(`DELETE FROM logs`, function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ ok: true, deleted: this.changes });
  });
});

// ---------------------
// ROUTES - TOPIC CODES
// ---------------------

// List all
app.get('/api/topic-codes', (req, res) => {
  db.all(`SELECT * FROM topic_codes ORDER BY id DESC`, [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// Create or update (upsert)
app.post('/api/topic-codes', (req, res) => {
  const { code, title, link } = req.body;
  if (!code || !link) return res.status(400).json({ error: 'Eksik parametre' });

  const upsert = `INSERT INTO topic_codes (code, title, link) VALUES (?,?,?) ON CONFLICT(code) DO UPDATE SET title=excluded.title, link=excluded.link`;
  db.run(upsert, [code, title || '', link], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ ok: true, id: this.lastID });
  });
});

// Get by code
app.get('/api/topic-codes/:code', (req, res) => {
  const code = req.params.code;
  db.get(`SELECT * FROM topic_codes WHERE code = ?`, [code], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!row) return res.status(404).json({ error: 'Kod bulunamadı.' });
    res.json(row);
  });
});

// Delete by code
app.delete('/api/topic-codes/:code', (req, res) => {
  const code = req.params.code;
  db.run(`DELETE FROM topic_codes WHERE code = ?`, [code], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ ok: true, deleted: this.changes });
  });
});

// ---------------------
// STATIC - serve frontend build fallback
// ---------------------
if (fs.existsSync(BUILD_DIR)) {
  app.get('*', (req, res) => {
    res.sendFile(path.join(BUILD_DIR, 'index.html'));
  });
}

// ---------------------
// START SERVER
// ---------------------
app.listen(PORT, () => console.log(`ZB logs backend listening on ${PORT}`));
