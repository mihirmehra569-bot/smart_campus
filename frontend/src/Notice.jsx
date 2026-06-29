import React, { useState, useEffect, useContext } from "react";
import "./pages/notice.css";

// Material Icons
import SearchIcon from "@mui/icons-material/Search";
import CampaignIcon from "@mui/icons-material/Campaign";
import PostAddIcon from "@mui/icons-material/PostAdd";
import AttachFileIcon from "@mui/icons-material/AttachFile";
import PersonIcon from "@mui/icons-material/Person";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";

import { AuthContext } from "./context/AuthContext.jsx";

// Premium fallback notices if the backend server is offline
const localNoticesFallback = [
  {
    _id: "fb-1",
    title: "Google APAC Software Engineering Internship Drive 2026",
    content: "The Google APAC University Graduate & Intern Hiring team is hosting an exclusive placement drive for final year B.Tech, BCA, and MCA students. Applications must be submitted along with a copy of your resume, academic transcripts, and GitHub portfolio. Shortlisted candidates will undergo three rounds of technical interviews focusing on Data Structures, Algorithms, and System Design.",
    category: "Placement",
    date: new Date(Date.now() - 3600000 * 2).toISOString(), // 2 hours ago
    postedBy: "Dr. Sandeep Singh (T&P Officer)",
    attachment: "https://careers.google.com"
  },
  {
    _id: "fb-2",
    title: "Final Date Sheet for End-Semester Examinations (Spring 2026)",
    content: "The examination branch has released the final theory and practical date sheets for all undergraduate and postgraduate programs. Examinations will commence on May 10, 2026, and will be conducted in double shifts (Morning: 09:30 AM - 12:30 PM, Evening: 01:30 PM - 04:30 PM). Admit cards can be downloaded from the student portal starting May 1. Strict adherence to the exam code of conduct is required.",
    category: "Exam",
    date: new Date(Date.now() - 3600000 * 24).toISOString(), // 1 day ago
    postedBy: "Office of the Controller of Exams",
    attachment: "/documents/datesheet-spring-2026.pdf"
  },
  {
    _id: "fb-3",
    title: "Annual Tech Fest 'Innovate 2026' - Registrations Open!",
    content: "Prepare to showcase your coding, design, and hardware skills at Innovate 2026, our annual national-level technical festival. This year features a 36-hour Hackathon, Robot Wars, UI/UX designing, and AI Startup Pitching. Cash prizes worth $5,000 are up for grabs. Registration is free for in-house students. Visit the official festival desk in the main lobby or register online before April 15.",
    category: "Event",
    date: new Date(Date.now() - 3600000 * 24 * 3).toISOString(), // 3 days ago
    postedBy: "Technical Society (Innovate Team)",
    attachment: "https://innovate-fest.edu"
  },
  {
    _id: "fb-4",
    title: "Revised Academic Calendar & Semester Commencement Guidelines",
    content: "In light of the upcoming public holidays, the academic board has adjusted the calendar for the second half of the semester. Mid-term review meetings are scheduled for April 25, followed by remedial sessions for students needing extra assistance. Lab examinations are pushed by one week. Faculty members are requested to complete the syllabus modules accordingly.",
    category: "Academic",
    date: new Date(Date.now() - 3600000 * 24 * 5).toISOString(), // 5 days ago
    postedBy: "Prof. Amit Sharma (Dean Academics)",
    attachment: "/documents/academic-calendar-revised.pdf"
  }
];

