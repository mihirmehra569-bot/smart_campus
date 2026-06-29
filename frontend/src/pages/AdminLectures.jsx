import React, { useState, useEffect, useContext } from "react";
import "./lectures.css";

// Material Icons
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import PersonIcon from "@mui/icons-material/Person";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import RoomIcon from "@mui/icons-material/Room";
import ScheduleIcon from "@mui/icons-material/Schedule";
import DeleteIcon from "@mui/icons-material/Delete";

import { AuthContext } from "../context/AuthContext.jsx";

// Local Fallbacks (Semester / Year categorized)
const localCoursesMetadata = [
  { id: "btech", abbreviation: "B.Tech", name: "Bachelor of Technology", description: "Comprehensive schedule of engineering and technical lecture modules.", duration: "4 Years" },
  { id: "bca", abbreviation: "BCA", name: "Bachelor of Computer Applications", description: "Explore software application, coding, and web design lecture sessions.", duration: "3 Years" },
  { id: "bba", abbreviation: "BBA", name: "Bachelor of Business Administration", description: "Explore finance, marketing, and corporate management lecture modules.", duration: "3 Years" },
  { id: "bpharma", abbreviation: "B.Pharma", name: "Bachelor of Pharmacy", description: "Detailed class times for biochemistry, pharmacology, and drug research.", duration: "4 Years" },
  { id: "dpharma", abbreviation: "D.Pharma", name: "Diploma in Pharmacy", description: "Class structure for pharmaceutical training and clinical storage methods.", duration: "2 Years" }
];

const localLecturesFallback = {
  btech: [
    { _id: "btech-1", title: "Operating System - CPU Scheduling", course: "btech", semester: 1, instructor: "Ankita Gupta", duration: "1 hr", timing: "09:00 AM - 10:00 AM", room: "ET-102" },
    { _id: "btech-2", title: "Computer Organization & Architecture", course: "btech", semester: 2, instructor: "DR-Mandeep Kaur", duration: "1 hr", timing: "10:00 AM - 11:00 AM", room: "ET-101" },
    { _id: "btech-3", title: "Design & Analysis of Algorithms", course: "btech", semester: 3, instructor: "Sarbjeet Kaur", duration: "1 hr", timing: "11:35 AM - 12:40 PM", room: "ET-103" },
    { _id: "btech-4", title: "Engineering Mathematics-3", course: "btech", semester: 3, instructor: "Damanpreet Kaur", duration: "1 hr", timing: "12:45 PM - 01:50 PM", room: "ET-104" },
    { _id: "btech-5", title: "OS Lab - Process Sync", course: "btech", semester: 4, instructor: "Himanshu", duration: "2 hrs", timing: "03:05 PM - 05:00 PM", room: "Lab-1" }
  ],
  bca: [
    { _id: "bca-1", title: "Programming in C - Pointers", course: "bca", semester: 1, instructor: "Dr. Rajesh Kumar", duration: "1 hr", timing: "09:00 AM - 10:00 AM", room: "IT-201" },
    { _id: "bca-2", title: "Data Structures - Graph Theory", course: "bca", semester: 2, instructor: "Prof. Amit Sharma", duration: "1 hr", timing: "10:00 AM - 11:00 AM", room: "IT-202" },
    { _id: "bca-3", title: "Database Management Systems", course: "bca", semester: 3, instructor: "Er. Sneha Kapoor", duration: "1 hr", timing: "11:35 AM - 12:40 PM", room: "IT-203" },
    { _id: "bca-4", title: "Java Programming - OOP Concepts", course: "bca", semester: 3, instructor: "Er. Sneha Kapoor", duration: "1 hr", timing: "01:00 PM - 02:00 PM", room: "IT-203" }
  ],
  bba: [
    { _id: "bba-1", title: "Principles of Management", course: "bba", semester: 1, instructor: "Dr. Rajesh Kumar", duration: "1 hr", timing: "09:30 AM - 10:30 AM", room: "MS-301" },
    { _id: "bba-2", title: "Business Economics", course: "bba", semester: 2, instructor: "Prof. Amit Sharma", duration: "1 hr", timing: "10:45 AM - 11:45 AM", room: "MS-302" },
    { _id: "bba-3", title: "Financial Accounting", course: "bba", semester: 3, instructor: "Dr. Rajesh Kumar", duration: "1 hr", timing: "12:00 PM - 01:00 PM", room: "MS-301" }
  ],
  bpharma: [
    { _id: "bpharma-1", title: "Human Anatomy and Physiology I", course: "bpharma", semester: 1, instructor: "Dr. Rajesh Kumar", duration: "1.5 hrs", timing: "09:00 AM - 10:30 AM", room: "PH-401" },
    { _id: "bpharma-2", title: "Pharmaceutical Inorganic Chemistry", course: "bpharma", semester: 2, instructor: "Er. Sneha Kapoor", duration: "1 hr", timing: "11:00 AM - 12:00 PM", room: "PH-402" },
    { _id: "bpharma-3", title: "Pharmaceutics I - Liquid Dosage Forms", course: "bpharma", semester: 3, instructor: "Ankita Gupta", duration: "1 hr", timing: "01:00 PM - 02:00 PM", room: "PH-401" }
  ],
  dpharma: [
    { _id: "dpharma-1", title: "Pharmaceutics - I Introduction", course: "dpharma", year: 1, instructor: "Ankita Gupta", duration: "1 hr", timing: "09:30 AM - 10:30 AM", room: "PH-101" },
    { _id: "dpharma-2", title: "Pharmacognosy - Natural Drugs", course: "dpharma", year: 1, instructor: "Sarbjeet Kaur", duration: "1.5 hrs", timing: "11:00 AM - 12:30 PM", room: "PH-102" },
    { _id: "dpharma-3", title: "Biochemistry & Clinical Pathology", course: "dpharma", year: 2, instructor: "Himanshu", duration: "1 hr", timing: "02:00 PM - 03:00 PM", room: "PH-101" }
  ]
};

