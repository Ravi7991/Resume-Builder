const mongoose = require('mongoose');

const VersionSchema = new mongoose.Schema({
  data: { type: Object, required: true },
  createdAt: { type: Date, default: Date.now },
  note: { type: String }
});

const CommentSchema = new mongoose.Schema({
  text: String,
  author: String,
  createdAt: { type: Date, default: Date.now }
});

const ResumeSchema = new mongoose.Schema({
  name: String,
  phone: String,
  email: String,
  latest: { type: Object },
  versions: [VersionSchema],
  comments: [CommentSchema],
  createdAt: { type: Date, default: Date.now }
});

// Fallback: in-memory storage if Mongo not available
const memoryStore = {};
let memId = 0;

const Resume = mongoose.model('Resume', ResumeSchema);

// Override model methods to use memory if needed
const originalSave = Resume.prototype.save;
Resume.prototype.save = async function() {
  if (!mongoose.connection.readyState) {
    // Store in memory
    if (!this._id) this._id = String(++memId);
    memoryStore[this._id] = this.toObject ? this.toObject() : this;
    return this;
  }
  return originalSave.call(this);
};

Resume.findById = async function(id) {
  if (!mongoose.connection.readyState && memoryStore[id]) {
    return new Resume(memoryStore[id]);
  }
  return mongoose.Model.findById.call(this, id);
};

Resume.find = async function(query = {}) {
  if (!mongoose.connection.readyState) {
    return Object.values(memoryStore).sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
  }
  return mongoose.Model.find.call(this, query);
};

module.exports = Resume;
