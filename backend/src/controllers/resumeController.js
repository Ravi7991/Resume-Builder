const Resume = require('../models/Resume');
const Version = require('../models/Version');
const memoryStore = require('../utils/memoryStore');
const { generatePDF } = require('../utils/pdfGenerator');
const { generateQRCodeDataURL } = require('../utils/qrGenerator');

// Create a new resume
exports.createResume = async (req, res) => {
  try {
    console.log('📥 POST /api/resumes - Creating resume');
    console.log('Request body:', req.body);
    
    const { basic, experience, education, skills, languages } = req.body;
    
    if (!basic || !basic.name) {
      console.log('❌ Validation failed: missing basic.name');
      return res.status(400).json({ error: 'Resume name is required' });
    }

    console.log('✅ Validation passed');
    let resume;
    
    try {
      // Try to use MongoDB
      console.log('Attempting MongoDB save...');
      resume = new Resume({
        basic,
        experience: experience || [],
        education: education || [],
        skills: skills || [],
        languages: languages || [],
      });
      await resume.save();
      console.log('✅ MongoDB save successful');

      // Create first version
      const version = new Version({
        resumeId: resume._id,
        versionNumber: 1,
        data: resume.toObject(),
      });
      await version.save();
    } catch (dbError) {
      // Fall back to memory store
      console.log('⚠️ MongoDB failed, using in-memory storage');
      console.log('Error:', dbError.message);
      resume = await memoryStore.createResume({
        basic,
        experience: experience || [],
        education: education || [],
        skills: skills || [],
        languages: languages || [],
      });
      
      await memoryStore.createVersion(resume._id, 1, resume);
      console.log('✅ Memory store save successful, ID:', resume._id);
    }

    // Generate QR code
    try {
      const qrUrl = `${process.env.FRONTEND_URL || 'http://localhost:5000'}/profile/${resume._id}`;
      const qrCodeDataUrl = await generateQRCodeDataURL(qrUrl);
      resume.qrCodeUrl = qrCodeDataUrl;
      resume.isPublic = true;
      
      if (resume.save) {
        await resume.save();
      }
    } catch (qrError) {
      console.log('⚠️ QR generation failed:', qrError.message);
      // Continue without QR code
    }

    console.log('✅ Resume created successfully');
    const responseResume = resume.toObject ? resume.toObject() : resume;
    res.status(201).json({ success: true, resume: responseResume, _id: resume._id });
  } catch (error) {
    console.error('❌ Create resume error:', error);
    res.status(500).json({ error: error.message });
  }
};

// Get all resumes
exports.getAllResumes = async (req, res) => {
  try {
    let resumes = [];
    try {
      resumes = await Resume.find().sort({ createdAt: -1 }).limit(100);
    } catch (dbError) {
      console.log('Using memory store for getAllResumes');
      resumes = memoryStore.store.resumes;
    }
    res.json({ success: true, resumes });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get a single resume
exports.getResumeById = async (req, res) => {
  try {
    let resume = null;
    try {
      resume = await Resume.findById(req.params.id);
    } catch (dbError) {
      console.log('Using memory store for getResumeById');
      resume = memoryStore.store.resumes.find(r => r._id === req.params.id);
    }
    if (!resume) return res.status(404).json({ error: 'Resume not found' });
    res.json({ success: true, resume });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update resume
exports.updateResume = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    let resume = null;
    
    try {
      resume = await Resume.findById(id);
      if (!resume) return res.status(404).json({ error: 'Resume not found' });

      // Create a new version before updating
      const latestVersion = await Version.findOne({ resumeId: id }).sort({ versionNumber: -1 });
      const nextVersionNumber = (latestVersion?.versionNumber || 0) + 1;

      const version = new Version({
        resumeId: id,
        versionNumber: nextVersionNumber,
        data: resume.toObject(),
        note: updateData.versionNote || '',
      });
      await version.save();

      // Update resume
      Object.assign(resume, updateData);
      resume.updatedAt = new Date();
      await resume.save();

      res.json({ success: true, resume, version: nextVersionNumber });
    } catch (dbError) {
      console.log('Using memory store for updateResume');
      resume = memoryStore.store.resumes.find(r => r._id === id);
      if (!resume) return res.status(404).json({ error: 'Resume not found' });

      // Create version in memory store
      const latestVersion = memoryStore.store.versions.filter(v => v.resumeId === id).sort((a, b) => b.versionNumber - a.versionNumber)[0];
      const nextVersionNumber = (latestVersion?.versionNumber || 0) + 1;

      await memoryStore.createVersion(id, nextVersionNumber, resume);

      // Update resume
      Object.assign(resume, updateData);
      resume.updatedAt = new Date();

      res.json({ success: true, resume, version: nextVersionNumber });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Generate PDF
exports.generatePDF = async (req, res) => {
  try {
    const resume = await Resume.findById(req.params.id);
    if (!resume) return res.status(404).json({ error: 'Resume not found' });

    const { filename, filepath } = await generatePDF(resume.toObject(), resume._id);
    res.download(filepath, filename);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete resume
exports.deleteResume = async (req, res) => {
  try {
    let resume = null;
    
    try {
      resume = await Resume.findByIdAndDelete(req.params.id);
      if (!resume) return res.status(404).json({ error: 'Resume not found' });

      // Delete all versions
      await Version.deleteMany({ resumeId: req.params.id });

      res.json({ success: true, message: 'Resume deleted' });
    } catch (dbError) {
      console.log('Using memory store for deleteResume');
      const index = memoryStore.store.resumes.findIndex(r => r._id === req.params.id);
      if (index === -1) return res.status(404).json({ error: 'Resume not found' });

      memoryStore.store.resumes.splice(index, 1);
      
      // Delete all versions
      memoryStore.store.versions = memoryStore.store.versions.filter(v => v.resumeId !== req.params.id);

      res.json({ success: true, message: 'Resume deleted' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
