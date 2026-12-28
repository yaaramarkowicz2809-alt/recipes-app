import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { registeredClient, sampleRecipe, setupServer } from './helpers.js';

setupServer();

async function recipeByDana() {
  const dana = await registeredClient('dana');
  const { body } = await dana.post('/api/recipes', sampleRecipe);
  return { dana, path: `/api/recipes/${body._id}` };
}

describe('reviews', () => {
  it('keeps the average in step with every change', async () => {
    const { path } = await recipeByDana();
    const noa = await registeredClient('noa');
    const omer = await registeredClient('omer');
    const rating = async () => {
      const { body } = await noa.get(path);
      return [body.averageRating, body.reviewCount];
    };

    const review = await noa.post(`${path}/reviews`, { rating: 5, text: 'מעולה' });
    assert.equal(review.status, 201);
    await omer.post(`${path}/reviews`, { rating: 2 });
    assert.deepEqual(await rating(), [3.5, 2]);

    await noa.put(`/api/reviews/${review.body._id}`, { rating: 4, text: '' });
    assert.deepEqual(await rating(), [3, 2]);

    await noa.delete(`/api/reviews/${review.body._id}`);
    assert.deepEqual(await rating(), [2, 1]);
  });

  it('allows one review per user and none by the author', async () => {
    const { dana, path } = await recipeByDana();
    const noa = await registeredClient('noa');
    assert.equal((await dana.post(`${path}/reviews`, { rating: 5 })).status, 403);
    assert.equal((await noa.post(`${path}/reviews`, { rating: 6 })).status, 400);
    assert.equal((await noa.post(`${path}/reviews`, { rating: 5 })).status, 201);
    assert.equal((await noa.post(`${path}/reviews`, { rating: 1 })).status, 409);
  });

  it('cannot be changed by someone else', async () => {
    const { dana, path } = await recipeByDana();
    const noa = await registeredClient('noa');
    const { body } = await noa.post(`${path}/reviews`, { rating: 1 });
    assert.equal((await dana.put(`/api/reviews/${body._id}`, { rating: 5 })).status, 403);
    assert.equal((await dana.delete(`/api/reviews/${body._id}`)).status, 403);
  });
});

describe('comments', () => {
  it('adds, edits and deletes only your own', async () => {
    const { dana, path } = await recipeByDana();
    const noa = await registeredClient('noa');
    const { body } = await noa.post(`${path}/comments`, { text: 'אפשר בלי חריף?' });
    assert.equal(body.userId.name, 'noa');
    const commentPath = `/api/comments/${body._id}`;

    assert.equal((await dana.put(commentPath, { text: 'שינוי' })).status, 403);
    assert.equal((await noa.put(commentPath, { text: '  ' })).status, 400);
    assert.equal((await noa.put(commentPath, { text: 'עודכן' })).body.text, 'עודכן');
    assert.equal((await noa.delete(commentPath)).status, 204);
    assert.deepEqual((await noa.get(`${path}/comments`)).body, []);
  });

  it('is removed together with its recipe', async () => {
    const { dana, path } = await recipeByDana();
    const noa = await registeredClient('noa');
    const comment = await noa.post(`${path}/comments`, { text: 'תודה' });
    const review = await noa.post(`${path}/reviews`, { rating: 5 });
    await dana.delete(path);
    assert.equal((await noa.delete(`/api/comments/${comment.body._id}`)).status, 404);
    assert.equal((await noa.delete(`/api/reviews/${review.body._id}`)).status, 404);
  });
});
