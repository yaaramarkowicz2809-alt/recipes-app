import { after, before, beforeEach } from 'node:test';
import mongoose from 'mongoose';

process.env.JWT_SECRET = 'test-secret';
const TEST_URI = process.env.MONGODB_TEST_URI || 'mongodb://127.0.0.1:27017/recipes-test';

const { app } = await import('../src/app.js');
const { connectDb } = await import('../src/config/db.js');

let server;
let baseUrl;

// Starts the real app on a free port with an empty test database before each test.
export function setupServer() {
  before(async () => {
    await connectDb(TEST_URI);
    server = app.listen(0);
    await new Promise((resolve) => server.once('listening', resolve));
    baseUrl = `http://127.0.0.1:${server.address().port}`;
  });
  beforeEach(async () => {
    await Promise.all(Object.values(mongoose.models).map((model) => model.deleteMany({})));
  });
  after(async () => {
    server.closeAllConnections();
    server.close();
    await mongoose.disconnect();
  });
}

// A tiny HTTP client that remembers its own auth cookie, like a browser.
export function createClient() {
  let cookie = '';
  async function request(method, path, body) {
    const res = await fetch(baseUrl + path, {
      method,
      headers: { 'Content-Type': 'application/json', cookie },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    const setCookie = res.headers.get('set-cookie');
    if (setCookie) cookie = setCookie.split(';')[0];
    const text = await res.text();
    return { status: res.status, body: text ? JSON.parse(text) : null, setCookie };
  }
  return {
    get: (path) => request('GET', path),
    post: (path, body) => request('POST', path, body),
    put: (path, body) => request('PUT', path, body),
    delete: (path) => request('DELETE', path),
  };
}

export async function registeredClient(name) {
  const client = createClient();
  const res = await client.post('/api/auth/register', {
    name,
    email: `${name}@example.com`,
    password: 'password123',
  });
  return Object.assign(client, { user: res.body });
}

export const sampleRecipe = {
  title: 'שקשוקה',
  description: 'ביצים ברוטב עגבניות חריף',
  category: 'מנה עיקרית',
  cuisine: 'ישראלי',
  prepMinutes: 30,
  ingredients: [
    { name: 'ביצים', quantity: 4, unit: 'יחידה' },
    { name: 'עגבניות', quantity: 0.5, unit: 'קילוגרם' },
  ],
  steps: ['לבשל את הרוטב', 'להוסיף ביצים ולכסות'],
};
