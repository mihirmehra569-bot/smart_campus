import React, { useState, useEffect } from "react";
import "./attendance.css";

// Material Icons
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import SchoolIcon from "@mui/icons-material/School";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import BookIcon from "@mui/icons-material/Book";
import AccessTimeIcon from "@mui/icons-material/AccessTime";

const localCoursesMetadata = [
  { id: "btech", abbreviation: "B.Tech", name: "Bachelor of Technology", description: "Comprehensive schedule of engineering and technical lecture modules.", duration: "4 Years" },
  { id: "bca", abbreviation: "BCA", name: "Bachelor of Computer Applications", description: "Explore software application, coding, and web design lecture sessions.", duration: "3 Years" },
  { id: "bba", abbreviation: "BBA", name: "Bachelor of Business Administration", description: "Explore finance, marketing, and corporate management lecture modules.", duration: "3 Years" },
  { id: "bpharma", abbreviation: "B.Pharma", name: "Bachelor of Pharmacy", description: "Detailed class times for biochemistry, pharmacology, and drug research.", duration: "4 Years" },
  { id: "dpharma", abbreviation: "D.Pharma", name: "Diploma in Pharmacy", description: "Class structure for pharmaceutical training and clinical storage methods.", duration: "2 Years" }
];

const courseSemestersFallback = {
  btech: [
    { semester: 1, subjects: ["Engineering Mathematics-I", "Engineering Physics", "Basic Electrical Engineering", "Programming for Problem Solving", "Environmental Sciences"] },
    { semester: 2, subjects: ["Engineering Mathematics-II", "Engineering Chemistry", "Basic Electronics Engineering", "Workshop Practice", "English for Communication"] },
    { semester: 3, subjects: ["Data Structures & Algorithms", "Digital Logic Design", "Discrete Mathematics", "Object-Oriented Programming", "Computer Organization & Architecture"] },
    { semester: 4, subjects: ["Operating Systems", "Database Management Systems", "Design & Analysis of Algorithms", "Software Engineering", "Humanities & Social Sciences"] }
  ],
  bca: [
    { semester: 1, subjects: ["Programming in C", "Mathematical Foundation of Computer Science", "Computer Fundamentals & IT", "Communication Skills", "C Programming Lab"] },
    { semester: 2, subjects: ["Data Structures using C", "Operating System Concepts", "Digital Electronics", "Principles of Management", "Data Structures Lab"] },
    { semester: 3, subjects: ["Object Oriented Programming with C++", "Database Management Systems", "Computer Architecture", "System Analysis & Design", "DBMS & C++ Lab"] }
  ],
  bba: [
    { semester: 1, subjects: ["Principles of Management", "Business Economics", "Financial Accounting", "Business Communication", "Computer Applications in Business"] },
    { semester: 2, subjects: ["Organizational Behavior", "Macroeconomics", "Business Mathematics", "Cost Accounting", "Environmental Studies"] },
    { semester: 3, subjects: ["Marketing Management", "Human Resource Management", "Business Statistics", "Financial Management", "Indian Economy"] }
  ],
  bpharma: [
    { semester: 1, subjects: ["Human Anatomy and Physiology I", "Pharmaceutical Analysis I", "Pharmaceutics I", "Pharmaceutical Inorganic Chemistry", "Remedial Biology/Mathematics"] },
    { semester: 2, subjects: ["Human Anatomy and Physiology II", "Pharmaceutical Organic Chemistry I", "Biochemistry", "Pathophysiology", "Computer Applications in Pharmacy"] },
    { semester: 3, subjects: ["Pharmaceutical Organic Chemistry II", "Physical Pharmaceutics I", "Pharmaceutical Microbiology", "Pharmaceutical Engineering"] }
  ],
  dpharma: [
    { year: 1, subjects: ["Pharmaceutics - I", "Pharmaceutical Chemistry - I", "Pharmacognosy", "Biochemistry & Clinical Pathology", "Human Anatomy & Physiology", "Health Education & Community Pharmacy"] },
    { year: 2, subjects: ["Pharmaceutics - II", "Pharmaceutical Chemistry - II", "Pharmacology & Toxicology", "Pharmaceutical Jurisprudence", "Drug Store & Business Management", "Hospital & Clinical Pharmacy"] }
  ]
};

