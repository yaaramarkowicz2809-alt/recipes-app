import { Comment } from '../models/Comment.js';

export async function listComments(req, res) {
  res.json(
    await Comment.find({ recipeId: req.doc._id }).sort({ createdAt: 1 }).populate('userId', 'name'),
  );
}

export async function createComment(req, res) {
  const comment = await Comment.create({ ...req.valid, recipeId: req.doc._id, userId: req.user._id });
  res.status(201).json(await comment.populate('userId', 'name'));
}

export async function updateComment(req, res) {
  req.doc.set(req.valid);
  await req.doc.save();
  res.json(await req.doc.populate('userId', 'name'));
}

export async function deleteComment(req, res) {
  await req.doc.deleteOne();
  res.status(204).end();
}
