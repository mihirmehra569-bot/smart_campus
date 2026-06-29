import Lecture from "../models/Lecture.js";

// @desc    Get lectures by course
// @route   GET /api/lectures/:course
// @access  Public
export const getLecturesByCourse = async (req, res) => {
  try {
    const courseId = req.params.course.toLowerCase();
    const lectures = await Lecture.find({ course: courseId }).sort({ createdAt: 1 });
    res.status(200).json(lectures);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch lectures", error: error.message });
  }
};

// @desc    Create a new lecture schedule
// @route   POST /api/lectures
// @access  Private/Admin
export const createLecture = async (req, res) => {
  try {
    const { title, course, semester, year, instructor, duration, timing, room } = req.body;

    if (!title || !course || !instructor || !duration || !timing || !room) {
      return res.status(400).json({ message: "All fields except semester/year are required" });
    }

    const lecture = await Lecture.create({
      title,
      course,
      semester: semester ? Number(semester) : undefined,
      year: year ? Number(year) : undefined,
      instructor,
      duration,
      timing,
      room,
    });

    res.status(201).json(lecture);
  } catch (error) {
    res.status(500).json({ message: "Failed to create lecture", error: error.message });
  }
};

// @desc    Delete a lecture schedule
// @route   DELETE /api/lectures/:id
// @access  Private/Admin
export const deleteLecture = async (req, res) => {
  try {
    const { id } = req.params;
    const lecture = await Lecture.findById(id);

    if (!lecture) {
      return res.status(404).json({ message: "Lecture not found" });
    }

    await Lecture.findByIdAndDelete(id);
    res.status(200).json({ message: "Lecture removed successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete lecture", error: error.message });
  }
};

