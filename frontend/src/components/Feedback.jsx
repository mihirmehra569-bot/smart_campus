import React, { useState, useEffect, useContext } from "react";
import "../pages/feedback.css";

// Material Icons
import StarIcon from "@mui/icons-material/Star";
import StarBorderIcon from "@mui/icons-material/StarBorder";
import FeedbackIcon from "@mui/icons-material/Feedback";
import ThumbUpIcon from "@mui/icons-material/ThumbUp";
import LibraryAddCheckIcon from "@mui/icons-material/LibraryAddCheck";
import BugReportIcon from "@mui/icons-material/BugReport";
import ChatIcon from "@mui/icons-material/Chat";
import SendIcon from "@mui/icons-material/Send";

import { AuthContext } from "../context/AuthContext.jsx";

// Premium feedback mock data for offline mode
const localFeedbacksFallback = [
  {
    _id: "fb-01",
    title: "Hostel Block-B Wi-Fi Speed Issue",
    content: "The Wi-Fi in Hostel Block-B drops connection frequently in the evening (between 8:00 PM and 11:00 PM). It is extremely slow and makes it very difficult to complete programming assignments or access study materials.",
    category: "Hostel",
    feedbackType: "Complaint",
    rating: 2,
    isAnonymous: false,
    userName: "Smart Campus Student",
    status: "Acknowledged",
    adminResponse: "IT Services has scheduled a bandwidth upgrade for Block-B router access points on July 1. This should resolve the connection drops during peak hours.",
    createdAt: new Date(Date.now() - 3600000 * 24 * 3).toISOString() // 3 days ago
  },
  {
    _id: "fb-02",
    title: "Appreciation for DAA Dynamic Programming lectures",
    content: "The explanation of dynamic programming and matrix chain multiplication by Sarbjeet Kaur was absolutely excellent. The graphical flowcharts and trace logs helped make a complex topic very clear. Thank you!",
    category: "Academic",
    feedbackType: "Appreciation",
    rating: 5,
    isAnonymous: false,
    userName: "Smart Campus Student",
    status: "Resolved",
    adminResponse: "Thank you for sharing your appreciation! We have forwarded this comment to the instructor. Feedback like this helps us maintain high academic standards.",
    createdAt: new Date(Date.now() - 3600000 * 24).toISOString() // 1 day ago
  },
  {
    _id: "fb-03",
    title: "Request for healthy additions to Mess dinner menu",
    content: "Could we please add salad bars or fruit plates to the dinner mess menu? The current options are relatively heavy on oil, and many hostel students are looking for lighter, healthy options for dinner.",
    category: "Mess",
    feedbackType: "Suggestion",
    rating: 4,
    isAnonymous: true,
    userName: "Anonymous",
    status: "Pending",
    createdAt: new Date(Date.now() - 3600000 * 5).toISOString() // 5 hours ago
  },
  {
    _id: "fb-04",
    title: "Library reference section layout",
    content: "The books in the reference section are not categorized in lexicographical or subject order correctly. It takes a lot of time to search for specific physical networking textbooks. Please audit the shelving index.",
    category: "Infrastructure",
    feedbackType: "Complaint",
    rating: 3,
    isAnonymous: false,
    userName: "Rohan Kushwaha",
    status: "Resolved",
    adminResponse: "The library assistant has re-organized the Block-3 shelves and updated the database query codes. Textbooks can now be queried and located easily.",
    createdAt: new Date(Date.now() - 3600000 * 24 * 10).toISOString() // 10 days ago
  }
];

