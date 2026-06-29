import express from "express";
import { getFeedbacks, createFeedback, respondToFeedback } from "../controllers/feedbackController.js";
import { protect, isAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protect, getFeedbacks);
router.post("/", protect, createFeedback);
router.put("/:id/respond", protect, isAdmin, respondToFeedback);

export default router;
