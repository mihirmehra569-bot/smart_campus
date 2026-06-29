import express from "express";
import { getEvents, createEvent, rsvpToEvent } from "../controllers/eventController.js";
import { protect, isAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getEvents);
router.post("/", protect, isAdmin, createEvent);
router.post("/:id/rsvp", protect, rsvpToEvent);

export default router;
