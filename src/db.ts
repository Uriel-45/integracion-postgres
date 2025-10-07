import { Pool } from 'pg';

export const pool = new Pool({
  host: process.env.PGHOST || 'localhost',
  user: process.env.PGUSER || 'testuser',
  password: process.env.PGPASSWORD || 'testpass',
  database: process.env.PGDATABASE || 'testdb',
  port: +(process.env.PGPORT || 5432),
});