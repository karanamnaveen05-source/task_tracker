// src/config/db.js
const mysql = require('mysql2/promise');
const pool = mysql.createPool({
  // host: process.env.DB_HOST || 'mysql',
  host: 'localhost',
  user: 'root',
  password: 'Naveen@1232',
  database: `next_wave_task`
});
module.exports = pool;