// Generates dynamic fallback data with timings and distinct rates for visual realism
const generateFallbackAttendance = (courseId, semesterVal, yearVal) => {
  // Find subjects for the selected semester/year
  const groups = courseSemestersFallback[courseId] || [];
  const group = groups.find((g) => g.semester === semesterVal || g.year === yearVal) || { subjects: [] };
  const subjects = group.subjects;

  const dates = [
    { date: "2026-06-08T10:00:00Z", day: "Monday" },
    { date: "2026-06-09T10:00:00Z", day: "Tuesday" },
    { date: "2026-06-10T10:00:00Z", day: "Wednesday" },
    { date: "2026-06-11T10:00:00Z", day: "Thursday" },
    { date: "2026-06-12T10:00:00Z", day: "Friday" },
    { date: "2026-06-15T10:00:00Z", day: "Monday" },
    { date: "2026-06-16T10:00:00Z", day: "Tuesday" },
    { date: "2026-06-17T10:00:00Z", day: "Wednesday" },
    { date: "2026-06-18T10:00:00Z", day: "Thursday" },
    { date: "2026-06-19T10:00:00Z", day: "Friday" },
    { date: "2026-06-22T10:00:00Z", day: "Monday" },
    { date: "2026-06-23T10:00:00Z", day: "Tuesday" }
  ];

  const remarks = [
    "Regular class attendance",
    "Regular class attendance",
    "Active participation",
    "Absent - Unwell",
    "Regular class attendance",
    "Regular class attendance",
    "Lab session completed",
    "Regular class attendance",
    "Absent - Personal emergency",
    "Regular class attendance",
    "Regular class attendance",
    "Interactive seminar"
  ];

  const timings = [
    "09:00 AM - 10:00 AM",
    "10:00 AM - 11:00 AM",
    "11:35 AM - 12:40 PM",
    "12:45 PM - 01:50 PM",
    "02:00 PM - 03:00 PM",
    "03:05 PM - 04:05 PM"
  ];

  const records = [];

  subjects.forEach((subject) => {
    dates.forEach((d, idx) => {
      let status = "Present";
      let remark = remarks[idx];
      let timing = timings[idx % timings.length];

      // Seed variations based on subject length to create distinct mock rates
      if ((subject.length + idx) % 5 === 0) {
        status = "Absent";
        remark = "Absent - Personal reason";
      } else if ((subject.length + idx) % 7 === 0) {
        status = "Absent";
        remark = "Absent - Unwell";
      } else {
        remark = remarks[idx] === "Absent - Unwell" || remarks[idx] === "Absent - Personal emergency"
          ? "Regular class attendance"
          : remarks[idx];
      }

      records.push({
        _id: `${courseId}-${semesterVal || yearVal}-${subject}-${idx}`,
        course: courseId,
        semester: semesterVal,
        year: yearVal,
        subject: subject,
        date: d.date,
        day: d.day,
        timing: timing,
        status: status,
        remarks: remark
      });
    });
  });

  return records;
};

