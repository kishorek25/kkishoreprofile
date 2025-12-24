const express = require('express');
const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');

const PORT = process.env.PORT || 4000;
const DB_HOST = process.env.DB_HOST || '127.0.0.1';
const DB_PORT = process.env.DB_PORT ? Number(process.env.DB_PORT) : 3306;
const DB_USER = process.env.DB_USER || 'root';
const DB_PASS = process.env.DB_PASS || '';
const DB_NAME = process.env.DB_NAME || 'portfolio_db';

const profileFile = path.join(__dirname, 'profile.json');

const app = express();
app.use(express.json());

app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});

let pool;

async function initDb() {
  pool = await mysql.createPool({
    host: DB_HOST,
    port: DB_PORT,
    user: DB_USER,
    password: DB_PASS,
    waitForConnections: true,
    connectionLimit: 5,
    queueLimit: 0,
    multipleStatements: false
  });

  // Create database if not exists and ensure table
  const conn = await pool.getConnection();
  try {
    await conn.query(`CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\``);
    await conn.query(`USE \`${DB_NAME}\``);
    // Use JSON if supported otherwise TEXT
    await conn.query(`CREATE TABLE IF NOT EXISTS profile (id INT PRIMARY KEY AUTO_INCREMENT, data JSON)`);

    const [rows] = await conn.query('SELECT COUNT(*) as cnt FROM profile');
    if (rows[0].cnt === 0) {
      const profile = fs.readFileSync(profileFile, 'utf8');
      await conn.query('INSERT INTO profile (data) VALUES (?)', [profile]);
      console.log('Seeded profile data into database');
    }
  } finally {
    conn.release();
  }
}

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

app.get('/api/profile', async (req, res) => {
  try {
    const conn = await pool.getConnection();
    try {
      await conn.query(`USE \`${DB_NAME}\``);
      const [rows] = await conn.query('SELECT data FROM profile ORDER BY id DESC LIMIT 1');
      if (!rows || rows.length === 0) return res.status(404).json({ error: 'No profile found' });
      const data = rows[0].data;
      res.json(data);
    } finally {
      conn.release();
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
});

app.post('/api/profile', async (req, res) => {
  const newData = req.body;
  if (!newData) return res.status(400).json({ error: 'Missing JSON body' });
  try {
    const conn = await pool.getConnection();
    try {
      await conn.query(`USE \`${DB_NAME}\``);
      const [result] = await conn.query('INSERT INTO profile (data) VALUES (?)', [JSON.stringify(newData)]);
      res.json({ id: result.insertId });
    } finally {
      conn.release();
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
});

initDb()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Backend running on http://localhost:${PORT} — connected to ${DB_USER}@${DB_HOST}:${DB_PORT}/${DB_NAME}`);
    });
  })
  .catch((err) => {
    console.error('Failed initializing database', err);
    process.exit(1);
  });
