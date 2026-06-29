import express from "express";
import { getLecturesByCourse, createLecture, deleteLecture } from "../controllers/lectureController.js";
import { protect, isAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/:course", getLecturesByCourse);
router.post("/", protect, isAdmin, createLecture);
router.delete("/:id", protect, isAdmin, deleteLecture);

export default router;