const Attendence = () => {
  const [courses, setCourses] = useState([]);
  const [activeCourse, setActiveCourse] = useState(null);
  const [courseSemesters, setCourseSemesters] = useState([]);
  const [activeSemester, setActiveSemester] = useState(null); // active semester or year
  const [attendance, setAttendance] = useState([]);

  // Loaders
  const [coursesLoading, setCoursesLoading] = useState(true);
  const [semestersLoading, setSemestersLoading] = useState(false);
  const [attendanceLoading, setAttendanceLoading] = useState(false);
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
        setError(null);
      } catch (err) {
        console.warn("Backend API not reachable for courses. Using local fallback.");
        setCourses(localCoursesMetadata);
      } finally {
        setCoursesLoading(false);
      }
    };

    fetchCourses();
  }, []);

  // 2. Fetch course semesters list when activeCourse changes
  useEffect(() => {
    if (!activeCourse) {
      setCourseSemesters([]);
      setActiveSemester(null);
      return;
    }

    const fetchCourseSemesters = async () => {
      try {
        setSemestersLoading(true);
        const response = await fetch(`http://localhost:5000/api/courses/${activeCourse.id}`);
        if (!response.ok) {
          throw new Error("Failed to load course details");
        }
        const data = await response.json();
        
        if (data.semesters && data.semesters.length > 0) {
          setCourseSemesters(data.semesters);
        } else {
          setCourseSemesters(courseSemestersFallback[activeCourse.id] || []);
        }
      } catch (err) {
        console.warn(`Backend API not reachable for course '${activeCourse.id}' semesters. Using local fallback.`);
        setCourseSemesters(courseSemestersFallback[activeCourse.id] || []);
      } finally {
        setSemestersLoading(false);
      }
    };

    fetchCourseSemesters();
  }, [activeCourse]);

  // 3. Fetch attendance when activeSemester changes
  useEffect(() => {
    if (!activeSemester || !activeCourse) {
      setAttendance([]);
      return;
    }

    const fetchAttendance = async () => {
      try {
        setAttendanceLoading(true);
        const token = localStorage.getItem("token");
        const isYearType = activeCourse.id === "dpharma";
        const queryParam = isYearType ? `year=${activeSemester}` : `semester=${activeSemester}`;

        const response = await fetch(
          `http://localhost:5000/api/attendance/${activeCourse.id}?${queryParam}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              ...(token ? { Authorization: `Bearer ${token}` } : {}),
            },
          }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch attendance from server");
        }

        const data = await response.json();
        setAttendance(data);
      } catch (err) {
        console.warn(`Backend API not reachable for semester '${activeSemester}' attendance. Using local fallback.`);
        const isYearType = activeCourse.id === "dpharma";
        setAttendance(
          generateFallbackAttendance(
            activeCourse.id,
            isYearType ? undefined : activeSemester,
            isYearType ? activeSemester : undefined
          )
        );
      } finally {
        setAttendanceLoading(false);
      }
    };

    fetchAttendance();
  }, [activeSemester, activeCourse]);

  // Helpers
  const formatDate = (dateStr) => {
    const options = { day: "2-digit", month: "short", year: "numeric" };
    return new Date(dateStr).toLocaleDateString("en-US", options);
  };

  const handleCourseSelect = (course) => {
    setActiveCourse(course);
    setActiveSemester(null);
  };

  const handleSemesterSelect = (sem) => {
    setActiveSemester(sem);
  };

  const handleBackToCourses = () => {
    setActiveCourse(null);
    setActiveSemester(null);
  };

  const handleBackToSemesters = () => {
    setActiveSemester(null);
  };

  // Calculations for stats
  const totalClasses = attendance.length;
  const presentCount = attendance.filter((r) => r.status === "Present").length;
  const absentCount = attendance.filter((r) => r.status === "Absent").length;
  const attendanceRate = totalClasses > 0 ? Math.round((presentCount / totalClasses) * 100) : 0;
  const isEligible = attendanceRate >= 75;

  const isAnnual = activeCourse && activeCourse.id === "dpharma";

  return (
    <div className="attendance-container">
      {/* 1. COURSE SELECTION STATE */}
      {!activeCourse && (
        <div className="attendance-selection-view">
          <div className="attendance-header">
            <h1 className="attendance-title">Student Attendance Sheet</h1>
            <p className="attendance-subtitle">
              Select your course below to review class-by-class attendance logs and examination eligibility.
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
                    <span>Select Course</span>
                    <ArrowForwardIcon fontSize="small" />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 2. SEMESTER/YEAR SELECTION STATE */}
      {activeCourse && !activeSemester && (
        <div className="attendance-selection-view">
          <button className="back-btn" onClick={handleBackToCourses}>
            <ArrowBackIcon fontSize="small" />
            Back to Courses
          </button>

          <div className="breadcrumb-trail">
            <span className="breadcrumb-item clickable" onClick={handleBackToCourses}>Attendance</span>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-active">{activeCourse.abbreviation}</span>
          </div>

          <div className="detail-header-panel">
            <div className="detail-title-area">
              <h1 className="detail-course-title">Select Semester / Year</h1>
              <p className="detail-course-subtitle">
                Select your current semester or academic year for {activeCourse.name}.
              </p>
            </div>
          </div>

          {semestersLoading ? (
            <div className="loading-box">
              <p>Loading academic terms...</p>
            </div>
          ) : courseSemesters.length === 0 ? (
            <div className="empty-box">
              <SchoolIcon sx={{ fontSize: 60, color: "#cbd5e1" }} />
              <h3 className="empty-message">No Semesters Found</h3>
              <p className="attendance-subtitle">
                No academic terms were found recorded for this course.
              </p>
            </div>
          ) : (
            <div className="subject-grid">
              {courseSemesters.map((group, index) => {
                const termValue = group.semester || group.year;
                const subjectsCount = group.subjects ? group.subjects.length : 0;
                return (
                  <div
                    key={index}
                    className="subject-card"
                    onClick={() => handleSemesterSelect(termValue)}
                  >
                    <h3 className="subject-card-title">
                      {group.semester ? `Semester ${group.semester}` : `Year ${group.year}`}
                    </h3>
                    <div className="subject-card-footer">
                      <BookIcon fontSize="inherit" />
                      <span>{subjectsCount} Subjects Linked</span>
                      <ArrowForwardIcon fontSize="inherit" />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* 3. DETAILED LOGS VIEW TABLE STATE (Date, Time, Subject, Status) */}
      {activeCourse && activeSemester && (
        <div className="attendance-detail-view">
          <button className="back-btn" onClick={handleBackToSemesters}>
            <ArrowBackIcon fontSize="small" />
            Back to Semesters
          </button>

          <div className="breadcrumb-trail">
            <span className="breadcrumb-item clickable" onClick={handleBackToCourses}>Attendance</span>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-item clickable" onClick={handleBackToSemesters}>{activeCourse.abbreviation}</span>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-active">
              {isAnnual ? `Year ${activeSemester}` : `Semester ${activeSemester}`}
            </span>
          </div>

          <div className="detail-header-panel">
            <div className="detail-title-area">
              <h1 className="detail-course-title">
                {isAnnual ? `Year ${activeSemester}` : `Semester ${activeSemester}`} Attendance
              </h1>
              <p className="detail-course-subtitle">
                Course: <strong>{activeCourse.name}</strong> ({activeCourse.abbreviation})
              </p>
            </div>
          </div>

          {attendanceLoading ? (
            <div className="loading-box">
              <p>Fetching attendance records...</p>
            </div>
          ) : attendance.length === 0 ? (
            <div className="empty-box">
              <SchoolIcon sx={{ fontSize: 60, color: "#cbd5e1" }} />
              <h3 className="empty-message">No Attendance Logs</h3>
              <p className="attendance-subtitle">
                No attendance logs have been recorded yet for this semester.
              </p>
            </div>
          ) : (
            <>
              {/* Stats Dashboard */}
              <div className="stats-dashboard">
                <div className="stat-card">
                  <span className="stat-label">Total Classes</span>
                  <span className="stat-value">{totalClasses}</span>
                </div>
                <div className="stat-card">
                  <span className="stat-label">Days Present</span>
                  <span className="stat-value" style={{ color: "#16a34a" }}>
                    {presentCount}
                  </span>
                </div>
                <div className="stat-card">
                  <span className="stat-label">Days Absent</span>
                  <span className="stat-value" style={{ color: "#dc2626" }}>
                    {absentCount}
                  </span>
                </div>
                <div
                  className={`stat-card percentage-card ${
                    isEligible ? "good-attendance" : "poor-attendance"
                  }`}
                >
                  <span className="stat-label">Attendance Rate</span>
                  <span className="stat-value">{attendanceRate}%</span>
                  <span
                    className={`eligibility-notice ${
                      isEligible ? "eligible" : "shortage"
                    }`}
                  >
                    {isEligible ? "✓ Eligible for Exams" : "⚠ Shortage (Min. 75% required)"}
                  </span>
                </div>
              </div>

              {/* Attendance Log Table displaying Day, Date, Time, Subject, and Status */}
              <div className="attendance-log-container">
                <h3 className="attendance-table-title">Daily Class Attendance Logs</h3>
                <table className="attendance-table">
                  <thead>
                    <tr>
                      <th>Day</th>
                      <th>Date</th>
                      <th>Time</th>
                      <th>Subject</th>
                      <th>Status</th>
                      <th>Remarks</th>
                    </tr>
                  </thead>
                  <tbody>
                    {attendance.map((record, index) => (
                      <tr key={record._id || index}>
                        <td><strong>{record.day}</strong></td>
                        <td>{formatDate(record.date)}</td>
                        <td>
                          <span className="time-text">{record.timing}</span>
                        </td>
                        <td>
                          <strong>{record.subject}</strong>
                        </td>
                        <td>
                          <span
                            className={`status-badge ${
                              record.status.toLowerCase() === "present"
                                ? "present"
                                : "absent"
                            }`}
                          >
                            <span className="status-dot" />
                            {record.status}
                          </span>
                        </td>
                        <td>
                          <span className="remarks-text">
                            {record.remarks || "No remarks"}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default Attendence;
