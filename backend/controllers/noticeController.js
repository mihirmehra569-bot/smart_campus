import Notice from "../models/Notice.js";

// @desc    Get all notices
// @route   GET /api/notices
// @access  Public
export const getNotices = async (req, res) => {
  try {
    const notices = await Notice.find().sort({ date: -1 });
    res.status(200).json(notices);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch notices",
      error: error.message,
    });
  }
};

// @desc    Create a new notice
// @route   POST /api/notices
// @access  Private/Admin
export const createNotice = async (req, res) => {
  try {
    const { title, content, category, postedBy, attachment } = req.body;

    if (!title || !content || !postedBy) {
      return res.status(400).json({ message: "Title, content and author are required" });
    }

    const notice = await Notice.create({
      title,
      content,
      category: category || "Academic",
      postedBy,
      attachment,
    });

    res.status(201).json(notice);
  } catch (error) {
    res.status(500).json({
      message: "Failed to create notice",
      error: error.message,
    });
  }
};
