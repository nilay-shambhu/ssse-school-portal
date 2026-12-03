import 'dotenv/config';
import app from './src/app.js';
import { configureCloudinary } from './src/config/cloudinary.js';
import { connectDB } from './src/config/db.js';

const PORT = process.env.PORT || 5000;

async function startServer() {
  configureCloudinary();
  await connectDB();
  app.listen(PORT, () => {
    console.log(`SSSE Server running on port ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err.message);
  process.exit(1);
});
