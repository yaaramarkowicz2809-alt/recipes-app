import mongoose from 'mongoose';

const commentSchema = new mongoose.Schema(
  {
    recipeId: { type: mongoose.Types.ObjectId, ref: 'Recipe', required: true, index: true },
    userId: { type: mongoose.Types.ObjectId, ref: 'User', required: true },
    text: { type: String, required: true },
  },
  { timestamps: true },
);

export const Comment = mongoose.model('Comment', commentSchema);
