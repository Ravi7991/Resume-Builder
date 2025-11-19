const Comment = require('../models/Comment');

// Get all comments for a resume
exports.getComments = async (req, res) => {
  try {
    const comments = await Comment.find({ resumeId: req.params.resumeId })
      .sort({ createdAt: -1 });
    res.json({ success: true, comments });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Add a comment
exports.addComment = async (req, res) => {
  try {
    const { resumeId } = req.params;
    const { text, author, rating } = req.body;

    if (!text || !author) {
      return res.status(400).json({ error: 'Text and author are required' });
    }

    const comment = new Comment({
      resumeId,
      text,
      author,
      rating,
    });

    await comment.save();
    res.status(201).json({ success: true, comment });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update a comment
exports.updateComment = async (req, res) => {
  try {
    const { commentId } = req.params;
    const { text, rating } = req.body;

    const comment = await Comment.findByIdAndUpdate(
      commentId,
      { text, rating, updatedAt: new Date() },
      { new: true }
    );

    if (!comment) return res.status(404).json({ error: 'Comment not found' });
    res.json({ success: true, comment });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete a comment
exports.deleteComment = async (req, res) => {
  try {
    const comment = await Comment.findByIdAndDelete(req.params.commentId);
    if (!comment) return res.status(404).json({ error: 'Comment not found' });
    res.json({ success: true, message: 'Comment deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