const Feedback = () => {
  const { user } = useContext(AuthContext);

  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [successMsg, setSuccessMsg] = useState("");

  // Student Form State
  const [newFeedback, setNewFeedback] = useState({
    title: "",
    content: "",
    category: "General",
    feedbackType: "Suggestion",
    rating: 5,
    isAnonymous: false,
  });
  const [hoverRating, setHoverRating] = useState(0);
  const [formLoading, setFormLoading] = useState(false);
  const [formError, setFormError] = useState("");

  // Admin Filters State
  const [filterCategory, setFilterCategory] = useState("All");
  const [filterStatus, setFilterStatus] = useState("All");
  const [filterType, setFilterType] = useState("All");

  // Admin Response Modal State
  const [selectedFeedback, setSelectedFeedback] = useState(null);
  const [adminReplyText, setAdminReplyText] = useState("");
  const [updateStatus, setUpdateStatus] = useState("Acknowledged");
  const [modalLoading, setModalLoading] = useState(false);
  const [modalError, setModalError] = useState("");

  // Fetch feedbacks
  const fetchFeedbacks = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      if (!token) {
        throw new Error("No authorization token found.");
      }

      const response = await fetch("http://localhost:5000/api/feedback", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error("Failed to load feedbacks from server");
      }

      const data = await response.json();
      setFeedbacks(data);
      setError(null);
    } catch (err) {
      console.warn("Backend API not reachable. Using fallback campus feedback records.");
      setFeedbacks(localFeedbacksFallback);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  // Handle student form input
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setNewFeedback((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Submit Feedback (Student)
  const handleSubmitFeedback = async (e) => {
    e.preventDefault();
    setFormError("");
    setSuccessMsg("");

    const token = localStorage.getItem("token");
    if (!token) {
      setFormError("Session expired. Please log in again.");
      return;
    }

    if (!newFeedback.title || !newFeedback.content) {
      setFormError("Topic title and feedback description details are required.");
      return;
    }

    try {
      setFormLoading(true);
      const response = await fetch("http://localhost:5000/api/feedback", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(newFeedback),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Failed to submit feedback.");
      }

      // Prepend feedback submission to local state
      setFeedbacks((prev) => [data, ...prev]);
      setSuccessMsg("Feedback ticket successfully submitted to administration!");
      
      // Reset form
      setNewFeedback({
        title: "",
        content: "",
        category: "General",
        feedbackType: "Suggestion",
        rating: 5,
        isAnonymous: false,
      });

      setTimeout(() => {
        setSuccessMsg("");
      }, 5000);

    } catch (err) {
      console.warn("Server connection failed. Submitting locally in offline mode.", err.message);
      // Mock submit locally
      const mockFeedback = {
        _id: `fb-mock-${Date.now()}`,
        user: user?._id || "temp-usr",
        userName: newFeedback.isAnonymous ? "Anonymous" : user?.name || "Smart Campus Student",
        title: newFeedback.title,
        content: newFeedback.content,
        category: newFeedback.category,
        feedbackType: newFeedback.feedbackType,
        rating: newFeedback.rating,
        isAnonymous: newFeedback.isAnonymous,
        status: "Pending",
        createdAt: new Date().toISOString()
      };
      setFeedbacks((prev) => [mockFeedback, ...prev]);
      setSuccessMsg("Feedback submitted successfully (Offline Sandbox mode)!");
      setNewFeedback({
        title: "",
        content: "",
        category: "General",
        feedbackType: "Suggestion",
        rating: 5,
        isAnonymous: false,
      });
      setTimeout(() => setSuccessMsg(""), 5000);
    } finally {
      setFormLoading(false);
    }
  };

  // Open Admin response modal
  const handleOpenRespond = (feedback) => {
    setSelectedFeedback(feedback);
    setAdminReplyText(feedback.adminResponse || "");
    setUpdateStatus(feedback.status === "Pending" ? "Acknowledged" : feedback.status);
    setModalError("");
  };

  // Submit Admin Response
  const handleSubmitAdminResponse = async (e) => {
    e.preventDefault();
    setModalError("");

    const token = localStorage.getItem("token");
    if (!token) {
      setModalError("Session expired. Please log in again.");
      return;
    }

    if (!adminReplyText.trim()) {
      setModalError("Please write a response message for the student.");
      return;
    }

    try {
      setModalLoading(true);
      const response = await fetch(`http://localhost:5000/api/feedback/${selectedFeedback._id}/respond`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          status: updateStatus,
          adminResponse: adminReplyText,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Failed to update feedback response.");
      }

      // Update local state list
      setFeedbacks((prev) =>
        prev.map((fb) => (fb._id === selectedFeedback._id ? data : fb))
      );

      setSelectedFeedback(null);
    } catch (err) {
      console.warn("Server response update failed. Mocking update locally in offline mode.", err.message);
      // Mock update locally
      setFeedbacks((prev) =>
        prev.map((fb) =>
          fb._id === selectedFeedback._id
            ? { ...fb, status: updateStatus, adminResponse: adminReplyText }
            : fb
        )
      );
      setSelectedFeedback(null);
    } finally {
      setModalLoading(false);
    }
  };

  // Date formatter helper
  const formatDate = (dateString) => {
    if (!dateString) return "";
    return new Date(dateString).toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric"
    });
  };

  // Filter feedbacks for search/toggles (Admin view)
  const filteredFeedbacks = feedbacks.filter((fb) => {
    const matchesCategory =
      filterCategory === "All" || fb.category?.toLowerCase() === filterCategory.toLowerCase();

    const matchesStatus =
      filterStatus === "All" || fb.status?.toLowerCase() === filterStatus.toLowerCase();

    const matchesType =
      filterType === "All" || fb.feedbackType?.toLowerCase() === filterType.toLowerCase();

    return matchesCategory && matchesStatus && matchesType;
  });

  // Calculate Admin Analytics Stats
  const calculateStats = () => {
    const total = feedbacks.length;
    const resolvedCount = feedbacks.filter((f) => f.status === "Resolved").length;
    const complaintsCount = feedbacks.filter((f) => f.feedbackType === "Complaint").length;

    let avgRating = 0;
    if (total > 0) {
      const sum = feedbacks.reduce((acc, f) => acc + (f.rating || 0), 0);
      avgRating = (sum / total).toFixed(1);
    }

    return { total, resolvedCount, complaintsCount, avgRating };
  };

  const stats = calculateStats();

  if (loading) {
    return (
      <div className="loading-wrapper">
        <div className="spinner"></div>
        <p>Loading campus feedback console...</p>
      </div>
    );
  }

  // Categories list
  const categoriesList = ["Academic", "Infrastructure", "Hostel", "Mess", "Sports", "Administration", "General"];

  return (
    <div className="feedback-container">
      {/* Page Header */}
      <div className="feedback-header">
        <h1 className="feedback-title">Campus Feedback</h1>
        <p className="feedback-subtitle">
          Help us improve our college experience. Submit suggestions, file complaints, or appreciate departments.
        </p>
      </div>

      {user && user.role === "admin" ? (
        /* ==========================================================================
           ADMIN VIEW: METRICS & TICKETS LIST
           ========================================================================== */
        <div className="admin-feedback-layout">
          {/* Analytics Cards Grid */}
          <div className="analytics-grid">
            <div className="analytics-card">
              <div className="analytics-icon-box total">
                <FeedbackIcon />
              </div>
              <div>
                <div className="analytics-stat-value">{stats.total}</div>
                <div className="analytics-stat-label">Total Submissions</div>
              </div>
            </div>

            <div className="analytics-card">
              <div className="analytics-icon-box rating">
                <StarIcon />
              </div>
              <div>
                <div className="analytics-stat-value">{stats.avgRating} / 5.0</div>
                <div className="analytics-stat-label">Average Satisfaction</div>
              </div>
            </div>

            <div className="analytics-card">
              <div className="analytics-icon-box resolved">
                <LibraryAddCheckIcon />
              </div>
              <div>
                <div className="analytics-stat-value">{stats.resolvedCount}</div>
                <div className="analytics-stat-label">Resolved Tickets</div>
              </div>
            </div>

            <div className="analytics-card">
              <div className="analytics-icon-box complaints">
                <BugReportIcon />
              </div>
              <div>
                <div className="analytics-stat-value">{stats.complaintsCount}</div>
                <div className="analytics-stat-label">Active Complaints</div>
              </div>
            </div>
          </div>

          {/* Filtering row */}
          <div className="admin-filters-row">
            <div className="admin-filter-group">
              <label htmlFor="filterCategory">Category:</label>
              <select
                id="filterCategory"
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
              >
                <option value="All">All Categories</option>
                {categoriesList.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="admin-filter-group">
              <label htmlFor="filterType">Type:</label>
              <select
                id="filterType"
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
              >
                <option value="All">All Types</option>
                <option value="Complaint">Complaint</option>
                <option value="Suggestion">Suggestion</option>
                <option value="Appreciation">Appreciation</option>
              </select>
            </div>

            <div className="admin-filter-group">
              <label htmlFor="filterStatus">Status:</label>
              <select
                id="filterStatus"
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
              >
                <option value="All">All Statuses</option>
                <option value="Pending">Pending</option>
                <option value="Acknowledged">Acknowledged</option>
                <option value="Resolved">Resolved</option>
              </select>
            </div>
          </div>

          {/* Submissions List */}
          <div className="submissions-history-panel">
            <h2 className="panel-section-title">Submitted Student Tickets ({filteredFeedbacks.length})</h2>

            <div className="history-list">
              {filteredFeedbacks.length === 0 ? (
                <div className="no-submissions">No feedbacks matched your filters.</div>
              ) : (
                filteredFeedbacks.map((fb) => (
                  <div key={fb._id} className="feedback-card">
                    <div className="feedback-card-header">
                      <div className="feedback-badge-row">
                        <span className="category-tag">{fb.category}</span>
                        <span
                          className={`type-tag ${fb.feedbackType?.toLowerCase()}`}
                        >
                          {fb.feedbackType}
                        </span>
                      </div>
                      <span className={`status-tag ${fb.status?.toLowerCase()}`}>
                        {fb.status}
                      </span>
                    </div>

                    <h3 className="feedback-title-text">{fb.title}</h3>

                    {/* Star Rating display */}
                    <div className="stars-row">
                      {[...Array(5)].map((_, index) => {
                        const starValue = index + 1;
                        return (
                          <StarIcon
                            key={index}
                            className={`small-star ${
                              starValue <= fb.rating ? "" : "inactive"
                            }`}
                          />
                        );
                      })}
                    </div>

                    <p className="feedback-content-text">{fb.content}</p>

                    <div className="feedback-footer">
                      <span className="posted-author">
                        Student: <strong>{fb.isAnonymous ? "Anonymous Submission" : fb.userName}</strong>
                      </span>
                      <span>Submitted: {formatDate(fb.createdAt)}</span>
                    </div>

                    {/* Admin Response rendering */}
                    {fb.adminResponse && (
                      <div className="admin-reply-box">
                        <div className="admin-reply-header">Administrative Response</div>
                        <p className="admin-reply-text">{fb.adminResponse}</p>
                      </div>
                    )}

                    {/* Action Respond Button */}
                    <div className="admin-action-row">
                      <button
                        className="respond-btn"
                        onClick={() => handleOpenRespond(fb)}
                      >
                        Respond & Update Status
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      ) : (
        /* ==========================================================================
           STUDENT VIEW: FEEDBACK FORM & PRIVATE SUBMISSIONS LIST
           ========================================================================== */
        <div className="student-feedback-layout">
          {/* Section 1: Feedback Form */}
          <div className="feedback-form-panel">
            <h2 className="panel-section-title">Submit Feedback</h2>

            {successMsg && <div className="success-message-box">{successMsg}</div>}
            {formError && <div className="error-message-box">{formError}</div>}

            <form onSubmit={handleSubmitFeedback} className="feedback-form">
              <div className="form-group">
                <label>Feedback Type</label>
                <div style={{ display: "flex", gap: "10px" }}>
                  {["Suggestion", "Complaint", "Appreciation"].map((type) => (
                    <button
                      key={type}
                      type="button"
                      className={`category-pill ${
                        newFeedback.feedbackType === type ? "active" : ""
                      }`}
                      style={{
                        flex: 1,
                        padding: "10px",
                        border: "1px solid #d0d5dd",
                        borderRadius: "10px",
                        fontSize: "0.9rem",
                        fontWeight: "600",
                        cursor: "pointer",
                      }}
                      onClick={() =>
                        setNewFeedback((prev) => ({ ...prev, feedbackType: type }))
                      }
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="category">Category</label>
                <select
                  id="category"
                  name="category"
                  value={newFeedback.category}
                  onChange={handleInputChange}
                  disabled={formLoading}
                >
                  {categoriesList.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              {/* Star Rating Select */}
              <div className="form-group">
                <label>Rating / Satisfaction Score</label>
                <div className="star-rating-selector">
                  {[...Array(5)].map((_, index) => {
                    const starVal = index + 1;
                    return (
                      <button
                        key={index}
                        type="button"
                        className="star-btn"
                        onClick={() =>
                          setNewFeedback((prev) => ({ ...prev, rating: starVal }))
                        }
                        onMouseEnter={() => setHoverRating(starVal)}
                        onMouseLeave={() => setHoverRating(0)}
                        disabled={formLoading}
                      >
                        {starVal <= (hoverRating || newFeedback.rating) ? (
                          <StarIcon className="star-icon active" />
                        ) : (
                          <StarBorderIcon className="star-icon" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="title">Topic Title</label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  value={newFeedback.title}
                  onChange={handleInputChange}
                  placeholder="e.g. Broken reading light in Library Block A"
                  required
                  disabled={formLoading}
                />
              </div>

              <div className="form-group">
                <label htmlFor="content">Description Details</label>
                <textarea
                  id="content"
                  name="content"
                  value={newFeedback.content}
                  onChange={handleInputChange}
                  placeholder="Describe your suggestions or complaints in detail here..."
                  required
                  disabled={formLoading}
                />
              </div>

              <label className="toggle-row">
                <input
                  type="checkbox"
                  name="isAnonymous"
                  checked={newFeedback.isAnonymous}
                  onChange={handleInputChange}
                  disabled={formLoading}
                />
                <span>Submit Anonymously</span>
              </label>

              <button
                type="submit"
                className="submit-feedback-btn"
                disabled={formLoading}
              >
                {formLoading ? "Submitting..." : "Submit Feedback"}
              </button>
            </form>
          </div>

          {/* Section 2: Previous Submissions list */}
          <div className="submissions-history-panel">
            <h2 className="panel-section-title">My Feedback Tickets</h2>

            <div className="history-list">
              {feedbacks.length === 0 ? (
                <div className="no-submissions">You have not submitted any feedbacks yet.</div>
              ) : (
                feedbacks.map((fb) => (
                  <div key={fb._id} className="feedback-card">
                    <div className="feedback-card-header">
                      <div className="feedback-badge-row">
                        <span className="category-tag">{fb.category}</span>
                        <span
                          className={`type-tag ${fb.feedbackType?.toLowerCase()}`}
                        >
                          {fb.feedbackType}
                        </span>
                      </div>
                      <span className={`status-tag ${fb.status?.toLowerCase()}`}>
                        {fb.status}
                      </span>
                    </div>

                    <h3 className="feedback-title-text">{fb.title}</h3>

                    <div className="stars-row">
                      {[...Array(5)].map((_, index) => {
                        const starValue = index + 1;
                        return (
                          <StarIcon
                            key={index}
                            className={`small-star ${
                              starValue <= fb.rating ? "" : "inactive"
                            }`}
                          />
                        );
                      })}
                    </div>

                    <p className="feedback-content-text">{fb.content}</p>

                    <div className="feedback-footer">
                      <span className="posted-author">
                        Posted As: <strong>{fb.isAnonymous ? "Anonymous" : "My Name"}</strong>
                      </span>
                      <span>Submitted: {formatDate(fb.createdAt)}</span>
                    </div>

                    {fb.adminResponse && (
                      <div className="admin-reply-box">
                        <div className="admin-reply-header">Administrative Response</div>
                        <p className="admin-reply-text">{fb.adminResponse}</p>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* ADMIN RESPOND MODAL OVERLAY */}
      {selectedFeedback && (
        <div className="modal-overlay">
          <div className="modal-content-box">
            <div className="modal-header">
              <h3 className="modal-title">Reply to Feedback Ticket</h3>
            </div>

            {modalError && <div className="error-message-box">{modalError}</div>}

            <form onSubmit={handleSubmitAdminResponse}>
              <div className="modal-body">
                <div className="feedback-details-preview">
                  <strong>Title:</strong> {selectedFeedback.title}
                  <p>'{selectedFeedback.content}'</p>
                </div>

                <div className="modal-form-group">
                  <label htmlFor="updateStatus">Update Status</label>
                  <select
                    id="updateStatus"
                    value={updateStatus}
                    onChange={(e) => setUpdateStatus(e.target.value)}
                    disabled={modalLoading}
                  >
                    <option value="Acknowledged">Acknowledged</option>
                    <option value="Resolved">Resolved</option>
                  </select>
                </div>

                <div className="modal-form-group">
                  <label htmlFor="adminReplyText">Response Message</label>
                  <textarea
                    id="adminReplyText"
                    placeholder="Write a message explaining actions taken or answers..."
                    value={adminReplyText}
                    onChange={(e) => setAdminReplyText(e.target.value)}
                    required
                    disabled={modalLoading}
                  />
                </div>
              </div>

              <div className="modal-footer">
                <button
                  type="button"
                  className="modal-btn-cancel"
                  onClick={() => setSelectedFeedback(null)}
                  disabled={modalLoading}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="modal-btn-submit"
                  disabled={modalLoading}
                >
                  {modalLoading ? "Saving Response..." : "Send Reply"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Feedback;
