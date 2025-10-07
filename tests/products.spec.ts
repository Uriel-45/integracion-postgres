import { beforeAll, afterAll, describe, it, expect } from 'vitest';
import { pool } from '../src/db.js';
import { getProducts } from '../src/getProducts.js';
import { createProduct } from '../src/createProduct.js';

beforeAll(async () => {
  await pool.query('CREATE TABLE IF NOT EXISTS products(id SERIAL PRIMARY KEY, name VARCHAR(255))');
  await pool.query('TRUNCATE products');
});

afterAll(async () => {
  await pool.query('DROP TABLE IF EXISTS products');
  await pool.end();
});

describe('Products integration', () => {
  it('creates a product', async () => {
    const product = await createProduct('TestProduct');
    expect(product.name).toBe('TestProduct');
  });

  it('gets all products', async () => {
    await createProduct('AnotherProduct');
    const products = await getProducts();
    expect(products.length).toBeGreaterThanOrEqual(2);
  });

  it('gets product names correctly', async () => {
    const products = await getProducts();
    const names = products.map((p: any) => p.name);
    expect(names).toContain('TestProduct');
    expect(names).toContain('AnotherProduct');
  });
});