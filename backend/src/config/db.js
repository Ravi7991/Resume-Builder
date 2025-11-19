const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/ur_bharat';
    await Promise.race([
      mongoose.connect(mongoUri, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
        connectTimeoutMS: 5000,
        socketTimeoutMS: 5000,
      }),
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error('Connection timeout')), 5000)
      ),
    ]);
    console.log('✓ MongoDB connected successfully');
    return true;
  } catch (error) {
    console.warn('⚠ MongoDB connection failed, using in-memory storage');
    return false;
  }
};

module.exports = connectDB;
