import mongoose from "mongoose";

const attendanceSchema = new mongoose.Schema({
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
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
  subject: {
    type: String,
    required: true,
    trim: true,
  },
  date: {
    type: Date,
    required: true,
  },
  timing: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    enum: ["Present", "Absent"],
    required: true,
  },
  day: {
    type: String,
    required: true,
  },
  remarks: {
    type: String,
    default: "",
  }
}, {
  timestamps: true,
});

const Attendance = mongoose.model("Attendance", attendanceSchema);

export default Attendance;
