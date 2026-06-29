import Attendance from "../models/Attendance.js";
import User from "../models/User.js";

// @desc    Get attendance records for the authenticated student for a specific course
// @route   GET /api/attendance/:courseId
// @access  Private
export const getStudentAttendance = async (req, res) => {
  try {
    const courseId = req.params.courseId.toLowerCase();
    const studentId = req.user._id;
    const { semester, year } = req.query;

    const query = {
      studentId,
      course: courseId,
    };

    if (semester) {
      query.semester = Number(semester);
    }
    if (year) {
      query.year = Number(year);
    }

    const attendanceRecords = await Attendance.find(query).sort({ date: 1 });

    res.status(200).json(attendanceRecords);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch student attendance",
      error: error.message,
    });
  }
};

// @desc    Get all students
// @route   GET /api/attendance/admin/students
// @access  Private/Admin
export const getStudents = async (req, res) => {
  try {
    const students = await User.find({ role: "student" }).select("name email");
    res.status(200).json(students);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch students", error: error.message });
  }
};

// @desc    Get attendance records for admin matching filter criteria
// @route   GET /api/attendance/admin/records
// @access  Private/Admin
export const getAdminAttendanceRecords = async (req, res) => {
  try {
    const { course, semester, year, subject, date, timing } = req.query;
    if (!course || !subject || !date || !timing) {
      return res.status(400).json({ message: "Missing required filter fields" });
    }

    const query = {
      course: course.toLowerCase(),
      subject,
      date: new Date(date),
      timing
    };

    if (semester) query.semester = Number(semester);
    if (year) query.year = Number(year);

    const records = await Attendance.find(query);
    res.status(200).json(records);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch admin records", error: error.message });
  }
};

// @desc    Mark student attendance (batch create/update)
// @route   POST /api/attendance/admin/mark
// @access  Private/Admin
export const markAttendance = async (req, res) => {
  try {
    const { course, semester, year, subject, date, timing, records } = req.body;
    if (!course || !subject || !date || !timing || !records || !Array.isArray(records)) {
      return res.status(400).json({ message: "Missing required fields or invalid records format" });
    }

    const dateObj = new Date(date);
    const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const dayOfWeek = dayNames[dateObj.getDay()];

    const entries = records.map(rec => ({
      studentId: rec.studentId,
      course: course.toLowerCase(),
      semester: semester ? Number(semester) : undefined,
      year: year ? Number(year) : undefined,
      subject,
      date: dateObj,
      timing,
      status: rec.status,
      day: dayOfWeek,
      remarks: rec.remarks || ""
    }));

    // Clear existing records to prevent duplicates on resubmission
    const deleteQuery = {
      course: course.toLowerCase(),
      subject,
      date: dateObj,
      timing
    };
    if (semester) deleteQuery.semester = Number(semester);
    if (year) deleteQuery.year = Number(year);

    await Attendance.deleteMany(deleteQuery);

    const saved = await Attendance.insertMany(entries);
    res.status(201).json({ message: "Attendance marked successfully", count: saved.length });
  } catch (error) {
    res.status(500).json({ message: "Failed to mark attendance", error: error.message });
  }
};

