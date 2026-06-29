import { coursesData } from "../data/coursesData.js";

// @desc    Get all courses (summarized metadata)
// @route   GET /api/courses
// @access  Public
export const getCourses = (req, res) => {
  try {
    const summarizedCourses = coursesData.map(({ id, name, abbreviation, duration, department, description }) => ({
      id,
      name,
      abbreviation,
      duration,
      department,
      description
    }));
    res.status(200).json(summarizedCourses);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch courses", error: error.message });
  }
};

// @desc    Get specific course details
// @route   GET /api/courses/:id
// @access  Public
export const getCourseById = (req, res) => {
  try {
    const courseId = req.params.id.toLowerCase();
    const course = coursesData.find(c => c.id.toLowerCase() === courseId);
    
    if (!course) {
      return res.status(404).json({ message: `Course with id '${req.params.id}' not found` });
    }
    
    res.status(200).json(course);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch course details", error: error.message });
  }
};
