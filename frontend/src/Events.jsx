import React, { useState, useEffect, useContext } from "react";
import "./pages/events.css";

// Material Icons
import SearchIcon from "@mui/icons-material/Search";
import StadiumIcon from "@mui/icons-material/Stadium";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import RoomIcon from "@mui/icons-material/Room";
import PersonIcon from "@mui/icons-material/Person";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";

import { AuthContext } from "./context/AuthContext.jsx";

const localEventsFallback = [
  {
    _id: "ev-1",
    title: "TechHack 2026 - 36-Hour Hackathon",
    description: "Unleash your creativity and coding skills at TechHack 2026, the biggest campus hackathon of the year. Build innovative solutions for real-world problems in domains like healthcare, education, smart cities, and sustainability. Mentors from top tech companies will guide you, and cash prizes await the top three teams.",
    category: "Technical",
    date: new Date(Date.now() + 3600000 * 24 * 10).toISOString(), // 10 days from now
    time: "09:00 AM (Day 1) to 09:00 PM (Day 2)",
    location: "Main Auditorium & Computing Lab 4",
    organizer: "Computer Science Student Society",
    rsvps: [],
  },
  {
    _id: "ev-2",
    title: "Koshish 2026 - Annual Social-Cultural Welfare Fest",
    description: "Koshish 2026 is our annual social-cultural welfare fest. It hosts a series of inter-college dramatics, street plays (Nukkad Natak), classical singing showdowns, and charity art exhibitions. All proceeds from the food stalls and ticket sales will go toward sponsoring elementary education for underprivileged children.",
    category: "Cultural",
    date: new Date(Date.now() + 3600000 * 24 * 5).toISOString(), // 5 days from now
    time: "10:00 AM - 08:00 PM",
    location: "Campus Amphitheater",
    organizer: "Koshish Social Society",
    rsvps: [],
  },
  {
    _id: "ev-3",
    title: "Ehsaas 2026 - A Night of Poetry & Ghazals",
    description: "Experience the beauty of Urdu and Hindi literature through moving poetry slams, Shayari recitations, and classical Ghazal performances by renowned student artists and special guest poets. Join us for an evening of soulful expressions and literary elegance.",
    category: "Cultural",
    date: new Date(Date.now() + 3600000 * 24 * 12).toISOString(), // 12 days from now
    time: "06:00 PM - 09:30 PM",
    location: "Seminar Hall A",
    organizer: "Literary & Dramatic Club",
    rsvps: [],
  },
  {
    _id: "ev-4",
    title: "Inter-College Cricket Championship",
    description: "Watch our home team compete against other top engineering and computer science colleges in the annual T20 Cricket Championship. Come out, support our players, wear our college colors, and cheer us to victory!",
    category: "Sports",
    date: new Date(Date.now() + 3600000 * 24 * 3).toISOString(), // 3 days from now
    time: "09:30 AM - 01:30 PM",
    location: "Campus Sports Oval",
    organizer: "Department of Physical Education",
    rsvps: [],
  },
  {
    _id: "ev-5",
    title: "AI & Machine Learning: Future Frontiers Seminar",
    description: "Join us for an enlightening lecture from Dr. Ronald Vance, senior AI researcher, on the latest breakthroughs in generative language systems, robotics, and ethical issues surrounding artificial intelligence. A brief interactive Q&A session will follow the seminar.",
    category: "Seminar",
    date: new Date(Date.now() + 3600000 * 24 * 7).toISOString(), // 7 days from now
    time: "02:30 PM - 04:30 PM",
    location: "Seminar Hall B (Block 2)",
    organizer: "Research & Development Cell",
    rsvps: [],
  },
  {
    _id: "ev-6",
    title: "React & Modern Web Design Boot Camp Workshop",
    description: "A hands-on coding workshop for beginners looking to build responsive React web applications. Learn routing, hooks, global state management, CSS layouts, and best deployment practices. Bring your laptops; setup guide will be shared via email prior to the class.",
    category: "Workshop",
    date: new Date(Date.now() + 3600000 * 24 * 2).toISOString(), // 2 days from now
    time: "10:00 AM - 04:00 PM",
    location: "IT block Lab 1",
    organizer: "Web Developers Club",
    rsvps: [],
  }
];

