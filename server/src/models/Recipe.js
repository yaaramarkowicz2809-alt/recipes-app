import mongoose from 'mongoose';

const ingredientSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    quantity: { type: Number, required: true },
    unit: { type: String, required: true },
  },
  { _id: false },
);

const recipeSchema = new mongoose.Schema(
  {
    authorId: { type: mongoose.Types.ObjectId, ref: 'User', required: true, index: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    category: { type: String, required: true },
    cuisine: { type: String, required: true },
    prepMinutes: { type: Number, required: true },
    ingredients: { type: [ingredientSchema], required: true },
    steps: { type: [String], required: true },
    // Derived from the reviews. See updateRecipeRating in reviewController.js.
    averageRating: { type: Number, default: 0 },
    reviewCount: { type: Number, default: 0 },
  },
  { timestamps: true },
);

export const Recipe = mongoose.model('Recipe', recipeSchema);
