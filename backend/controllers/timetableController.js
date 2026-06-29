import Timetable from "../models/Timetable.js";

// @desc    Get timetable schedules for a specific course and semester/year
// @route   GET /api/timetable/:courseId
// @access  Private
export const getTimetable = async (req, res) => {
  try {
    const courseId = req.params.courseId.toLowerCase();
    const { semester, year } = req.query;

    const query = {
      course: courseId,
    };

    if (semester) {
      query.semester = Number(semester);
    }
    if (year) {
      query.year = Number(year);
    }

    const timetableRecords = await Timetable.find(query);

    res.status(200).json(timetableRecords);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch class timetable",
      error: error.message,
    });
  }
};
