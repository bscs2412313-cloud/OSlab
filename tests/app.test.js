const request = require('supertest');
const app = require('../server');

describe('KariyanaMart MVC Routes & API', () => {
  test('GET / should return 200 OK', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.text).toContain('KariyanaMart');
  });

  test('GET /products should render catalog', async () => {
    const res = await request(app).get('/products');
    expect(res.statusCode).toBe(200);
    expect(res.text).toContain('Store Catalog');
  });

  test('GET /dashboard should render admin panel', async () => {
    const res = await request(app).get('/dashboard');
    expect(res.statusCode).toBe(200);
    expect(res.text).toContain('Admin Dashboard');
  });

  test('GET /api/health should return OK status', async () => {
    const res = await request(app).get('/api/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('OK');
  });

  test('GET /api/products should return array of products', async () => {
    const res = await request(app).get('/api/products');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });
});
