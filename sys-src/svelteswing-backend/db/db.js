import mysql from 'mysql2';
import dotenv from 'dotenv';

// Load .env from the parent directory
dotenv.config({ path: '../.env' });

const connection = mysql.createConnection({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

connection.connect((err) => {
  if (err) {
    console.error("Error connecting to database:", err);
    return;
  }
});

export { connection };
