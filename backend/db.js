// db.js
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbFile = path.join(__dirname, 'logs.sqlite3');
const db = new sqlite3.Database(dbFile);

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    type TEXT,
    student TEXT,
    role TEXT,
    module TEXT,
    topic TEXT,
    pdfOpened INTEGER,
    imgOpened INTEGER,
    linkOpened INTEGER,
    duration INTEGER,
    time TEXT,
    raw JSON
  )`);
});

function insertLog(log) {
  const stmt = db.prepare(`INSERT INTO logs 
    (type, student, role, module, topic, pdfOpened, imgOpened, linkOpened, duration, time, raw)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`);

  stmt.run(
    log.type || null,
    log.student || null,
    log.role || null,
    log.module || null,
    log.topic || null,
    log.pdfOpened || 0,
    log.imgOpened || 0,
    log.linkOpened || 0,
    log.duration || null,
    log.time || new Date().toISOString(),
    JSON.stringify(log || {})
  );
  stmt.finalize();
}

function getLogs(filter, cb) {
  // filter: { student, module, type, since, until }
  let sql = 'SELECT * FROM logs';
  const clauses = [];
  const params = [];

  if (filter) {
    if (filter.student) { clauses.push('student LIKE ?'); params.push(`%${filter.student}%`); }
    if (filter.module) { clauses.push('module LIKE ?'); params.push(`%${filter.module}%`); }
    if (filter.type) { clauses.push('type = ?'); params.push(filter.type); }
    if (filter.since) { clauses.push('time >= ?'); params.push(filter.since); }
    if (filter.until) { clauses.push('time <= ?'); params.push(filter.until); }
  }

  if (clauses.length) sql += ' WHERE ' + clauses.join(' AND ');
  sql += ' ORDER BY id DESC LIMIT 1000';

  db.all(sql, params, (err, rows) => {
    cb(err, rows);
  });
}

module.exports = { db, insertLog, getLogs };
