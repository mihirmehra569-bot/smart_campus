import mongoose from "mongoose";

const feedbackSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    default: null, // null if anonymous
  },
  userName: {
    type: String,
    default: "Anonymous",
  },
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
    enum: ["Academic", "Infrastructure", "Hostel", "Mess", "Sports", "Administration", "General"],
    default: "General",
  },
  feedbackType: {
    type: String,
    enum: ["Complaint", "Suggestion", "Appreciation"],
    default: "Suggestion",
  },
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5,
  },
  isAnonymous: {
    type: Boolean,
    default: false,
  },
  status: {
    type: String,
    enum: ["Pending", "Acknowledged", "Resolved"],
    default: "Pending",
  },
  adminResponse: {
    type: String,
    trim: true,
  }
}, {
  timestamps: true,
});

const Feedback = mongoose.model("Feedback", feedbackSchema);

export default Feedback;
