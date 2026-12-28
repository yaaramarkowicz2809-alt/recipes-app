import mongoose from 'mongoose';
import { HttpError } from '../utils/httpError.js';

// Loads the document named by :id into req.doc, or answers 404.
export function loadById(Model, message) {
  return async (req, res, next) => {
    const { id } = req.params;
    req.doc = mongoose.isValidObjectId(id) ? await Model.findById(id) : null;
    if (!req.doc) throw new HttpError(404, message);
    next();
  };
}

// Use after requireAuth and loadById.
export function requireOwner(ownerField) {
  return (req, res, next) => {
    if (!req.doc[ownerField].equals(req.user._id)) {
      throw new HttpError(403, 'אפשר לשנות רק תוכן שלך');
    }
    next();
  };
}
