const express = require('express');
const router = express.Router();
const commentController = require('../controllers/commentController');

router.get('/:resumeId/comments', commentController.getComments);
router.post('/:resumeId/comments', commentController.addComment);
router.put('/:commentId', commentController.updateComment);
router.delete('/:commentId', commentController.deleteComment);

module.exports = router;
