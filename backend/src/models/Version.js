const mongoose = require('mongoose');

const VersionSchema = new mongoose.Schema(
  {
    resumeId: { type: mongoose.Schema.Types.ObjectId, ref: 'Resume', required: true },
    versionNumber: { type: Number, required: true },
    data: { type: Object, required: true },
    note: String,
    createdAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Version', VersionSchema);