const AdminLectures = () => {
  const { user } = useContext(AuthContext);

  const [courses, setCourses] = useState([]);
  const [activeCourse, setActiveCourse] = useState(null);
  const [lectures, setLectures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [error, setError] = useState(null);

  // For semester/year tabs
  const [activeTab, setActiveTab] = useState(null);
  const [activeTabType, setActiveTabType] = useState(null); // "semester" or "year"

  // Admin New Lecture Form State
  const [newLec, setNewLec] = useState({
    title: "",
    instructor: "",
    duration: "",
    timing: "",
    room: "",
    semester: "1",
    year: "1",
  });
  const [formLoading, setFormLoading] = useState(false);
  const [formError, setFormError] = useState("");
  const [formSuccess, setFormSuccess] = useState("");

  // Fetch all course categories
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setLoading(true);
        const response = await fetch("http://localhost:5000/api/courses");
        if (!response.ok) {
          throw new Error("Failed to load courses");
        }
        const data = await response.json();
        setCourses(data);
        setError(null);
      } catch (err) {
        console.warn("Backend API not reachable for courses. Using local fallback.");
        setCourses(localCoursesMetadata);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  // Update tabs whenever lectures change
  useEffect(() => {
    if (lectures.length > 0) {
      const sems = [...new Set(lectures.map(l => l.semester).filter(Boolean))].sort((a, b) => a - b);
      const yrs = [...new Set(lectures.map(l => l.year).filter(Boolean))].sort((a, b) => a - b);

      if (sems.length > 0) {
        setActiveTabType("semester");
        if (!sems.includes(activeTab)) {
          setActiveTab(sems[0]);
        }
      } else if (yrs.length > 0) {
        setActiveTabType("year");
        if (!yrs.includes(activeTab)) {
          setActiveTab(yrs[0]);
        }
      } else {
        // Default to semester if nothing specified yet
        setActiveTabType("semester");
        setActiveTab(1);
      }
    } else {
      // Keep default tab type
      if (!activeTabType) {
        setActiveTabType("semester");
        setActiveTab(1);
      }
    }
  }, [lectures, activeTab, activeTabType]);

  // Fetch specific lectures belonging to selected course
  const handleCourseClick = async (courseMetadata) => {
    setActiveCourse(courseMetadata);
    setFormError("");
    setFormSuccess("");
    try {
      setDetailsLoading(true);
      const response = await fetch(`http://localhost:5000/api/lectures/${courseMetadata.id}`);
      if (!response.ok) {
        throw new Error("Failed to fetch lectures");
      }
      const data = await response.json();
      setLectures(data);
      setError(null);
    } catch (err) {
      console.warn(`Backend API not reachable for lectures of ${courseMetadata.id}. Using local fallback.`);
      setLectures(localLecturesFallback[courseMetadata.id] || []);
    } finally {
      setDetailsLoading(false);
    }
  };

  const handleBackToCatalog = () => {
    setActiveCourse(null);
    setLectures([]);
    setFormError("");
    setFormSuccess("");
  };

  // Form input changes
  const handleFormChange = (e) => {
    setNewLec({ ...newLec, [e.target.name]: e.target.value });
  };

  // Admin form submission to save lecture in MongoDB
  const handleAdminSubmit = async (e) => {
    e.preventDefault();
    setFormError("");
    setFormSuccess("");

    const token = localStorage.getItem("token");
    if (!token) {
      setFormError("Unauthorized. Please log in again.");
      return;
    }

    if (!newLec.title || !newLec.instructor || !newLec.timing || !newLec.duration || !newLec.room) {
      setFormError("Please fill in all required fields.");
      return;
    }

    try {
      setFormLoading(true);
      const payload = {
        title: newLec.title,
        instructor: newLec.instructor,
        timing: newLec.timing,
        duration: newLec.duration,
        room: newLec.room,
        course: activeCourse.id,
        semester: activeTabType === "semester" ? Number(newLec.semester) : undefined,
        year: activeTabType === "year" ? Number(newLec.year) : undefined,
      };

      const response = await fetch("http://localhost:5000/api/lectures", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to create lecture record");
      }

      // Prepend or Append the new lecture schedule to list dynamically
      setLectures([...lectures, data]);
      setFormSuccess("Lecture schedule added successfully!");
      
      // Select the newly added tab if necessary
      const newTabVal = activeTabType === "semester" ? data.semester : data.year;
      if (newTabVal) {
        setActiveTab(newTabVal);
      }

      // Reset Form fields (keep semester/year defaults)
      setNewLec({
        title: "",
        instructor: "",
        duration: "",
        timing: "",
        room: "",
        semester: newLec.semester,
        year: newLec.year,
      });

    } catch (err) {
      console.warn("Backend POST request failed. Adding locally in UI.");
      // Fallback local append for demo/testing
      const mockNewLec = {
        _id: `mock-${Date.now()}`,
        title: newLec.title,
        instructor: newLec.instructor,
        timing: newLec.timing,
        duration: newLec.duration,
        room: newLec.room,
        course: activeCourse.id,
        semester: activeTabType === "semester" ? Number(newLec.semester) : undefined,
        year: activeTabType === "year" ? Number(newLec.year) : undefined,
      };
      setLectures([...lectures, mockNewLec]);
      setFormSuccess("Lecture schedule added locally (offline fallback)!");
      
      // Reset fields
      setNewLec({
        title: "",
        instructor: "",
        duration: "",
        timing: "",
        room: "",
        semester: newLec.semester,
        year: newLec.year,
      });
    } finally {
      setFormLoading(false);
    }
  };

  // Remove / delete lecture schedule
  const handleDeleteLecture = async (lectureId) => {
    if (!window.confirm("Are you sure you want to remove this lecture schedule?")) {
      return;
    }

    const token = localStorage.getItem("token");
    if (!token) {
      alert("Unauthorized. Please log in again.");
      return;
    }

    try {
      setDetailsLoading(true);
      const response = await fetch(`http://localhost:5000/api/lectures/${lectureId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || "Failed to delete lecture");
      }

      // Remove from list
      setLectures(prev => prev.filter(l => l._id !== lectureId));
      setFormSuccess("Lecture schedule removed successfully!");
    } catch (err) {
      console.warn("Backend DELETE request failed. Removing from local view for demo/testing.");
      // Fallback local remove
      setLectures(prev => prev.filter(l => l._id !== lectureId));
      setFormSuccess("Lecture schedule removed locally!");
    } finally {
      setDetailsLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-wrapper">
        <div className="spinner"></div>
        <p>Loading administrative dashboard...</p>
      </div>
    );
  }

  return (
    <div className="lectures-container">
      {activeCourse ? (
        /* Detailed View showing only specific lectures */
        <div className="detail-view">
          <button className="back-link" onClick={handleBackToCatalog}>
            <ArrowBackIcon fontSize="small" /> Back to Courses
          </button>

          {detailsLoading ? (
            <div className="loading-wrapper">
              <div className="spinner"></div>
              <p>Loading schedule and updates...</p>
            </div>
          ) : (
            <>
              <div className="detail-header">
                <h2 className="detail-title">{activeCourse.name} Management</h2>
                <p className="detail-desc">{activeCourse.description}</p>
              </div>

              {/* Admin Form Panel to add new schedules to MongoDB */}
              <div className="admin-add-lecture-panel">
                <h3 className="admin-panel-title">Add Lecture Schedule</h3>
                <form onSubmit={handleAdminSubmit} className="admin-lecture-form">
                  <div className="form-grid">
                    <div className="form-group">
                      <label>Lecture Title</label>
                      <input
                        type="text"
                        name="title"
                        value={newLec.title}
                        onChange={handleFormChange}
                        placeholder="e.g. CPU Scheduling"
                        required
                        disabled={formLoading}
                      />
                    </div>
                    <div className="form-group">
                      <label>Instructor</label>
                      <input
                        type="text"
                        name="instructor"
                        value={newLec.instructor}
                        onChange={handleFormChange}
                        placeholder="e.g. Ankita Gupta"
                        required
                        disabled={formLoading}
                      />
                    </div>
                    <div className="form-group">
                      <label>Class Timing</label>
                      <input
                        type="text"
                        name="timing"
                        value={newLec.timing}
                        onChange={handleFormChange}
                        placeholder="e.g. 09:00 AM - 10:00 AM"
                        required
                        disabled={formLoading}
                      />
                    </div>
                    <div className="form-group">
                      <label>Duration</label>
                      <input
                        type="text"
                        name="duration"
                        value={newLec.duration}
                        onChange={handleFormChange}
                        placeholder="e.g. 1 hr"
                        required
                        disabled={formLoading}
                      />
                    </div>
                    <div className="form-group">
                      <label>Room Location</label>
                      <input
                        type="text"
                        name="room"
                        value={newLec.room}
                        onChange={handleFormChange}
                        placeholder="e.g. ET-102"
                        required
                        disabled={formLoading}
                      />
                    </div>
                    <div className="form-group">
                      <label>{activeTabType === "semester" ? "Semester Number" : "Year Number"}</label>
                      <input
                        type="number"
                        name={activeTabType === "semester" ? "semester" : "year"}
                        value={activeTabType === "semester" ? newLec.semester : newLec.year}
                        onChange={handleFormChange}
                        placeholder="e.g. 1"
                        required
                        disabled={formLoading}
                      />
                    </div>
                  </div>

                  {formError && <div className="error-message-box" style={{ width: "100%", margin: "14px 0", color: "#d92d20", padding: "10px", background: "#fef3f2", borderRadius: "8px", border: "1px solid #fecdca", fontSize: "0.92rem" }}>{formError}</div>}
                  {formSuccess && <div className="success-message-box" style={{ width: "100%", margin: "14px 0", color: "#067647", padding: "10px", background: "#ecfdf3", borderRadius: "8px", border: "1px solid #d1fadf", fontSize: "0.92rem" }}>{formSuccess}</div>}

                  <button type="submit" className="admin-submit-btn" disabled={formLoading}>
                    {formLoading ? "Saving to Database..." : "Add Lecture Schedule"}
                  </button>
                </form>
              </div>

              <div className="lectures-list-container">
                <h3 className="section-title">Current Lectures</h3>
                
                {lectures.length === 0 ? (
                  <p className="no-lectures">No scheduled lectures found for this course.</p>
                ) : (
                  <>
                    {/* Dynamic Tabs for Semester/Year */}
                    {activeTabType && (
                      <div className="tabs-bar">
                        {[...new Set(lectures.map(l => activeTabType === "semester" ? l.semester : l.year).filter(Boolean))]
                          .sort((a, b) => a - b)
                          .map((tabVal) => {
                            const label = activeTabType === "semester" ? `Semester ${tabVal}` : `Year ${tabVal}`;
                            return (
                              <button
                                key={tabVal}
                                className={`tab-btn ${activeTab === tabVal ? "active" : ""}`}
                                onClick={() => setActiveTab(tabVal)}
                              >
                                {label}
                              </button>
                            );
                          })
                        }
                      </div>
                    )}

                    <div className="lecture-grid-premium">
                      {lectures
                        .filter(lecture => {
                          if (!activeTabType) return true;
                          return activeTabType === "semester" 
                            ? lecture.semester === activeTab 
                            : lecture.year === activeTab;
                        })
                        .map((lecture, idx) => (
                          <div key={lecture._id || idx} className="lecture-premium-card">
                            <div className="lecture-card-accent"></div>
                            <div className="lecture-card-content" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%" }}>
                              <div>
                                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "10px", marginBottom: "14px" }}>
                                  <h4 className="lecture-card-title" style={{ margin: 0, fontSize: "1.2rem", fontWeight: "600", color: "#1d2939" }}>
                                    {lecture.title}
                                  </h4>
                                  <button
                                    onClick={() => handleDeleteLecture(lecture._id)}
                                    title="Remove Lecture"
                                    style={{
                                      background: "none",
                                      border: "none",
                                      color: "#f04438",
                                      cursor: "pointer",
                                      padding: "6px",
                                      borderRadius: "8px",
                                      display: "flex",
                                      alignItems: "center",
                                      justifyContent: "center",
                                      transition: "all 0.2s"
                                    }}
                                    onMouseEnter={(e) => {
                                      e.currentTarget.style.backgroundColor = "#fee4e2";
                                      e.currentTarget.style.color = "#d92d20";
                                    }}
                                    onMouseLeave={(e) => {
                                      e.currentTarget.style.backgroundColor = "transparent";
                                      e.currentTarget.style.color = "#f04438";
                                    }}
                                  >
                                    <DeleteIcon style={{ fontSize: "1.2rem" }} />
                                  </button>
                                </div>
                                <div className="lecture-info-grid">
                                  <div className="info-row">
                                    <PersonIcon className="info-icon" />
                                    <span>Instructor: <strong>{lecture.instructor}</strong></span>
                                  </div>
                                  <div className="info-row">
                                    <ScheduleIcon className="info-icon" />
                                    <span>Timing: {lecture.timing}</span>
                                  </div>
                                  <div className="info-row">
                                    <AccessTimeIcon className="info-icon" />
                                    <span>Duration: {lecture.duration}</span>
                                  </div>
                                  <div className="info-row">
                                    <RoomIcon className="info-icon" />
                                    <span>Location: {lecture.room}</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))
                      }
                    </div>
                  </>
                )}
              </div>
            </>
          )}
        </div>
      ) : (
        /* Course Catalog View displaying classes cards */
        <>
          <div className="lectures-header">
            <h1 className="lectures-title" style={{ fontSize: "2.5rem" }}>Admin Lectures Control</h1>
            <p className="lectures-subtitle">Manage class schedules, timing modules, locations, and courses across the campus.</p>
          </div>

          <div className="course-grid">
            {courses.map((course) => (
              <div 
                key={course.id} 
                className="course-card"
                onClick={() => handleCourseClick(course)}
              >
                <div>
                  <div className="card-header">
                    <span className="course-badge">{course.abbreviation}</span>
                    <div className="course-icon-wrapper">
                      <MenuBookIcon />
                    </div>
                  </div>
                  <div className="card-body">
                    <h3 className="course-title">{course.name}</h3>
                    <p className="course-desc">{course.description}</p>
                  </div>
                </div>
                <div>
                  <div className="card-footer">
                    <span className="footer-item">
                      Duration: {course.duration}
                    </span>
                    <button className="action-btn">
                      Manage Lectures <ArrowForwardIcon fontSize="inherit" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default AdminLectures;
