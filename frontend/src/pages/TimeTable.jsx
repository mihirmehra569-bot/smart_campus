import React, { useState, useEffect } from "react";
import "./timetable.css";

// Material Icons
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import SchoolIcon from "@mui/icons-material/School";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import RoomIcon from "@mui/icons-material/Room";
import PersonIcon from "@mui/icons-material/Person";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import LocalCafeIcon from "@mui/icons-material/LocalCafe";
import RestaurantIcon from "@mui/icons-material/Restaurant";

const localCoursesMetadata = [
  { id: "btech", abbreviation: "B.Tech", name: "Bachelor of Technology", description: "Comprehensive schedule of engineering and technical lecture modules.", duration: "4 Years" },
  { id: "bca", abbreviation: "BCA", name: "Bachelor of Computer Applications", description: "Explore software application, coding, and web design lecture sessions.", duration: "3 Years" },
  { id: "bba", abbreviation: "BBA", name: "Bachelor of Business Administration", description: "Explore finance, marketing, and corporate management lecture modules.", duration: "3 Years" },
  { id: "bpharma", abbreviation: "B.Pharma", name: "Bachelor of Pharmacy", description: "Detailed class times for biochemistry, pharmacology, and drug research.", duration: "4 Years" },
  { id: "dpharma", abbreviation: "D.Pharma", name: "Diploma in Pharmacy", description: "Class structure for pharmaceutical training and clinical storage methods.", duration: "2 Years" }
];

const courseSemestersFallback = {
  btech: [1, 2, 3, 4, 5, 6, 7, 8],
  bca: [1, 2, 3, 4, 5, 6],
  bba: [1, 2, 3, 4, 5, 6],
  bpharma: [1, 2, 3, 4, 5, 6, 7, 8],
  dpharma: [1, 2] // years
};

const courseSubjectsFallback = {
  btech: ["Engineering Mathematics-I", "Engineering Physics", "Basic Electrical Engineering", "Programming for Problem Solving", "Environmental Sciences", "Data Structures & Algorithms", "Digital Logic Design"],
  bca: ["Programming in C", "Mathematical Foundation of Computer Science", "Computer Fundamentals & IT", "Data Structures using C", "Operating System Concepts"],
  bba: ["Principles of Management", "Business Economics", "Financial Accounting", "Business Communication", "Organizational Behavior"],
  bpharma: ["Human Anatomy and Physiology I", "Pharmaceutical Analysis I", "Pharmaceutics I", "Pharmaceutical Inorganic Chemistry"],
  dpharma: ["Pharmaceutics - I", "Pharmaceutical Chemistry - I", "Pharmacognosy", "Biochemistry & Clinical Pathology"]
};

// Generates high-fidelity mock schedule if the API is offline
const generateFallbackTimetable = (courseId, semesterVal, yearVal) => {
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
  const timings = [
    "09:00 AM - 10:00 AM",
    "10:00 AM - 11:00 AM",
    "11:35 AM - 12:40 PM",
    "12:45 PM - 01:50 PM",
    "03:05 PM - 04:10 PM"
  ];
  
  const subjects = courseSubjectsFallback[courseId] || ["Core Subject A", "Core Subject B", "Lab Session"];
  const instructors = ["Ankita Gupta", "Dr. Rajesh Kumar", "Prof. Amit Sharma", "Er. Sneha Kapoor", "Sarbjeet Kaur", "Himanshu"];
  const rooms = ["ET-101", "ET-102", "ET-103", "ET-104", "IT-201", "IT-202", "MS-301", "PH-401"];

  const records = [];
  days.forEach((day, dayIdx) => {
    timings.forEach((timing, timeIdx) => {
      const subjIdx = (dayIdx * 2 + timeIdx) % subjects.length;
      const subject = subjects[subjIdx];
      const instructor = instructors[(dayIdx + timeIdx) % instructors.length];
      const room = rooms[(dayIdx * 3 + timeIdx) % rooms.length];

      records.push({
        _id: `${courseId}-${semesterVal || yearVal}-${day}-${timeIdx}`,
        course: courseId,
        semester: semesterVal,
        year: yearVal,
        day,
        subject,
        timing,
        instructor,
        room
      });
    });
  });
  return records;
};

