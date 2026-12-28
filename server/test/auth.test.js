import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createClient, registeredClient, setupServer } from './helpers.js';

setupServer();

const dana = { name: 'Dana', email: 'Dana@Example.com', password: 'password123' };

describe('auth', () => {
  it('registers, sets an httpOnly cookie and never returns the hash', async () => {
    const client = createClient();
    const res = await client.post('/api/auth/register', dana);
    assert.equal(res.status, 201);
    assert.match(res.setCookie, /HttpOnly/);
    assert.deepEqual(Object.keys(res.body).sort(), ['_id', 'email', 'name']);
    assert.equal(res.body.email, 'dana@example.com');
    assert.equal((await client.get('/api/auth/me')).body.name, 'Dana');
  });

  it('rejects invalid fields with a message for each one', async () => {
    const res = await createClient().post('/api/auth/register', { name: 'x', email: 'nope', password: '123' });
    assert.equal(res.status, 400);
    assert.deepEqual(Object.keys(res.body.fields).sort(), ['email', 'name', 'password']);
  });

  it('rejects a duplicate email', async () => {
    await createClient().post('/api/auth/register', dana);
    const res = await createClient().post('/api/auth/register', { ...dana, email: 'dana@example.com' });
    assert.equal(res.status, 409);
    assert.ok(res.body.fields.email);
  });

  it('logs in with the right password only', async () => {
    await createClient().post('/api/auth/register', dana);
    const client = createClient();
    assert.equal((await client.post('/api/auth/login', { ...dana, password: 'wrong-pass' })).status, 401);
    assert.equal((await client.post('/api/auth/login', { ...dana, password: { $ne: '' } })).status, 400);
    assert.equal((await client.post('/api/auth/login', dana)).status, 200);
  });

  it('logs out', async () => {
    const client = await registeredClient('dana');
    assert.equal((await client.post('/api/auth/logout')).status, 204);
    assert.equal((await client.get('/api/auth/me')).status, 401);
  });
});
