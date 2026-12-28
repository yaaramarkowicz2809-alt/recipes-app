import { Router } from 'express';
import { body, query } from 'express-validator';
import { CATEGORIES, CUISINES, UNITS } from '../config/recipeOptions.js';
import * as comments from '../controllers/commentController.js';
import * as recipes from '../controllers/recipeController.js';
import * as reviews from '../controllers/reviewController.js';
import { requireAuth } from '../middleware/auth.js';
import { loadById, requireOwner } from '../middleware/resources.js';
import { validate } from '../middleware/validate.js';
import { Recipe } from '../models/Recipe.js';
import { commentRules } from './commentRoutes.js';
import { reviewRules } from './reviewRoutes.js';

const text = (field, min, max, message) =>
  body(field, message).isString().bail().trim().isLength({ min, max });

const recipeRules = [
  text('title', 2, 100, 'שם המתכון צריך להכיל 2 עד 100 תווים'),
  text('description', 10, 1000, 'התיאור צריך להכיל 10 עד 1000 תווים'),
  body('category', 'צריך לבחור קטגוריה').isIn(CATEGORIES),
  body('cuisine', 'צריך לבחור סוג אוכל').isIn(CUISINES),
  body('prepMinutes', 'זמן ההכנה צריך להיות בין 1 ל־1440 דקות').isInt({ min: 1, max: 1440 }).toInt(),
  body('ingredients', 'צריך להוסיף 1 עד 50 רכיבים').isArray({ min: 1, max: 50 }),
  text('ingredients.*.name', 1, 100, 'צריך להזין שם רכיב'),
  body('ingredients.*.quantity', 'הכמות צריכה להיות גדולה מאפס').isFloat({ gt: 0, max: 100000 }).toFloat(),
  body('ingredients.*.unit', 'צריך לבחור יחידת מידה').isIn(UNITS),
  body('steps', 'צריך להוסיף 1 עד 50 שלבים').isArray({ min: 1, max: 50 }),
  text('steps.*', 1, 1000, 'צריך לכתוב מה עושים בשלב הזה'),
];

const optionalQuery = (field) => query(field, 'ערך החיפוש אינו תקין').optional({ values: 'falsy' });

const listRules = [
  optionalQuery('q').isString().bail().trim().isLength({ max: 100 }),
  optionalQuery('category').isIn(CATEGORIES),
  optionalQuery('cuisine').isIn(CUISINES),
  optionalQuery('maxMinutes').isInt({ min: 1 }).toInt(),
  optionalQuery('author').isMongoId(),
  optionalQuery('sort').isIn(recipes.SORT_NAMES),
  optionalQuery('page').isInt({ min: 1, max: 10000 }).toInt(),
];

const loadRecipe = loadById(Recipe, 'המתכון לא נמצא');
const ownRecipe = [requireAuth, loadRecipe, requireOwner('authorId')];

export const recipeRoutes = Router();

recipeRoutes.get('/', validate(listRules), recipes.listRecipes);
recipeRoutes.post('/', requireAuth, validate(recipeRules), recipes.createRecipe);
recipeRoutes.get('/:id', loadRecipe, recipes.getRecipe);
recipeRoutes.put('/:id', ownRecipe, validate(recipeRules), recipes.updateRecipe);
recipeRoutes.delete('/:id', ownRecipe, recipes.deleteRecipe);

recipeRoutes.get('/:id/reviews', loadRecipe, reviews.listReviews);
recipeRoutes.post('/:id/reviews', requireAuth, loadRecipe, validate(reviewRules), reviews.createReview);
recipeRoutes.get('/:id/comments', loadRecipe, comments.listComments);
recipeRoutes.post('/:id/comments', requireAuth, loadRecipe, validate(commentRules), comments.createComment);
