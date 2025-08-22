const express = require('express');
const cors = require('cors');
const pool = require('./database');
const mysql = require('mysql2/promise');
const app = express();
const PORT = process.env.API_PORT || 300
const sqlpool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT,
  connectionLimit: 10
});
DB_HOST=localhost
DB_USER=root
DB_NAME=HAKOSOK
DB_PORT=3306
API_PORT=3000

module.exports = pool;
require('dotenv').config();

app.use(cors());
app.use(express.json());

// gyro取得
app.get('/api/gyro', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 100;
    const [rows] = await pool.execute(
      'SELECT * FROM sensor_gyro ORDER BY time DESC LIMIT ?',
      [limit]
    );
    res.json({ success: true, data: rows });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// gyro 送信
app.post('/api/gyro', async (req, res) => {
  try {
    const { name, data, time = new Date() } = req.body;
    if (!name || data === undefined) {
      return res.status(400).json({ success: false, error: 'name と data は必須です' });
    }
    
    const [result] = await pool.execute(
      'INSERT INTO sensor_gyro (name, data, time) VALUES (?, ?, ?)',
      [name, data, time]
    );
    res.status(201).json({ 
      success: true, 
      message: 'gyro送信成功',
      id: result.insertId 
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// weight 取得
app.get('/api/weight', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 100;
    const [rows] = await pool.execute(
      'SELECT * FROM sensor_weight ORDER BY time DESC LIMIT ?',
      [limit]
    );
    res.json({ success: true, data: rows });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// weight 送信
app.post('/api/weight', async (req, res) => {
  try {
    const { name, data, time = new Date() } = req.body;
    if (!name || data === undefined) {
      return res.status(400).json({ success: false, error: 'name と data は必須です' });
    }
    
    const [result] = await pool.execute(
      'INSERT INTO sensor_weight (name, data, time) VALUES (?, ?, ?)',
      [name, data, time]
    );
    res.status(201).json({ 
      success: true, 
      message: 'weight送信成功',
      id: result.insertId 
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// human 取得
app.get('/api/human', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 100;
    const [rows] = await pool.execute(
      'SELECT * FROM sensor_human ORDER BY time DESC LIMIT ?',
      [limit]
    );
    res.json({ success: true, data: rows });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// human 送信
app.post('/api/human', async (req, res) => {
  try {
    const { name, data, time = new Date() } = req.body;
    if (!name || data === undefined) {
      return res.status(400).json({ success: false, error: 'name と data は必須です' });
    }
    
    const [result] = await pool.execute(
      'INSERT INTO sensor_human (name, data, time) VALUES (?, ?, ?)',
      [name, data, time]
    );
    res.status(201).json({ 
      success: true, 
      message: 'human送信成功',
      id: result.insertId 
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// num 取得
app.get('/api/threshold', async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM num ORDER BY id');
    res.json({ success: true, data: rows });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// num 送信
app.post('/api/threshold', async (req, res) => {
  try {
    const { name, data } = req.body;
    if (!name || data === undefined) {
      return res.status(400).json({ success: false, error: 'name と data は必須です' });
    }
    
    const [result] = await pool.execute(
      'INSERT INTO num (name, data) VALUES (?, ?)',
      [name, data]
    );
    res.status(201).json({ 
      success: true, 
      message: 'num送信成功',
      id: result.insertId 
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

