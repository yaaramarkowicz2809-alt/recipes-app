// Demo content.
//   npm run seed       fills an empty database
//   npm run seed:more  adds only the newer recipes to a database that is already in use
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { connectDb } from './config/db.js';
import { MONGODB_URI } from './config/env.js';
import { updateRecipeRating } from './controllers/reviewController.js';
import { moreRecipes, recipes } from './demoRecipes.js';
import { Comment } from './models/Comment.js';
import { Recipe } from './models/Recipe.js';
import { Review } from './models/Review.js';
import { User } from './models/User.js';

const DEMO_PASSWORD = 'demo1234';
const DEMO_USERS = [
  { name: 'מאיה', email: 'maya@example.com' },
  { name: 'עמית', email: 'amit@example.com' },
];

async function findOrCreateUser({ name, email }) {
  const user = await User.findOne({ email });
  return user ?? User.create({ name, email, passwordHash: await bcrypt.hash(DEMO_PASSWORD, 10) });
}

// A null rating leaves the recipe without reviews.
async function addRecipe(values, author, reviewer, rating) {
  const recipe = await Recipe.create({ ...values, authorId: author._id });
  if (rating) {
    await Review.create({ recipeId: recipe._id, userId: reviewer._id, rating, text: 'הכנתי ויצא טעים.' });
    await updateRecipeRating(recipe._id);
  }
  return recipe;
}

async function addRecipes(list, ratings) {
  const [maya, amit] = [await findOrCreateUser(DEMO_USERS[0]), await findOrCreateUser(DEMO_USERS[1])];
  let added = 0;
  for (const [i, values] of list.entries()) {
    if (await Recipe.exists({ title: values.title })) continue;
    const [author, reviewer] = i % 2 ? [amit, maya] : [maya, amit];
    const recipe = await addRecipe(values, author, reviewer, ratings[i]);
    if (values.title === 'שקשוקה') {
      await Comment.create({ recipeId: recipe._id, userId: amit._id, text: 'אפשר להכין את הרוטב יום מראש?' });
    }
    added += 1;
  }
  return added;
}

const onlyMore = process.argv.includes('--more');

await connectDb(MONGODB_URI);
try {
  if (!onlyMore && (await User.exists({}))) {
    console.log('The database already has users, so nothing was added. To add the newer recipes, run: npm run seed:more');
  } else {
    let added = onlyMore ? 0 : await addRecipes(recipes, [5, 4, 5, null, 5, 3]);
    added += await addRecipes(moreRecipes, [4, 5, 5, 4, null, 5]);
    console.log(`Added ${added} recipes. Log in as maya@example.com or amit@example.com, password ${DEMO_PASSWORD}`);
  }
} finally {
  await mongoose.disconnect();
}
