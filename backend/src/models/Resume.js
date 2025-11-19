const mongoose = require('mongoose');

const ResumeSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    title: { type: String, default: 'My Resume' },
    basic: {
      name: { type: String, required: true },
      email: String,
      phone: String,
      headline: String,
      summary: String,
      location: String,
    },
    experience: [
      {
        role: String,
        company: String,
        start: String,
        end: String,
        description: String,
      },
    ],
    education: [
      {
        school: String,
        degree: String,
        field: String,
        graduationYear: String,
      },
    ],
    skills: [String],
    portfolio: [
      {
        title: String,
        imageUrl: String,
        description: String,
      },
    ],
    languages: [{ language: String, proficiency: String }],
    socialLinks: [{ platform: String, url: String }],
    isPublic: { type: Boolean, default: false },
    qrCodeUrl: String,
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Resume', ResumeSchema);
