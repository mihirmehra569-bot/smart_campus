import mongoose from "mongoose";

const timetableSchema = new mongoose.Schema({
  course: {
    type: String,
    required: true,
    lowercase: true,
    trim: true,
  },
  semester: {
    type: Number,
  },
  year: {
    type: Number,
  },
  day: {
    type: String,
    required: true,
    enum: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
  },
  subject: {
    type: String,
    required: true,
    trim: true,
  },
  timing: {
    type: String,
    required: true,
    trim: true,
  },
  instructor: {
    type: String,
    required: true,
    trim: true,
  },
  room: {
    type: String,
    required: true,
    trim: true,
  }
}, {
  timestamps: true,
});

const Timetable = mongoose.model("Timetable", timetableSchema);

export default Timetable;
