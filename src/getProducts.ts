import { pool } from './db.js';

export async function getProducts() {
  const { rows } = await pool.query('SELECT * FROM products');
  return rows;
}