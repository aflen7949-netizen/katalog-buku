// lib/db.js - koneksi ke database MySQL (dipakai bersama oleh semua halaman)
import mysql from "mysql2/promise";

const pool =
  globalThis.pool ??
  mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
  });

globalThis.pool = pool;

export default pool;