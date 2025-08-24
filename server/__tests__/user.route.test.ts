import request from 'supertest';
import app from '../src/app';

// Tests for the GET users/api route
describe('GET /api/users', () => {
  // Test to return all users
  it('returns all users by default', async () => {
    const res = await request(app).get('/api/users');
    // status code
    expect(res.status).toBe(200);

    // non empty users array
    expect(res.body.users.length).toBeGreaterThan(0);

    // total results should match the length of users array
    expect(res.body.paging.totalResults).toBe(5);
  });

  // Test to check pagination with size and page parameters
  it('returns paginated response with proper size and page', async () => {
    const res = await request(app).get('/api/users?size=2&page=2');
    // status code
    expect(res.status).toBe(200);

    // users array length should be less than or equal to size
    expect(res.body.users.length).toBeLessThanOrEqual(2);

    // total results should still be 5
    expect(res.body.paging.totalResults).toBe(5);
    
    // Previous page should exist
    expect(res.body.paging.previous).toBeDefined();
    
    // Next page exists if there are more results
    if (2 * 2 < 5) { // page * size < totalResults
      expect(res.body.paging.next).toBeDefined();
    } else {
      expect(res.body.paging.next).toBeUndefined();
    }
  });


});