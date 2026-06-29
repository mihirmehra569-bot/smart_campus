import mongoose from "mongoose";

const noticeSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  content: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    enum: ["Academic", "Exam", "Placement", "Event"],
    default: "Academic",
  },
  date: {
    type: Date,
    default: Date.now,
  },
  postedBy: {
    type: String,
    required: true,
    trim: true,
  },
  attachment: {
    type: String,
    trim: true,
  }
}, {
  timestamps: true,
});

const Notice = mongoose.model("Notice", noticeSchema);

export default Notice;
