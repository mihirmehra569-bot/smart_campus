import mongoose from "mongoose";

const lectureSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  course: {
    type: String,
    required: true,
    lowercase: true,
    trim: true,
  },
  instructor: {
    type: String,
    required: true,
  },
  duration: {
    type: String,
    required: true,
  },
  timing: {
    type: String,
    required: true,
  },
  room: {
    type: String,
    required: true,
  },
  semester: {
    type: Number,
  },
  year: {
    type: Number,
  }
}, {
  timestamps: true
});

const Lecture = mongoose.model("Lecture", lectureSchema);

export default Lecture;