const Events = () => {
  const { user } = useContext(AuthContext);

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [successMsg, setSuccessMsg] = useState("");

  // Search & Filter
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  // Expanded descriptions
  const [expandedEventIds, setExpandedEventIds] = useState({});

  // Admin Publish Form State
  const [newEvent, setNewEvent] = useState({
    title: "",
    description: "",
    category: "Technical",
    date: "",
    time: "",
    location: "",
    organizer: "",
    image: "",
  });
  const [formLoading, setFormLoading] = useState(false);
  const [formError, setFormError] = useState("");

  // Fetch events
  const fetchEvents = async () => {
    try {
      setLoading(true);
      const response = await fetch("http://localhost:5000/api/events");
      if (!response.ok) {
        throw new Error("Failed to load events");
      }
      const data = await response.json();
      setEvents(data);
      setError(null);
    } catch (err) {
      console.warn("Backend API not reachable. Using fallback campus events data.");
      setEvents(localEventsFallback);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  // Form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewEvent((prev) => ({ ...prev, [name]: value }));
  };

  // Submit new event (Admin only)
  const handleSubmitEvent = async (e) => {
    e.preventDefault();
    setFormError("");
    setSuccessMsg("");

    const token = localStorage.getItem("token");
    if (!token) {
      setFormError("Session expired. Please log in again.");
      return;
    }

    if (!newEvent.title || !newEvent.description || !newEvent.date || !newEvent.time || !newEvent.location || !newEvent.organizer) {
      setFormError("Please fill out all required fields.");
      return;
    }

    try {
      setFormLoading(true);
      const response = await fetch("http://localhost:5000/api/events", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(newEvent),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Failed to create campus event.");
      }

      setEvents((prev) => [...prev, data]);
      setSuccessMsg("Campus event successfully published and added to the board!");

      // Reset form
      setNewEvent({
        title: "",
        description: "",
        category: "Technical",
        date: "",
        time: "",
        location: "",
        organizer: "",
        image: "",
      });

      setTimeout(() => {
        setSuccessMsg("");
      }, 5000);

    } catch (err) {
      setFormError(err.message || "Error submitting event. Server offline?");
    } finally {
      setFormLoading(false);
    }
  };

  // RSVP toggle action
  const handleRSVP = async (eventId) => {
    if (!user) {
      alert("Please log in to RSVP to events.");
      return;
    }

    const token = localStorage.getItem("token");
    
    // Optimistically toggle RSVP locally in case backend is offline
    const updatedEvents = events.map((ev) => {
      if (ev._id === eventId) {
        const hasRsvpd = ev.rsvps.includes(user._id);
        const newRsvps = hasRsvpd
          ? ev.rsvps.filter((uid) => uid !== user._id)
          : [...ev.rsvps, user._id];
        return { ...ev, rsvps: newRsvps };
      }
      return ev;
    });

    try {
      if (!token) {
        // Fallback context: Offline mock toggle
        setEvents(updatedEvents);
        return;
      }

      const response = await fetch(`http://localhost:5000/api/events/${eventId}/rsvp`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error("Failed to register RSVP");
      }

      const data = await response.json();
      
      // Update state with server data
      setEvents((prev) => prev.map((ev) => (ev._id === eventId ? data : ev)));

    } catch (err) {
      console.warn("Server RSVP failed. Mocking RSVP locally in frontend.", err.message);
      setEvents(updatedEvents);
    }
  };

  // Expand description toggle
  const toggleDescription = (id) => {
    setExpandedEventIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  // Date formatting
  const formatDate = (dateString) => {
    if (!dateString) return "";
    const options = { weekday: "short", year: "numeric", month: "short", day: "numeric" };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const categories = ["All", "Cultural", "Technical", "Sports", "Seminar", "Workshop"];

  // Filter events based on search and category tabs
  const filteredEvents = events.filter((event) => {
    const matchesCategory =
      activeCategory === "All" ||
      event.category?.toLowerCase() === activeCategory.toLowerCase();

    const searchLower = searchQuery.toLowerCase();
    const matchesSearch =
      event.title?.toLowerCase().includes(searchLower) ||
      event.description?.toLowerCase().includes(searchLower) ||
      event.location?.toLowerCase().includes(searchLower) ||
      event.organizer?.toLowerCase().includes(searchLower);

    return matchesCategory && matchesSearch;
  });

  if (loading) {
    return (
      <div className="loading-wrapper">
        <div className="spinner"></div>
        <p>Fetching upcoming events schedule...</p>
      </div>
    );
  }

  return (
    <div className="event-container">
      {/* Page Header */}
      <div className="event-header">
        <h1 className="event-title">Events Board</h1>
        <p className="event-subtitle">
          Discover, register, and attend workshops, cultural fests, seminars, and sports leagues at Smart Campus.
        </p>
      </div>

      {/* Admin Panel: Publish Event */}
      {user && user.role === "admin" && (
        <div className="admin-event-panel">
          <div className="admin-panel-header">
            <StadiumIcon style={{ color: "#1e3c72" }} />
            <h2 className="admin-panel-title">Publish New Event (Admin Controls)</h2>
          </div>

          {successMsg && <div className="success-message-box">{successMsg}</div>}
          {formError && <div className="error-message-box" style={{ marginBottom: "15px" }}>{formError}</div>}

          <form onSubmit={handleSubmitEvent} className="admin-event-form">
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="title">Event Title</label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  value={newEvent.title}
                  onChange={handleInputChange}
                  placeholder="e.g. Innovate Hackathon 2026"
                  required
                  disabled={formLoading}
                />
              </div>
              <div className="form-group">
                <label htmlFor="category">Category</label>
                <select
                  id="category"
                  name="category"
                  value={newEvent.category}
                  onChange={handleInputChange}
                  disabled={formLoading}
                >
                  <option value="Technical">Technical</option>
                  <option value="Cultural">Cultural</option>
                  <option value="Sports">Sports</option>
                  <option value="Seminar">Seminar</option>
                  <option value="Workshop">Workshop</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="description">Event Description</label>
              <textarea
                id="description"
                name="description"
                value={newEvent.description}
                onChange={handleInputChange}
                placeholder="Describe what the event is about, guidelines, timeline..."
                required
                disabled={formLoading}
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="date">Date</label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  value={newEvent.date}
                  onChange={handleInputChange}
                  required
                  disabled={formLoading}
                />
              </div>
              <div className="form-group">
                <label htmlFor="time">Time / Duration</label>
                <input
                  type="text"
                  id="time"
                  name="time"
                  value={newEvent.time}
                  onChange={handleInputChange}
                  placeholder="e.g. 10:00 AM - 04:00 PM"
                  required
                  disabled={formLoading}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="location">Location / Venue</label>
                <input
                  type="text"
                  id="location"
                  name="location"
                  value={newEvent.location}
                  onChange={handleInputChange}
                  placeholder="e.g. Main Auditorium"
                  required
                  disabled={formLoading}
                />
              </div>
              <div className="form-group">
                <label htmlFor="organizer">Organized By</label>
                <input
                  type="text"
                  id="organizer"
                  name="organizer"
                  value={newEvent.organizer}
                  onChange={handleInputChange}
                  placeholder="e.g. Computer Science Department"
                  required
                  disabled={formLoading}
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="image">Image Banner URL (Optional)</label>
              <input
                type="text"
                id="image"
                name="image"
                value={newEvent.image}
                onChange={handleInputChange}
                placeholder="e.g. https://website.com/event-banner.jpg"
                disabled={formLoading}
              />
            </div>

            <button type="submit" className="admin-submit-btn" disabled={formLoading}>
              {formLoading ? "Publishing Event..." : "Publish Event"}
            </button>
          </form>
        </div>
      )}

      {/* Search & Categories Toggles */}
      <div className="search-filter-section">
        <div className="search-box-wrapper">
          <SearchIcon className="search-icon-inside" />
          <input
            type="text"
            className="search-input"
            placeholder="Search events by title, venue, organizer..."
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

      {/* Events Grid */}
      <div className="events-grid">
        {filteredEvents.length === 0 ? (
          <div className="no-events">
            <StadiumIcon style={{ fontSize: 40, color: "#98a2b3", marginBottom: 10 }} />
            <p>No upcoming campus events matched your criteria.</p>
          </div>
        ) : (
          filteredEvents.map((event) => {
            const isRsvpd = user && event.rsvps?.includes(user._id);
            const rsvpCount = event.rsvps?.length || 0;

            const isLongDesc = event.description && event.description.length > 160;
            const isExpanded = expandedEventIds[event._id];

            const categoryClass = `cat-${(event.category || "Technical").toLowerCase()}`;

            return (
              <div key={event._id} className={`event-card ${categoryClass}`}>
                <div className="event-card-header">
                  <div className="event-meta">
                    <span className="category-tag">{event.category}</span>
                    <span className="event-date-badge">
                      <CalendarMonthIcon style={{ fontSize: "0.9rem" }} />
                      {formatDate(event.date)}
                    </span>
                  </div>
                  <h3 className="event-title-text">{event.title}</h3>
                </div>

                <div className="event-card-body">
                  <p className={`event-description ${isExpanded ? "expanded" : ""}`}>
                    {event.description}
                  </p>
                  {isLongDesc && (
                    <button
                      className="expand-btn"
                      onClick={() => toggleDescription(event._id)}
                      style={{
                        background: "none",
                        border: "none",
                        color: "#1e3c72",
                        cursor: "pointer",
                        fontWeight: "600",
                        fontSize: "0.85rem",
                        padding: "0",
                        marginTop: "-10px",
                        marginBottom: "15px",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "2px",
                      }}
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

                  <div className="event-info-list">
                    <div className="info-item">
                      <AccessTimeIcon className="info-icon" />
                      <span>
                        Time: <strong>{event.time}</strong>
                      </span>
                    </div>
                    <div className="info-item">
                      <RoomIcon className="info-icon" />
                      <span>
                        Venue: <strong>{event.location}</strong>
                      </span>
                    </div>
                    <div className="info-item">
                      <PersonIcon className="info-icon" />
                      <span>
                        Organized By: <strong>{event.organizer}</strong>
                      </span>
                    </div>
                  </div>
                </div>

                <div className="event-card-footer">
                  <div className="rsvp-status">
                    <span>
                      RSVPs: <strong>{rsvpCount}</strong>
                    </span>
                  </div>

                  {user ? (
                    <button
                      className={`rsvp-btn ${isRsvpd ? "active" : ""}`}
                      onClick={() => handleRSVP(event._id)}
                    >
                      {isRsvpd ? (
                        <>
                          <CheckCircleIcon style={{ fontSize: "1rem" }} /> Registered
                        </>
                      ) : (
                        "RSVP Now"
                      )}
                    </button>
                  ) : (
                    <span style={{ fontSize: "0.82rem", fontStyle: "italic", color: "#667085" }}>
                      Log in to RSVP
                    </span>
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

export default Events;
