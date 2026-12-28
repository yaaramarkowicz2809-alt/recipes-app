import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createClient, registeredClient, sampleRecipe, setupServer } from './helpers.js';

setupServer();

const titles = (res) => res.body.recipes.map((recipe) => recipe.title);

describe('recipes', () => {
  it('requires login to create', async () => {
    assert.equal((await createClient().post('/api/recipes', sampleRecipe)).status, 401);
  });

  it('creates, reads, updates and deletes', async () => {
    const dana = await registeredClient('dana');
    const created = await dana.post('/api/recipes', sampleRecipe);
    assert.equal(created.status, 201);
    assert.equal(created.body.authorId.name, 'dana');
    const path = `/api/recipes/${created.body._id}`;

    const updated = await dana.put(path, { ...sampleRecipe, title: 'שקשוקה ירוקה', steps: ['שלב אחד'] });
    assert.equal(updated.status, 200);
    const read = await createClient().get(path);
    assert.equal(read.body.title, 'שקשוקה ירוקה');
    assert.deepEqual(read.body.steps, ['שלב אחד']);

    assert.equal((await dana.delete(path)).status, 204);
    assert.equal((await dana.get(path)).status, 404);
  });

  it('points at the exact invalid field', async () => {
    const dana = await registeredClient('dana');
    const res = await dana.post('/api/recipes', {
      ...sampleRecipe,
      title: ' ',
      category: 'לא קיים',
      prepMinutes: 0,
      ingredients: [{ name: 'מלח', quantity: -1, unit: 'קורט' }],
      steps: [],
    });
    assert.equal(res.status, 400);
    assert.deepEqual(Object.keys(res.body.fields).sort(), [
      'category', 'ingredients[0].quantity', 'prepMinutes', 'steps', 'title',
    ]);
  });

  it('ignores fields the client must not set', async () => {
    const dana = await registeredClient('dana');
    const noa = await registeredClient('noa');
    const res = await dana.post('/api/recipes', { ...sampleRecipe, averageRating: 5, authorId: noa.user._id });
    assert.equal(res.body.averageRating, 0);
    assert.equal(res.body.authorId.name, 'dana');
  });

  it('lets only the author edit or delete', async () => {
    const dana = await registeredClient('dana');
    const noa = await registeredClient('noa');
    const { body } = await dana.post('/api/recipes', sampleRecipe);
    assert.equal((await noa.put(`/api/recipes/${body._id}`, sampleRecipe)).status, 403);
    assert.equal((await noa.delete(`/api/recipes/${body._id}`)).status, 403);
  });

  it('answers 404 for a malformed id', async () => {
    assert.equal((await createClient().get('/api/recipes/abc')).status, 404);
  });

  it('combines filters and sorts', async () => {
    const dana = await registeredClient('dana');
    const noa = await registeredClient('noa');
    await dana.post('/api/recipes', sampleRecipe);
    await dana.post('/api/recipes', { ...sampleRecipe, title: 'פסטה', cuisine: 'איטלקי', prepMinutes: 15 });
    await noa.post('/api/recipes', { ...sampleRecipe, title: 'עוגה', category: 'קינוח', prepMinutes: 60 });

    const list = (params) => dana.get(`/api/recipes?${new URLSearchParams(params)}`);
    assert.deepEqual(titles(await list({})), ['עוגה', 'פסטה', 'שקשוקה']);
    assert.deepEqual(titles(await list({ sort: 'quickest' })), ['פסטה', 'שקשוקה', 'עוגה']);
    assert.deepEqual(titles(await list({ category: 'מנה עיקרית', maxMinutes: 20 })), ['פסטה']);
    assert.deepEqual(titles(await list({ q: 'שקשו' })), ['שקשוקה']);
    assert.equal((await list({ q: 'ביצים' })).body.total, 3);
    assert.equal((await list({ q: '.*' })).body.total, 0);
    assert.deepEqual(titles(await list({ author: noa.user._id })), ['עוגה']);
    assert.equal((await list({ sort: 'nope' })).status, 400);
  });

  it('splits long lists into pages', async () => {
    const dana = await registeredClient('dana');
    for (let i = 0; i < 13; i++) await dana.post('/api/recipes', sampleRecipe);
    const second = await dana.get('/api/recipes?page=2');
    assert.equal(second.body.pages, 2);
    assert.equal(second.body.recipes.length, 1);
  });
});
