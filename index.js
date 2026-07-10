const express = require('express')
const mysql = require('mysql2/promise')

const app = express()
const port = 8000

let conn // ประกาศไว้นอกฟังก์ชัน เพื่อให้ route อื่นเรียกใช้ได้ด้วย

async function initMySQL() {
  conn = await mysql.createConnection({    // เอา const ออก ใช้ conn ตัวข้างนอกแทน
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME
  });
  console.log('✅ Connected to MySQL');

  await conn.query(`
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) NOT NULL
    )
  `);
  console.log('✅ Table "users" ready');
}

app.get('/hello-world', (req, res) => {
  res.send('hello world')
})

app.get('/', (req, res) => {
  res.send('hello world test')
})

app.get('/users', async (req, res) => {
  const [results] = await conn.query('SELECT * FROM users')
  res.json(results)
})

app.listen(port, async () => {
  await initMySQL()
  console.log(`Server running at http://localhost:${port}/`)
})