import request from 'supertest';
import app from '../src/app';

describe('GET /api/users', () => {
  it('returns all users by default', async () => {
    const res = await request(app).get('/api/users');
    console.log(res.body);
    expect(res.status).toBe(200);
    expect(res.body.users.length).toBeGreaterThan(0);
    expect(res.body.paging.totalResults).toBe(5);
  });
});