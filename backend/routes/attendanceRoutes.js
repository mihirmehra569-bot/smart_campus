import express from "express";
import { 
  getStudentAttendance, 
  getStudents, 
  getAdminAttendanceRecords, 
  markAttendance 
} from "../controllers/attendanceController.js";
import { protect, isAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/admin/students", protect, isAdmin, getStudents);
router.get("/admin/records", protect, isAdmin, getAdminAttendanceRecords);
router.post("/admin/mark", protect, isAdmin, markAttendance);

router.get("/:courseId", protect, getStudentAttendance);

export default router;
