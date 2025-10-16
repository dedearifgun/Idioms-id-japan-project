const mongoose = require('mongoose');

// Graceful offline mode: when ALLOW_OFFLINE is set, do not exit
// the process on MongoDB connection errors. Public controllers
// will serve snapshot data from an offline store.
const connectDB = async () => {
  const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/idioms';
  try {
    await mongoose.connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB connected');
    global.DB_OFFLINE = false;
  } catch (err) {
    const allowOffline =
      process.env.ALLOW_OFFLINE === '1' ||
      process.env.ALLOW_OFFLINE === 'true';

    console.error('MongoDB connection error:', err.message);
    if (allowOffline) {
      console.warn(
        'Starting in OFFLINE mode: public endpoints will serve snapshot data.'
      );
      global.DB_OFFLINE = true;
      return; // keep server running
    }
    process.exit(1);
  }
};

module.exports = connectDB;