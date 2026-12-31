const mongoose = require('mongoose');

let connecting = null;

// Safe to call on every request: reuses the open connection and retries after a failure.
async function connectDB() {
  if (mongoose.connection.readyState === 1) return;

  const { MONGO_URI } = process.env;
  if (!MONGO_URI) {
    throw new Error('MONGO_URI is required');
  }

  if (!connecting) {
    connecting = mongoose
      .connect(MONGO_URI, { serverSelectionTimeoutMS: 8000 })
      .then(() => console.log('MongoDB connected'))
      .finally(() => {
        connecting = null;
      });
  }
  await connecting;
}

module.exports = connectDB;
