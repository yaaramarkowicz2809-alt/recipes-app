import { Router } from 'express';
import { body } from 'express-validator';
import { deleteReview, updateReview } from '../controllers/reviewController.js';
import { requireAuth } from '../middleware/auth.js';
import { loadById, requireOwner } from '../middleware/resources.js';
import { validate } from '../middleware/validate.js';
import { Review } from '../models/Review.js';

export const reviewRules = [
  body('rating', 'צריך לבחור דירוג בין 1 ל־5').isInt({ min: 1, max: 5 }).toInt(),
  body('text', 'הביקורת יכולה להכיל עד 1000 תווים')
    .default('').isString().bail().trim().isLength({ max: 1000 }),
];

const ownReview = [requireAuth, loadById(Review, 'הביקורת לא נמצאה'), requireOwner('userId')];

export const reviewRoutes = Router();

reviewRoutes.put('/:id', ownReview, validate(reviewRules), updateReview);
reviewRoutes.delete('/:id', ownReview, deleteReview);
