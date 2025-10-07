import { pool } from './db.js';

export async function createProduct(name: string) {
  const result = await pool.query(
    'INSERT INTO products(name) VALUES($1) RETURNING *',
    [name]
  );
  return result.rows[0];
}