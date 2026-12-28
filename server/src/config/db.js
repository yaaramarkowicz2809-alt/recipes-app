import mongoose from 'mongoose';

export async function connectDb(uri) {
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
  // Wait for the unique indexes, so duplicates are rejected from the first request.
  await Promise.all(Object.values(mongoose.models).map((model) => model.init()));
}
