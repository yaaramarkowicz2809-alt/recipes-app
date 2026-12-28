import { Recipe } from '../models/Recipe.js';
import { Review } from '../models/Review.js';
import { HttpError } from '../utils/httpError.js';

// Recalculates from all reviews rather than adjusting the old average, so it cannot drift.
export async function updateRecipeRating(recipeId) {
  const [stats] = await Review.aggregate([
    { $match: { recipeId } },
    { $group: { _id: null, average: { $avg: '$rating' }, count: { $sum: 1 } } },
  ]);
  await Recipe.updateOne(
    { _id: recipeId },
    { averageRating: Math.round((stats?.average ?? 0) * 10) / 10, reviewCount: stats?.count ?? 0 },
    { timestamps: false },
  );
}

export async function listReviews(req, res) {
  res.json(
    await Review.find({ recipeId: req.doc._id }).sort({ createdAt: -1 }).populate('userId', 'name'),
  );
}

export async function createReview(req, res) {
  const recipe = req.doc;
  if (recipe.authorId.equals(req.user._id)) {
    throw new HttpError(403, 'אי אפשר לדרג מתכון שלך');
  }
  let review;
  try {
    review = await Review.create({ ...req.valid, recipeId: recipe._id, userId: req.user._id });
  } catch (err) {
    if (err.code === 11000) throw new HttpError(409, 'כבר כתבת ביקורת על המתכון הזה');
    throw err;
  }
  await updateRecipeRating(recipe._id);
  res.status(201).json(await review.populate('userId', 'name'));
}

export async function updateReview(req, res) {
  req.doc.set(req.valid);
  await req.doc.save();
  await updateRecipeRating(req.doc.recipeId);
  res.json(await req.doc.populate('userId', 'name'));
}

export async function deleteReview(req, res) {
  await req.doc.deleteOne();
  await updateRecipeRating(req.doc.recipeId);
  res.status(204).end();
}
