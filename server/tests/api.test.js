import { describe, it, expect } from 'vitest';
import request from 'supertest';
import app from '../server.js';

const user = {
  name: 'Test User',
  username: `t${Date.now().toString().slice(-6)}`, // 7 characters total
  email: `test_${Date.now()}@example.com`,
  password: 'Password@123',
};

const movie = {
  mediaId: 999999,
  mediaType: 'movie',
  mediaTitle: 'Test Movie',
  posterPath: '/test.jpg',
  rating: 5,
  comment: 'Great movie',
};

let cookie = '';
let reviewId = '';

describe('Cinnect API Tests', () => {
  it('1. health check works', async () => {
    const res = await request(app).get('/');
    expect(res.status).toBe(200);
  });

it('2. register a new user', async () => {
    const res = await request(app).post('/api/auth/register').send(user);
    expect(res.body.success).toBe(true);
  });

  it('3. login fails with wrong password', async () => {
    const res = await request(app).post('/api/auth/login').send({
      email: user.email,
      password: 'wrongpassword',
    });
    expect(res.body.success).toBe(false);
  });

  it('4. login works with correct password', async () => {
    const res = await request(app).post('/api/auth/login').send({
      email: user.email,
      password: user.password,
    });
    expect(res.body.success).toBe(true);
    cookie = res.headers['set-cookie'][0];
  });

  it('5. review fails with invalid rating', async () => {
    const res = await request(app)
      .post('/api/review/add-review')
      .set('Cookie', cookie)
      .send({ ...movie, rating: 10 });

    expect(res.status).toBe(400);
  });

it('6. add a valid review', async () => {
    const res = await request(app)
      .post('/api/review/add-review')
      .set('Cookie', cookie)
      .send(movie);

    expect(res.body.success).toBe(true);

    // grab the saved reviewId from your existing /my-reviews route
    const myReviews = await request(app)
      .get('/api/review/my-reviews')
      .set('Cookie', cookie);

     
  
    reviewId = myReviews.body.myReviewItems[0]?._id;
  });

  it('7. duplicate review is rejected', async () => {
    const res = await request(app)
      .post('/api/review/add-review')
      .set('Cookie', cookie)
      .send(movie);

    expect(res.body.success).toBe(false);
  });

  it('8. like and unlike a review', async () => {
    const likeRes = await request(app)
      .post('/api/review/like-review')
      .set('Cookie', cookie)
      .send({ reviewId });


    expect(likeRes.body.success).toBe(true);

    const unlikeRes = await request(app)
      .post('/api/review/like-review')
      .set('Cookie', cookie)
      .send({ reviewId });

    expect(unlikeRes.body.success).toBe(true);
  });
});