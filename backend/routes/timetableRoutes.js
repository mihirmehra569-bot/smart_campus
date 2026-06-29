import express from "express";
import { getTimetable } from "../controllers/timetableController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/:courseId", protect, getTimetable);

export default router;
