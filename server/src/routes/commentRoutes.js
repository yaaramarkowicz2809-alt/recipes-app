import { Router } from 'express';
import { body } from 'express-validator';
import { deleteComment, updateComment } from '../controllers/commentController.js';
import { requireAuth } from '../middleware/auth.js';
import { loadById, requireOwner } from '../middleware/resources.js';
import { validate } from '../middleware/validate.js';
import { Comment } from '../models/Comment.js';

export const commentRules = [
  body('text', 'התגובה צריכה להכיל 1 עד 1000 תווים')
    .isString().bail().trim().isLength({ min: 1, max: 1000 }),
];

const ownComment = [requireAuth, loadById(Comment, 'התגובה לא נמצאה'), requireOwner('userId')];

export const commentRoutes = Router();

commentRoutes.put('/:id', ownComment, validate(commentRules), updateComment);
commentRoutes.delete('/:id', ownComment, deleteComment);
