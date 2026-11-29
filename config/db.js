const mongoose = require('mongoose');

// Connect to MongoDB Atlas using an environment variable.
async function connectDB() {
  if (!process.env.MONGODB_URI) {
    console.log('MongoDB connection string not configured yet.');
    return;
  }

  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Atlas connected successfully.');
  } catch (error) {
    console.error('MongoDB connection failed:', error.message);
    throw error;
  }
}

module.exports = connectDB;