const Notice = () => {
  const { user } = useContext(AuthContext);

  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [successMsg, setSuccessMsg] = useState("");

  // Filters & Search
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  // Track expanded notice cards
  const [expandedNoticeIds, setExpandedNoticeIds] = useState({});

  // Admin Create Notice form state
  const [newNotice, setNewNotice] = useState({
    title: "",
    content: "",
    category: "Academic",
    postedBy: user?.name || "",
    attachment: "",
  });
  const [formLoading, setFormLoading] = useState(false);
  const [formError, setFormError] = useState("");

  // Auto-fill postedBy if user session updates
  useEffect(() => {
    if (user?.name) {
      setNewNotice((prev) => ({ ...prev, postedBy: user.name }));
    }
  }, [user]);

  // Fetch notices
  const fetchNotices = async () => {
    try {
      setLoading(true);
      const response = await fetch("http://localhost:5000/api/notices");
      if (!response.ok) {
        throw new Error("Failed to fetch notices");
      }
      const data = await response.json();
      setNotices(data);
      setError(null);
    } catch (err) {
      console.warn("Backend API not reachable. Using fallback notice board data.");
      setNotices(localNoticesFallback);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotices();
  }, []);

  // Form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewNotice((prev) => ({ ...prev, [name]: value }));
  };

  // Submit new notice (Admin only)
  const handleSubmitNotice = async (e) => {
    e.preventDefault();
    setFormError("");
    setSuccessMsg("");

    const token = localStorage.getItem("token");
    if (!token) {
      setFormError("Session expired. Please log in again.");
      return;
    }

    if (!newNotice.title || !newNotice.content || !newNotice.postedBy) {
      setFormError("Title, Notice Content, and Author name are required.");
      return;
    }

    try {
      setFormLoading(true);
      const response = await fetch("http://localhost:5000/api/notices", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(newNotice),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Failed to create announcement notice.");
      }

      // Prepend newly created notice to list
      setNotices((prev) => [data, ...prev]);
      setSuccessMsg("Notice posted successfully onto the public notice board!");
      
      // Reset fields
      setNewNotice({
        title: "",
        content: "",
        category: "Academic",
        postedBy: user?.name || "",
        attachment: "",
      });

      // Clear success message after 5 seconds
      setTimeout(() => {
        setSuccessMsg("");
      }, 5000);

    } catch (err) {
      setFormError(err.message || "Error submitting notice. Server connection issue?");
    } finally {
      setFormLoading(false);
    }
  };

  // Toggle card content expand/collapse
  const toggleExpand = (id) => {
    setExpandedNoticeIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  // Format date utility
  const formatDate = (dateString) => {
    if (!dateString) return "";
    const options = { year: "numeric", month: "short", day: "numeric" };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  // Categories list for tabs
  const categories = ["All", "Academic", "Exam", "Placement", "Event"];

  // Filter notices based on category pill and search query
  const filteredNotices = notices.filter((notice) => {
    const matchesCategory =
      activeCategory === "All" ||
      notice.category?.toLowerCase() === activeCategory.toLowerCase();

    const searchLower = searchQuery.toLowerCase();
    const matchesSearch =
      notice.title?.toLowerCase().includes(searchLower) ||
      notice.content?.toLowerCase().includes(searchLower) ||
      notice.postedBy?.toLowerCase().includes(searchLower);

    return matchesCategory && matchesSearch;
  });

  if (loading) {
    return (
      <div className="loading-wrapper">
        <div className="spinner"></div>
        <p>Fetching notices and announcements...</p>
      </div>
    );
  }

  return (
    <div className="notice-container">
      {/* Header Banner */}
      <div className="notice-header">
        <h1 className="notice-title">Notice Board</h1>
        <p className="notice-subtitle">
          Keep track of important announcements, examinations schedule, placement alerts, and campus events.
        </p>
      </div>

      {/* Admin Panel for posting notices */}
      {user && user.role === "admin" && (
        <div className="admin-notice-panel">
          <div className="admin-panel-header">
            <PostAddIcon style={{ color: "#1e3c72" }} />
            <h2 className="admin-panel-title">Post New Announcement (Admin Control Panel)</h2>
          </div>
          
          {successMsg && <div className="success-message-box">{successMsg}</div>}
          {formError && <div className="error-message-box" style={{ marginBottom: "15px" }}>{formError}</div>}

          <form onSubmit={handleSubmitNotice} className="admin-notice-form">
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="title">Notice Title</label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  value={newNotice.title}
                  onChange={handleInputChange}
                  placeholder="e.g. End Semester Exam Date Sheet"
                  required
                  disabled={formLoading}
                />
              </div>
              <div className="form-group">
                <label htmlFor="category">Category</label>
                <select
                  id="category"
                  name="category"
                  value={newNotice.category}
                  onChange={handleInputChange}
                  disabled={formLoading}
                >
                  <option value="Academic">Academic</option>
                  <option value="Exam">Exam</option>
                  <option value="Placement">Placement</option>
                  <option value="Event">Event</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="content">Notice Content Details</label>
              <textarea
                id="content"
                name="content"
                value={newNotice.content}
                onChange={handleInputChange}
                placeholder="Write full detailed announcement text here..."
                required
                disabled={formLoading}
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="postedBy">Posted By / Department</label>
                <input
                  type="text"
                  id="postedBy"
                  name="postedBy"
                  value={newNotice.postedBy}
                  onChange={handleInputChange}
                  placeholder="e.g. Office of Controller of Exams"
                  required
                  disabled={formLoading}
                />
              </div>
              <div className="form-group">
                <label htmlFor="attachment">Attachment Link / URL (Optional)</label>
                <input
                  type="text"
                  id="attachment"
                  name="attachment"
                  value={newNotice.attachment}
                  onChange={handleInputChange}
                  placeholder="e.g. https://website.com/doc.pdf"
                  disabled={formLoading}
                />
              </div>
            </div>

            <button type="submit" className="admin-submit-btn" disabled={formLoading}>
              {formLoading ? "Publishing Notice..." : "Publish Announcement"}
            </button>
          </form>
        </div>
      )}

      {/* Search & Filter Bar */}
      <div className="search-filter-section">
        <div className="search-box-wrapper">
          <SearchIcon className="search-icon-inside" />
          <input
            type="text"
            className="search-input"
            placeholder="Search notices by title, content, or author..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="category-filter-bar">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`category-pill ${activeCategory === cat ? "active" : ""}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Notices Grid */}
      <div className="notices-grid">
        {filteredNotices.length === 0 ? (
          <div className="no-notices">
            <CampaignIcon style={{ fontSize: 40, color: "#98a2b3", marginBottom: 10 }} />
            <p>No notices matching your filter or search query were found.</p>
          </div>
        ) : (
          filteredNotices.map((notice) => {
            const isLongContent = notice.content && notice.content.length > 200;
            const isExpanded = expandedNoticeIds[notice._id];
            const displayContent = isExpanded
              ? notice.content
              : isLongContent
              ? `${notice.content.slice(0, 200)}...`
              : notice.content;

            const categoryClass = `cat-${(notice.category || "Academic").toLowerCase()}`;

            return (
              <div key={notice._id} className={`notice-card ${categoryClass}`}>
                <div className="notice-card-header">
                  <div className="notice-meta">
                    <span className="category-tag">{notice.category}</span>
                    <span className="notice-date">
                      <CalendarMonthIcon style={{ fontSize: "0.9rem" }} />
                      {formatDate(notice.date || notice.createdAt)}
                    </span>
                  </div>
                  <h3 className="notice-title-text">{notice.title}</h3>
                </div>

                <div className="notice-card-body">
                  <p className="notice-content">
                    {displayContent}
                  </p>
                  {isLongContent && (
                    <button
                      className="expand-btn"
                      onClick={() => toggleExpand(notice._id)}
                    >
                      {isExpanded ? (
                        <>
                          Show Less <KeyboardArrowUpIcon style={{ fontSize: "1rem" }} />
                        </>
                      ) : (
                        <>
                          Read More <KeyboardArrowDownIcon style={{ fontSize: "1rem" }} />
                        </>
                      )}
                    </button>
                  )}
                </div>

                <div className="notice-card-footer">
                  <div className="posted-by">
                    <PersonIcon style={{ fontSize: "1rem" }} />
                    <span>
                      By: <strong>{notice.postedBy}</strong>
                    </span>
                  </div>

                  {notice.attachment && (
                    <a
                      href={notice.attachment}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="attachment-badge"
                    >
                      <AttachFileIcon style={{ fontSize: "0.85rem" }} /> Attachment
                    </a>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default Notice;
