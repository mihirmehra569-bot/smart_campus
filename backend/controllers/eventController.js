import Event from "../models/Event.js";

// @desc    Get all events
// @route   GET /api/events
// @access  Public
export const getEvents = async (req, res) => {
  try {
    const events = await Event.find().sort({ date: 1 });
    res.status(200).json(events);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch events",
      error: error.message,
    });
  }
};

// @desc    Create a new event
// @route   POST /api/events
// @access  Private/Admin
export const createEvent = async (req, res) => {
  try {
    const { title, description, category, date, time, location, organizer, image } = req.body;

    if (!title || !description || !date || !time || !location || !organizer) {
      return res.status(400).json({ message: "All required fields must be provided" });
    }

    const event = await Event.create({
      title,
      description,
      category: category || "Technical",
      date,
      time,
      location,
      organizer,
      image,
      rsvps: [],
    });

    res.status(201).json(event);
  } catch (error) {
    res.status(500).json({
      message: "Failed to create event",
      error: error.message,
    });
  }
};

// @desc    RSVP to an event
// @route   POST /api/events/:id/rsvp
// @access  Private
export const rsvpToEvent = async (req, res) => {
  try {
    const eventId = req.params.id;
    const userId = req.user._id;

    const event = await Event.findById(eventId);

    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    const index = event.rsvps.indexOf(userId);

    if (index > -1) {
      // Toggle off: remove user from RSVP
      event.rsvps.splice(index, 1);
    } else {
      // Toggle on: add user to RSVP
      event.rsvps.push(userId);
    }

    await event.save();
    res.status(200).json(event);
  } catch (error) {
    res.status(500).json({
      message: "Failed to toggle RSVP",
      error: error.message,
    });
  }
};
