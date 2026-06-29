import mongoose from "mongoose";

const eventSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    enum: ["Cultural", "Technical", "Sports", "Seminar", "Workshop"],
    default: "Technical",
  },
  date: {
    type: Date,
    required: true,
  },
  time: {
    type: String,
    required: true,
    trim: true,
  },
  location: {
    type: String,
    required: true,
    trim: true,
  },
  organizer: {
    type: String,
    required: true,
    trim: true,
  },
  rsvps: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  }],
  image: {
    type: String,
    trim: true,
  }
}, {
  timestamps: true,
});

const Event = mongoose.model("Event", eventSchema);

export default Event;
