const Version = require('../models/Version');

// Get all versions of a resume
exports.getVersions = async (req, res) => {
  try {
    const versions = await Version.find({ resumeId: req.params.resumeId })
      .sort({ versionNumber: -1 });
    res.json({ success: true, versions });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get a specific version
exports.getVersionById = async (req, res) => {
  try {
    const version = await Version.findById(req.params.versionId);
    if (!version) return res.status(404).json({ error: 'Version not found' });
    res.json({ success: true, version });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Restore a version
exports.restoreVersion = async (req, res) => {
  try {
    const { resumeId, versionId } = req.params;
    const version = await Version.findById(versionId);
    if (!version) return res.status(404).json({ error: 'Version not found' });

    const Resume = require('../models/Resume');
    const resume = await Resume.findById(resumeId);
    if (!resume) return res.status(404).json({ error: 'Resume not found' });

    // Create a backup version
    const latestVersion = await Version.findOne({ resumeId }).sort({ versionNumber: -1 });
    const backupVersion = new Version({
      resumeId,
      versionNumber: (latestVersion?.versionNumber || 0) + 1,
      data: resume.toObject(),
      note: 'Backup before restore',
    });
    await backupVersion.save();

    // Restore the old version
    Object.assign(resume, version.data);
    resume.updatedAt = new Date();
    await resume.save();

    res.json({ success: true, resume, message: 'Version restored successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete a version
exports.deleteVersion = async (req, res) => {
  try {
    const version = await Version.findByIdAndDelete(req.params.versionId);
    if (!version) return res.status(404).json({ error: 'Version not found' });
    res.json({ success: true, message: 'Version deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
