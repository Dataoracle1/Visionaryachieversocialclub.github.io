const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // Debug: Check if MONGODB_URI exists
    console.log('🔍 Checking MONGODB_URI...');
    console.log('MONGODB_URI exists:', !!process.env.MONGODB_URI);
    
    if (!process.env.MONGODB_URI) {
      console.error('❌ MONGODB_URI not found in environment variables');
      console.error('📁 Make sure .env file is in the backend folder');
      console.error('📝 Make sure .env has: MONGODB_URI=your_connection_string');
      return;
    }

    console.log('✅ MONGODB_URI found, attempting connection...');

    const options = {
      serverSelectionTimeoutMS: 5000,
    };

    const conn = await mongoose.connect(process.env.MONGODB_URI, options);

    console.log('✅ MongoDB Connected Successfully');
    console.log(`📊 Database Host: ${conn.connection.host}`);
    console.log(`📁 Database Name: ${conn.connection.name}`);

  } catch (error) {
    console.error('❌ MongoDB Connection Failed');
    console.error('Error Name:', error.name);
    console.error('Error Message:', error.message);
    
    if (error.name === 'MongooseServerSelectionError') {
      console.error('💡 Possible causes:');
      console.error('   - Wrong username or password');
      console.error('   - IP address not whitelisted in MongoDB Atlas');
      console.error('   - Network connection issues');
    }
  }
};

const disconnectDB = async () => {
  try {
    await mongoose.connection.close();
    console.log('✅ MongoDB connection closed');
  } catch (error) {
    console.error('❌ Error disconnecting:', error.message);
  }
};

const getDBStatus = () => {
  const states = {
    0: 'Disconnected',
    1: 'Connected',
    2: 'Connecting',
    3: 'Disconnecting'
  };
  return states[mongoose.connection.readyState] || 'Unknown';
};

const isConnected = () => {
  return mongoose.connection.readyState === 1;
};

module.exports = {
  connectDB,
  disconnectDB,
  getDBStatus,
  isConnected
};