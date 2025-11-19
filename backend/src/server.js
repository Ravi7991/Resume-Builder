require('dotenv').config();
console.log('1. Dotenv loaded');

const app = require('./app');
console.log('2. App loaded');

const connectDB = require('./config/db');
console.log('3. DB module loaded');

const PORT = process.env.PORT || 5000;
console.log('4. PORT set to:', PORT);

const startServer = async () => {
  try {
    console.log('5. Starting server...');
    
    // Start server first without waiting for DB
    app.listen(PORT, () => {
      console.log(`✓ Server running on http://localhost:${PORT}`);
      console.log(`✓ API health check: http://localhost:${PORT}/api/health`);
    });
    
    // Connect to DB in background (non-blocking)
    connectDB().catch(err => console.error('DB connection error:', err));
    console.log('6. Server started, connecting to DB...');
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

console.log('7. Calling startServer...');
startServer();
