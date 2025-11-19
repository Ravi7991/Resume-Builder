const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
const resumeRoutes = require('./routes/resume');

require('dotenv').config();

const app = express();
app.use(cors());
app.use(bodyParser.json({ limit: '5mb' }));

const MONGO = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/ur_bharat';

// Try to connect; if fails, use memory storage (for demo)
mongoose.connect(MONGO).then(() => {
  console.log('✓ Mongo connected');
}).catch(err => {
  console.warn('⚠ Mongo connection failed, using memory storage instead');
  console.warn('  Error:', err.message);
});

app.use('/api/resumes', resumeRoutes);

app.get('/', (req, res) => res.send({ ok: true, message: 'Universal Resume Builder backend' }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log('Server running on', PORT));
