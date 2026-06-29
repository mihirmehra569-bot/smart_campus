import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcrypt";
import Lecture from "./models/Lecture.js";
import User from "./models/User.js";
import Attendance from "./models/Attendance.js";
import Timetable from "./models/Timetable.js";
import Notice from "./models/Notice.js";
import Event from "./models/Event.js";

dotenv.config();

const dummyLectures = [
  // B.Tech Lectures (categorized by semester)
  {
    title: "Operating System - CPU Scheduling",
    course: "btech",
    semester: 1,
    instructor: "Ankita Gupta",
    duration: "1 hr",
    timing: "09:00 AM - 10:00 AM",
    room: "ET-102"
  },
  {
    title: "Computer Organization & Architecture",
    course: "btech",
    semester: 2,
    instructor: "DR-Mandeep Kaur",
    duration: "1 hr",
    timing: "10:00 AM - 11:00 AM",
    room: "ET-101"
  },
  {
    title: "Design & Analysis of Algorithms",
    course: "btech",
    semester: 3,
    instructor: "Sarbjeet Kaur",
    duration: "1 hr",
    timing: "11:35 AM - 12:40 PM",
    room: "ET-103"
  },
  {
    title: "Engineering Mathematics-3",
    course: "btech",
    semester: 3,
    instructor: "Damanpreet Kaur",
    duration: "1 hr",
    timing: "12:45 PM - 01:50 PM",
    room: "ET-104"
  },
  {
    title: "OS Lab - Process Sync",
    course: "btech",
    semester: 4,
    instructor: "Himanshu",
    duration: "2 hrs",
    timing: "03:05 PM - 05:00 PM",
    room: "Lab-1"
  },

  // BCA Lectures (categorized by semester)
  {
    title: "Programming in C - Pointers",
    course: "bca",
    semester: 1,
    instructor: "Dr. Rajesh Kumar",
    duration: "1 hr",
    timing: "09:00 AM - 10:00 AM",
    room: "IT-201"
  },
  {
    title: "Data Structures - Graph Theory",
    course: "bca",
    semester: 2,
    instructor: "Prof. Amit Sharma",
    duration: "1 hr",
    timing: "10:00 AM - 11:00 AM",
    room: "IT-202"
  },
  {
    title: "Database Management Systems",
    course: "bca",
    semester: 3,
    instructor: "Er. Sneha Kapoor",
    duration: "1 hr",
    timing: "11:35 AM - 12:40 PM",
    room: "IT-203"
  },
  {
    title: "Java Programming - OOP Concepts",
    course: "bca",
    semester: 3,
    instructor: "Er. Sneha Kapoor",
    duration: "1 hr",
    timing: "01:00 PM - 02:00 PM",
    room: "IT-203"
  },

  // BBA Lectures (categorized by semester)
  {
    title: "Principles of Management",
    course: "bba",
    semester: 1,
    instructor: "Dr. Rajesh Kumar",
    duration: "1 hr",
    timing: "09:30 AM - 10:30 AM",
    room: "MS-301"
  },
  {
    title: "Business Economics",
    course: "bba",
    semester: 2,
    instructor: "Prof. Amit Sharma",
    duration: "1 hr",
    timing: "10:45 AM - 11:45 AM",
    room: "MS-302"
  },
  {
    title: "Financial Accounting",
    course: "bba",
    semester: 3,
    instructor: "Dr. Rajesh Kumar",
    duration: "1 hr",
    timing: "12:00 PM - 01:00 PM",
    room: "MS-301"
  },

  // B.Pharma Lectures (categorized by semester)
  {
    title: "Human Anatomy and Physiology I",
    course: "bpharma",
    semester: 1,
    instructor: "Dr. Rajesh Kumar",
    duration: "1.5 hrs",
    timing: "09:00 AM - 10:30 AM",
    room: "PH-401"
  },
  {
    title: "Pharmaceutical Inorganic Chemistry",
    course: "bpharma",
    semester: 2,
    instructor: "Er. Sneha Kapoor",
    duration: "1 hr",
    timing: "11:00 AM - 12:00 PM",
    room: "PH-402"
  },
  {
    title: "Pharmaceutics I - Liquid Dosage Forms",
    course: "bpharma",
    semester: 3,
    instructor: "Ankita Gupta",
    duration: "1 hr",
    timing: "01:00 PM - 02:00 PM",
    room: "PH-401"
  },

  // D.Pharma Lectures (categorized by year)
  {
    title: "Pharmaceutics - I Introduction",
    course: "dpharma",
    year: 1,
    instructor: "Ankita Gupta",
    duration: "1 hr",
    timing: "09:30 AM - 10:30 AM",
    room: "PH-101"
  },
  {
    title: "Pharmacognosy - Natural Drugs",
    course: "dpharma",
    year: 1,
    instructor: "Sarbjeet Kaur",
    duration: "1.5 hrs",
    timing: "11:00 AM - 12:30 PM",
    room: "PH-102"
  },
  {
    title: "Biochemistry & Clinical Pathology",
    course: "dpharma",
    year: 2,
    instructor: "Himanshu",
    duration: "1 hr",
    timing: "02:00 PM - 03:00 PM",
    room: "PH-101"
  }
];

