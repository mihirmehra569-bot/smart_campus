import Feedback from "../models/Feedback.js";

// @desc    Get feedbacks (Admin sees all, Student sees their own)
// @route   GET /api/feedback
// @access  Private
export const getFeedbacks = async (req, res) => {
  try {
    let query = {};
    if (req.user.role !== "admin") {
      // Students can only see their own feedback submissions
      query = { user: req.user._id };
    }

    const feedbacks = await Feedback.find(query).sort({ createdAt: -1 });
    res.status(200).json(feedbacks);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch feedbacks",
      error: error.message,
    });
  }
};

// @desc    Create a new feedback
// @route   POST /api/feedback
// @access  Private
export const createFeedback = async (req, res) => {
  try {
    const { title, content, category, feedbackType, rating, isAnonymous } = req.body;

    if (!title || !content || !rating) {
      return res.status(400).json({ message: "Title, content and rating are required" });
    }

    const feedback = await Feedback.create({
      user: req.user._id,
      userName: isAnonymous ? "Anonymous" : req.user.name,
      title,
      content,
      category: category || "General",
      feedbackType: feedbackType || "Suggestion",
      rating: Number(rating),
      isAnonymous: !!isAnonymous,
      status: "Pending",
    });

    res.status(201).json(feedback);
  } catch (error) {
    res.status(500).json({
      message: "Failed to submit feedback",
      error: error.message,
    });
  }
};

// @desc    Respond to feedback and update status
// @route   PUT /api/feedback/:id/respond
// @access  Private/Admin
export const respondToFeedback = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, adminResponse } = req.body;

    if (!status || !adminResponse) {
      return res.status(400).json({ message: "Status and response message are required" });
    }

    const feedback = await Feedback.findById(id);

    if (!feedback) {
      return res.status(404).json({ message: "Feedback ticket not found" });
    }

    feedback.status = status;
    feedback.adminResponse = adminResponse;

    await feedback.save();
    res.status(200).json(feedback);
  } catch (error) {
    res.status(500).json({
      message: "Failed to respond to feedback",
      error: error.message,
    });
  }
};
