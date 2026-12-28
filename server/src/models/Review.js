import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema(
  {
    recipeId: { type: mongoose.Types.ObjectId, ref: 'Recipe', required: true },
    userId: { type: mongoose.Types.ObjectId, ref: 'User', required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    text: { type: String, default: '' },
  },
  { timestamps: true },
);

// One review per user per recipe, enforced by the database.
reviewSchema.index({ recipeId: 1, userId: 1 }, { unique: true });

export const Review = mongoose.model('Review', reviewSchema);
