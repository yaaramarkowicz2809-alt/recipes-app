import { app } from './app.js';
import { connectDb } from './config/db.js';
import { MONGODB_URI, PORT } from './config/env.js';

try {
  await connectDb(MONGODB_URI);
  app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
} catch (err) {
  console.error('Could not connect to MongoDB:', err.message);
  process.exit(1);
}
