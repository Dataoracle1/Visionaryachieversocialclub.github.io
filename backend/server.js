
// backend/server.js 
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const { connectDB, disconnectDB, getDBStatus } = require('./config/db');

dotenv.config({ path: path.join(__dirname, '..', '.env') });

// Initialize express app
const app = express();

// Debug: Check environment variables (REMOVE AFTER TESTING)
console.log('🔍 Environment Check:');
console.log('Current Directory:', __dirname);
console.log('MONGODB_URI exists:', !!process.env.MONGODB_URI);
console.log('MONGODB_URI value:', process.env.MONGODB_URI ? 'Found ✅' : 'NOT FOUND ❌');
console.log('PORT:', process.env.PORT);

// Connect to database
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from frontend folder
const frontendPath = path.join(__dirname, '..', 'frontend');
app.use(express.static(frontendPath));

// API Routes
// Health check route
app.get('/api/health', (req, res) => {
  res.json({ 
    success: true, 
    message: 'Server is running',
    database: getDBStatus(),
    timestamp: new Date()
  });
});

// Test route
app.get('/api/test', (req, res) => {
  res.json({
    success: true,
    message: 'API is working perfectly!',
    database: getDBStatus(),
    port: process.env.PORT || 5000
  });
});

// Import and use routes (only if files exist)
try {
  const contactRoutes = require('./routes/contact');
  app.use('/api/contact', contactRoutes);
  console.log('✅ Contact routes loaded');
} catch (error) {
  console.log('⚠️  Contact routes not found - skipping');
}

try {
  const memberRoutes = require('./routes/members');
  app.use('/api/members', memberRoutes);
  console.log('✅ Member routes loaded');
} catch (error) {
  console.log('⚠️  Member routes not found - skipping');
}

try {
  const eventRoutes = require('./routes/events');
  app.use('/api/events', eventRoutes);
  console.log('✅ Event routes loaded');
} catch (error) {
  console.log('⚠️  Event routes not found - skipping');
}

try {
  const chatRoutes = require('./routes/chat');
  app.use('/api/chat', chatRoutes);
  console.log('✅ Chat routes loaded');
} catch (error) {
  console.log('⚠️  Chat routes not found - skipping');
}

// Global error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err.stack);
  res.status(500).json({
    success: false,
    message: 'Something went wrong!',
    error: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error'
  });
});

// Start server
const PORT = process.env.PORT || 5000;
const server = app.listen(PORT, () => {
  console.log('\n🚀 ================================');
  console.log(`   Server Started Successfully`);
  console.log('   ================================');
  console.log(`📍 Port: ${PORT}`);
  console.log(`📍 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🌐 Website: http://localhost:${PORT}`);
  console.log(`🔌 API Health: http://localhost:${PORT}/api/health`);
  console.log(`🧪 API Test: http://localhost:${PORT}/api/test`);
  console.log('================================\n');
});

// Handle server errors
server.on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    console.error(`❌ Port ${PORT} is already in use`);
    console.log('💡 Try changing PORT in .env file or kill the process');
  } else {
    console.error('❌ Server error:', error);
  }
  process.exit(1);
});

// Graceful shutdown
process.on('SIGINT', async () => {
  console.log('\n👋 Shutting down gracefully...');
  server.close(async () => {
    console.log('✅ Server closed');
    await disconnectDB();
    process.exit(0);
  });
});