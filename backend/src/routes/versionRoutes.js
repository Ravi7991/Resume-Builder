const express = require('express');
const router = express.Router();
const versionController = require('../controllers/versionController');

router.get('/:resumeId/versions', versionController.getVersions);
router.get('/:resumeId/versions/:versionId', versionController.getVersionById);
router.post('/:resumeId/versions/:versionId/restore', versionController.restoreVersion);
router.delete('/:versionId', versionController.deleteVersion);

module.exports = router;