const seedDatabase = async () => {
  try {
    const mongoUrl = process.env.MONGO_URL;
    if (!mongoUrl) {
      throw new Error("MONGO_URL is not defined in environment variables");
    }

    console.log("Connecting to database for seeding...");
    await mongoose.connect(mongoUrl);
    console.log("Connected successfully!");

    console.log("Clearing existing lectures...");
    await Lecture.deleteMany({});
    console.log("Lecture collection cleared.");

    console.log("Clearing existing users...");
    await User.deleteMany({});
    console.log("User collection cleared.");

    console.log("Inserting dummy lectures with semester/year tags...");
    await Lecture.insertMany(dummyLectures);
    console.log("Lectures inserted successfully!");

    console.log("Hashing passwords for default accounts...");
    const salt = await bcrypt.genSalt(10);
    const hashedAdminPassword = await bcrypt.hash("AdminPassword123", salt);
    const hashedStudentPassword = await bcrypt.hash("StudentPassword123", salt);

    console.log("Creating default Admin user...");
    const adminUser = new User({
      name: "Smart Campus Admin",
      email: "admin@smartcampus.com",
      password: hashedAdminPassword,
      role: "admin"
    });
    await adminUser.save();
    console.log("Admin user created successfully!");

    console.log("Creating default Student user...");
    const studentUser = new User({
      name: "Smart Campus Student",
      email: "student@smartcampus.com",
      password: hashedStudentPassword,
      role: "student"
    });
    await studentUser.save();
    console.log("Student user created successfully!");

    console.log("Seeding student attendance records...");
    const courseSemestersMap = {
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
    const statuses = ["Present", "Present", "Present", "Absent", "Present", "Present", "Present", "Present", "Absent", "Present", "Present", "Present"];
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

    const dates = [
      { date: new Date("2026-06-08T10:00:00Z"), day: "Monday" },
      { date: new Date("2026-06-09T10:00:00Z"), day: "Tuesday" },
      { date: new Date("2026-06-10T10:00:00Z"), day: "Wednesday" },
      { date: new Date("2026-06-11T10:00:00Z"), day: "Thursday" },
      { date: new Date("2026-06-12T10:00:00Z"), day: "Friday" },
      { date: new Date("2026-06-15T10:00:00Z"), day: "Monday" },
      { date: new Date("2026-06-16T10:00:00Z"), day: "Tuesday" },
      { date: new Date("2026-06-17T10:00:00Z"), day: "Wednesday" },
      { date: new Date("2026-06-18T10:00:00Z"), day: "Thursday" },
      { date: new Date("2026-06-19T10:00:00Z"), day: "Friday" },
      { date: new Date("2026-06-22T10:00:00Z"), day: "Monday" },
      { date: new Date("2026-06-23T10:00:00Z"), day: "Tuesday" }
    ];

    console.log("Clearing existing attendance records...");
    await Attendance.deleteMany({});

    const attendanceRecords = [];
    for (const [crs, groups] of Object.entries(courseSemestersMap)) {
      groups.forEach((group) => {
        const { semester, year, subjects } = group;
        subjects.forEach((subject) => {
          dates.forEach((d, idx) => {
            let status = statuses[idx];
            let remark = remarks[idx];

            // Add variation for visual realism
            if ((subject.length + idx) % 5 === 0) {
              status = "Absent";
              remark = "Absent - Personal reason";
            } else if ((subject.length + idx) % 7 === 0) {
              status = "Absent";
              remark = "Absent - Unwell";
            } else {
              status = "Present";
              remark = remarks[idx] === "Absent - Unwell" || remarks[idx] === "Absent - Personal emergency"
                ? "Regular class attendance"
                : remarks[idx];
            }

            const timings = [
              "09:00 AM - 10:00 AM",
              "10:00 AM - 11:00 AM",
              "11:35 AM - 12:40 PM",
              "12:45 PM - 01:50 PM",
              "02:00 PM - 03:00 PM",
              "03:05 PM - 04:05 PM"
            ];
            let timing = timings[idx % timings.length];

            attendanceRecords.push({
              studentId: studentUser._id,
              course: crs,
              semester,
              year,
              subject,
              date: d.date,
              day: d.day,
              timing,
              status,
              remarks: remark
            });
          });
        });
      });
    }

    await Attendance.insertMany(attendanceRecords);
    console.log(`Seeded ${attendanceRecords.length} attendance records successfully!`);

    console.log("Seeding weekly timetable schedules...");

    const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
    const schedTimings = [
      "09:00 AM - 10:00 AM",
      "10:00 AM - 11:00 AM",
      "11:35 AM - 12:40 PM",
      "12:45 PM - 01:50 PM",
      "03:05 PM - 04:10 PM"
    ];
    const instructors = ["Ankita Gupta", "Dr. Rajesh Kumar", "Prof. Amit Sharma", "Er. Sneha Kapoor", "Sarbjeet Kaur", "Himanshu"];
    const rooms = ["ET-101", "ET-102", "ET-103", "ET-104", "IT-201", "IT-202", "MS-301", "PH-401"];

    console.log("Clearing existing timetable records...");
    await Timetable.deleteMany({});

    const timetableRecords = [];
    for (const [courseId, groups] of Object.entries(courseSemestersMap)) {
      groups.forEach((group) => {
        const { semester, year, subjects } = group;
        days.forEach((day, dayIdx) => {
          schedTimings.forEach((tVal, timeIdx) => {
            const subjIdx = (dayIdx * 2 + timeIdx) % subjects.length;
            const subject = subjects[subjIdx];
            const instructor = instructors[(dayIdx + timeIdx) % instructors.length];
            const room = rooms[(dayIdx * 3 + timeIdx) % rooms.length];

            timetableRecords.push({
              course: courseId,
              semester,
              year,
              day,
              subject,
              timing: tVal,
              instructor,
              room
            });
          });
        });
      });
    }

    await Timetable.insertMany(timetableRecords);
    console.log(`Seeded ${timetableRecords.length} timetable records successfully!`);

    console.log("Seeding campus announcements / notices...");
    const dummyNotices = [
      {
        title: "Summer Internship Placement Drive 2026",
        content: "The Training & Placement Cell is hosting a campus recruitment drive for summer internship roles with top tech firms including Microsoft, Google, and Amazon. Eligible courses: B.Tech (CSE/IT) and BCA. Registration link is active on the student dashboard. Submit your updated resumes by 28th June 2026, 5:00 PM.",
        category: "Placement",
        postedBy: "Training & Placement Officer",
        date: new Date("2026-06-23T09:00:00Z")
      },
      {
        title: "Registration Open for Supplementary Exams",
        content: "All students with active backlogs or supplementary exams for odd semesters are hereby notified that the registration forms are available online. Form submission and fee clearance at the accounts department must be completed before July 5th, 2026. Late registrations will not be entertained.",
        category: "Exam",
        postedBy: "Controller of Examinations",
        date: new Date("2026-06-22T10:00:00Z")
      },
      {
        title: "National Level AI & Machine Learning Workshop",
        content: "The Department of Computer Science and Engineering is organizing a 3-day hands-on workshop on Applied Artificial Intelligence and Machine Learning. Guest speaker: Dr. Elizabeth Vance from Stanford AI Labs. Register at CSE block lab 4. Participation certificates and refreshments will be provided.",
        category: "Event",
        postedBy: "Head of CSE Department",
        date: new Date("2026-06-20T11:00:00Z")
      },
      {
        title: "Revised Academic Calendar - Monsoon Semester",
        content: "Please find the revised academic calendar for the ongoing Monsoon semester. Regular classes will remain suspended from July 10th to July 15th for the Annual Cultural Festival. Compensatory lecture timings will be shared by department heads individually.",
        category: "Academic",
        postedBy: "Office of Dean Academics",
        date: new Date("2026-06-18T12:00:00Z")
      },
      {
        title: "Placement Guidelines and Mock Interview Sessions",
        content: "A mandatory seminar on Resume Building, Grooming Standards, and Mock Interviews will take place on Friday in Seminar Hall 1 at 2:00 PM. Attendance is compulsory for all pre-final and final year students of B.Tech, BCA, and BBA courses.",
        category: "Placement",
        postedBy: "Training & Placement Officer",
        date: new Date("2026-06-15T14:00:00Z")
      }
    ];

    console.log("Clearing existing notice records...");
    await Notice.deleteMany({});

    await Notice.insertMany(dummyNotices);
    console.log(`Seeded ${dummyNotices.length} notice records successfully!`);

    console.log("Clearing existing event records...");
    await Event.deleteMany({});
    const dummyEvents = [
      {
        title: "TechHack 2026 - 36-Hour Hackathon",
        description: "Unleash your creativity and coding skills at TechHack 2026, the biggest campus hackathon of the year. Build innovative solutions for real-world problems in domains like healthcare, education, smart cities, and sustainability.",
        category: "Technical",
        date: new Date(Date.now() + 3600000 * 24 * 10),
        time: "09:00 AM (Day 1) to 09:00 PM (Day 2)",
        location: "Main Auditorium & Computing Lab 4",
        organizer: "Computer Science Student Society"
      },
      {
        title: "Koshish 2026 - Annual Social-Cultural Welfare Fest",
        description: "Koshish 2026 is our annual social-cultural welfare fest. It hosts a series of inter-college dramatics, street plays (Nukkad Natak), classical singing showdowns, and charity art exhibitions. All proceeds go toward sponsoring elementary education for underprivileged children.",
        category: "Cultural",
        date: new Date(Date.now() + 3600000 * 24 * 5),
        time: "10:00 AM - 08:00 PM",
        location: "Campus Amphitheater",
        organizer: "Koshish Social Society"
      },
      {
        title: "Ehsaas 2026 - A Night of Poetry & Ghazals",
        description: "Experience the beauty of Urdu and Hindi literature through moving poetry slams, Shayari recitations, and classical Ghazal performances by renowned student artists and special guest poets.",
        category: "Cultural",
        date: new Date(Date.now() + 3600000 * 24 * 12),
        time: "06:00 PM - 09:30 PM",
        location: "Seminar Hall A",
        organizer: "Literary & Dramatic Club"
      },
      {
        title: "Inter-College Cricket Championship",
        description: "Watch our home team compete against other top engineering and computer science colleges in the annual T20 Cricket Championship.",
        category: "Sports",
        date: new Date(Date.now() + 3600000 * 24 * 3),
        time: "09:30 AM - 01:30 PM",
        location: "Campus Sports Oval",
        organizer: "Department of Physical Education"
      },
      {
        title: "AI & Machine Learning: Future Frontiers Seminar",
        description: "Join us for an enlightening lecture from Dr. Ronald Vance, senior AI researcher, on the latest breakthroughs in generative language systems.",
        category: "Seminar",
        date: new Date(Date.now() + 3600000 * 24 * 7),
        time: "02:30 PM - 04:30 PM",
        location: "Seminar Hall B (Block 2)",
        organizer: "Research & Development Cell"
      },
      {
        title: "React & Modern Web Design Boot Camp Workshop",
        description: "A hands-on coding workshop for beginners looking to build responsive React web applications.",
        category: "Workshop",
        date: new Date(Date.now() + 3600000 * 24 * 2),
        time: "10:00 AM - 04:00 PM",
        location: "IT block Lab 1",
        organizer: "Web Developers Club"
      }
    ];
    await Event.insertMany(dummyEvents);
    console.log(`Seeded ${dummyEvents.length} event records successfully!`);

    await mongoose.disconnect();
    console.log("Disconnected from database.");
    process.exit(0);
  } catch (error) {
    console.error("Seeding Error:", error);
    process.exit(1);
  }
};

seedDatabase();