const TimeTable = () => {
  const [courses, setCourses] = useState([]);
  const [activeCourse, setActiveCourse] = useState(null);
  const [activeTab, setActiveTab] = useState(null); // active semester/year
  const [timetable, setTimetable] = useState([]);

  // Loaders
  const [coursesLoading, setCoursesLoading] = useState(true);
  const [timetableLoading, setTimetableLoading] = useState(false);
  const [error, setError] = useState(null);

  // 1. Fetch courses on mount
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setCoursesLoading(true);
        const response = await fetch("http://localhost:5000/api/courses");
        if (!response.ok) {
          throw new Error("Failed to load courses");
        }
        const data = await response.json();
        setCourses(data);
      } catch (err) {
        console.warn("Backend API not reachable for courses in timetable. Using local fallback.");
        setCourses(localCoursesMetadata);
      } finally {
        setCoursesLoading(false);
      }
    };

    fetchCourses();
  }, []);

  // 2. Fetch timetable when activeCourse or activeTab changes
  useEffect(() => {
    if (!activeCourse || !activeTab) {
      setTimetable([]);
      return;
    }

    const fetchTimetable = async () => {
      try {
        setTimetableLoading(true);
        const token = localStorage.getItem("token");
        
        // Determine whether active tab represents a semester or a year (D.Pharma uses years)
        const isYearType = activeCourse.id === "dpharma";
        const queryParam = isYearType ? `year=${activeTab}` : `semester=${activeTab}`;
        
        const response = await fetch(
          `http://localhost:5000/api/timetable/${activeCourse.id}?${queryParam}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              ...(token ? { Authorization: `Bearer ${token}` } : {}),
            },
          }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch timetable from server");
        }

        const data = await response.json();
        setTimetable(data);
      } catch (err) {
        console.warn(`Backend API not reachable for course '${activeCourse.id}' timetable. Using local fallback.`);
        const isYearType = activeCourse.id === "dpharma";
        setTimetable(
          generateFallbackTimetable(
            activeCourse.id,
            isYearType ? undefined : activeTab,
            isYearType ? activeTab : undefined
          )
        );
      } finally {
        setTimetableLoading(false);
      }
    };

    fetchTimetable();
  }, [activeCourse, activeTab]);

  const handleCourseSelect = (course) => {
    setActiveCourse(course);
    // Automatically select the first semester/year
    const semOptions = courseSemestersFallback[course.id] || [1];
    setActiveTab(semOptions[0]);
  };

  const handleBackToCourses = () => {
    setActiveCourse(null);
    setActiveTab(null);
  };

  // Group timetable entries by day of the week
  const daysOfWeek = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
  
  const getDaySchedule = (dayName) => {
    const dayRecords = timetable.filter(
      (r) => r.day.toLowerCase() === dayName.toLowerCase()
    );

    // Sort chronologically based on timing start hour
    return dayRecords.sort((a, b) => {
      return a.timing.localeCompare(b.timing);
    });
  };

  // Check if active course is annual structure (D.Pharma)
  const isAnnual = activeCourse && activeCourse.id === "dpharma";
  const tabsList = activeCourse ? (courseSemestersFallback[activeCourse.id] || []) : [];

  return (
    <div className="timetable-container">
      {/* 1. COURSE SELECTION STATE */}
      {!activeCourse && (
        <div className="timetable-selection-view">
          <div className="timetable-header">
            <h1 className="timetable-title">Weekly Class Timetable</h1>
            <p className="timetable-subtitle">
              Select your course department below to view the official class schedule, lectures slots, and classroom locations.
            </p>
          </div>

          {coursesLoading ? (
            <div className="loading-box">
              <p>Loading course information...</p>
            </div>
          ) : (
            <div className="course-grid">
              {courses.map((course) => (
                <div
                  key={course.id}
                  className="course-card"
                  onClick={() => handleCourseSelect(course)}
                >
                  <div className="course-card-header">
                    <span className="course-badge">{course.abbreviation}</span>
                    <span className="course-duration">{course.duration}</span>
                  </div>
                  <h2 className="course-name">{course.name}</h2>
                  <p className="course-desc">{course.description}</p>
                  <div className="course-footer">
                    <span>View Class Timetable</span>
                    <ArrowForwardIcon fontSize="small" />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 2. WEEKLY TIMETABLE GRID STATE */}
      {activeCourse && (
        <div className="timetable-weekly-view">
          <button className="back-btn" onClick={handleBackToCourses}>
            <ArrowBackIcon fontSize="small" />
            Back to Courses
          </button>

          <div className="breadcrumb-trail">
            <span className="breadcrumb-item clickable" onClick={handleBackToCourses}>Timetable</span>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-active">{activeCourse.abbreviation}</span>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-active">
              {isAnnual ? `Year ${activeTab}` : `Semester ${activeTab}`}
            </span>
          </div>

          <div className="timetable-header" style={{ marginBottom: "25px", textAlign: "left" }}>
            <h1 className="timetable-title" style={{ fontSize: "2rem", display: "flex", alignItems: "center", gap: "10px" }}>
              <CalendarMonthIcon color="primary" fontSize="large" />
              {activeCourse.name} Timetable
            </h1>
            <p className="timetable-subtitle" style={{ margin: "5px 0 0 0" }}>
              Weekly schedule for {isAnnual ? `Year ${activeTab}` : `Semester ${activeTab}`} classes.
            </p>
          </div>

          {/* Semester/Year Tab Bar Selector */}
          <div className="sem-tabs">
            {tabsList.map((tab) => (
              <button
                key={tab}
                className={`sem-tab-btn ${activeTab === tab ? "active" : ""}`}
                onClick={() => setActiveTab(tab)}
              >
                {isAnnual ? `Year ${tab}` : `Semester ${tab}`}
              </button>
            ))}
          </div>

          {timetableLoading ? (
            <div className="loading-box">
              <p>Fetching weekly schedule records...</p>
            </div>
          ) : timetable.length === 0 ? (
            <div className="empty-box">
              <SchoolIcon sx={{ fontSize: 60, color: "#cbd5e1" }} />
              <h3 className="empty-message">No Timetable Scheduled</h3>
              <p className="timetable-subtitle">
                No classes have been scheduled yet for this course selection.
              </p>
            </div>
          ) : (
            <div className="days-scroll-container">
              {daysOfWeek.map((day) => {
                const classes = getDaySchedule(day);
                
                return (
                  <div key={day} className="day-schedule-row">
                    <h2 className="day-header">
                      <span>{day}</span>
                      <span className="day-header-badge">{classes.length} Classes</span>
                    </h2>

                    {classes.length === 0 ? (
                      <p style={{ color: "#94a3b8", fontSize: "0.95rem", fontStyle: "italic", margin: "10px 0" }}>
                        No classes scheduled for today.
                      </p>
                    ) : (
                      <div className="slots-container">
                        {classes.map((cls, idx) => {
                          const elements = [];

                          // Add Class Card
                          elements.push(
                            <div key={cls._id || idx} className="class-card">
                              <span className="class-time-badge">
                                <AccessTimeIcon fontSize="inherit" />
                                {cls.timing}
                              </span>
                              <h3 className="class-subject">{cls.subject}</h3>
                              <div className="class-details">
                                <span className="class-info-item">
                                  <PersonIcon fontSize="inherit" />
                                  {cls.instructor}
                                </span>
                                <span className="class-info-item">
                                  <RoomIcon fontSize="inherit" />
                                  Classroom: <span className="class-room-badge">{cls.room}</span>
                                </span>
                              </div>
                            </div>
                          );

                          // Dynamically inject break cards to match standard scheduling:
                          // - Tea break after Period 2 (11:00 AM)
                          // - Lunch break after Period 4 (01:50 PM)
                          if (idx === 1) {
                            elements.push(
                              <div key={`tea-break-${day}`} className="class-card break-card">
                                <LocalCafeIcon sx={{ color: "#64748b" }} />
                                <h4 className="break-title">Tea Break</h4>
                                <span className="break-time">11:00 AM - 11:35 AM</span>
                              </div>
                            );
                          }
                          if (idx === 3) {
                            elements.push(
                              <div key={`lunch-break-${day}`} className="class-card break-card">
                                <RestaurantIcon sx={{ color: "#64748b" }} />
                                <h4 className="break-title">Lunch Break</h4>
                                <span className="break-time">01:50 PM - 03:05 PM</span>
                              </div>
                            );
                          }

                          return elements;
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default TimeTable;
