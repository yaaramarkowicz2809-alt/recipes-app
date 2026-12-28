import { Comment } from '../models/Comment.js';
import { Recipe } from '../models/Recipe.js';
import { Review } from '../models/Review.js';

const PAGE_SIZE = 12;

// _id breaks ties, so a recipe never repeats or disappears between pages.
const SORTS = {
  newest: { createdAt: -1, _id: -1 },
  rating: { averageRating: -1, reviewCount: -1, _id: -1 },
  quickest: { prepMinutes: 1, _id: -1 },
};
export const SORT_NAMES = Object.keys(SORTS);

const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function buildFilter({ q, category, cuisine, maxMinutes, author }) {
  const filter = {};
  if (q) {
    const pattern = new RegExp(escapeRegex(q), 'i');
    filter.$or = [{ title: pattern }, { 'ingredients.name': pattern }];
  }
  if (category) filter.category = category;
  if (cuisine) filter.cuisine = cuisine;
  if (maxMinutes) filter.prepMinutes = { $lte: maxMinutes };
  if (author) filter.authorId = author;
  return filter;
}

export async function listRecipes(req, res) {
  const { sort = 'newest', page = 1, ...query } = req.valid;
  const filter = buildFilter(query);
  const [recipes, total] = await Promise.all([
    Recipe.find(filter)
      .select('-ingredients -steps')
      .sort(SORTS[sort])
      .skip((page - 1) * PAGE_SIZE)
      .limit(PAGE_SIZE)
      .populate('authorId', 'name'),
    Recipe.countDocuments(filter),
  ]);
  res.json({ recipes, total, page, pages: Math.max(1, Math.ceil(total / PAGE_SIZE)) });
}

export async function getRecipe(req, res) {
  res.json(await req.doc.populate('authorId', 'name'));
}

export async function createRecipe(req, res) {
  const recipe = await Recipe.create({ ...req.valid, authorId: req.user._id });
  res.status(201).json(await recipe.populate('authorId', 'name'));
}

export async function updateRecipe(req, res) {
  req.doc.set(req.valid);
  await req.doc.save();
  res.json(await req.doc.populate('authorId', 'name'));
}

export async function deleteRecipe(req, res) {
  const recipeId = req.doc._id;
  await req.doc.deleteOne();
  await Promise.all([Review.deleteMany({ recipeId }), Comment.deleteMany({ recipeId })]);
  res.status(204).end();
}
