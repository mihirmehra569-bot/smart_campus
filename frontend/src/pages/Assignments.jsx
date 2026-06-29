import React, { useState } from "react";
import "./assignments.css";

// Material Icons
import AssignmentIcon from "@mui/icons-material/Assignment";
import QuizIcon from "@mui/icons-material/Quiz";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import TaskAltIcon from "@mui/icons-material/TaskAlt";
import TimerIcon from "@mui/icons-material/Timer";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import HelpIcon from "@mui/icons-material/Help";
import StarsIcon from "@mui/icons-material/Stars";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ErrorIcon from "@mui/icons-material/Error";

const Assignments = () => {
  const [activeTab, setActiveTab] = useState("assignments");

  // State-driven assignments list
  const [assignments, setAssignments] = useState([
    {
      id: 1,
      subject: "Operating System",
      subjectCode: "sub-os",
      title: "Round Robin CPU Scheduling Simulation",
      dueDate: "28 June 2026",
      maxMarks: 10,
      status: "Graded",
      grade: "9/10",
      questions: [
        "1. Write a program in C or C++ to simulate Round Robin scheduling for 5 processes with random burst times.",
        "2. Compute average Turnaround Time and average Waiting Time for time quanta Q = 2ms, 4ms, and 10ms.",
        "3. Provide a brief analysis of how the value of Q affects context switching overhead."
      ],
      submissionText: "Pre-submitted code file using process struct arrays.",
    },
    {
      id: 2,
      subject: "DAA",
      subjectCode: "sub-daa",
      title: "Dijkstra Shortest Path Implementation",
      dueDate: "30 June 2026",
      maxMarks: 10,
      status: "Submitted",
      questions: [
        "1. Implement Dijkstra's algorithm using an adjacency matrix representation.",
        "2. Trace the shortest paths from source Node A to all other nodes in the graph provided in the lecture slides.",
        "3. Compare the time complexity of using a simple array vs. a min-heap for extracting the minimum vertex."
      ],
      submissionText: "My submission for Dijkstra implementation attached as zip.",
    },
    {
      id: 3,
      subject: "COA",
      subjectCode: "sub-coa",
      title: "8085 Assembly Language: 16-Bit Addition",
      dueDate: "03 July 2026",
      maxMarks: 10,
      status: "Pending",
      questions: [
        "1. Write an 8085 assembly language program to add two 16-bit numbers stored in memory locations 2500H and 2502H.",
        "2. Store the result at location 2504H and handle any carry flag changes.",
        "3. Draw a neat flowchart mapping the registers used during execution."
      ],
      submissionText: "",
    },
    {
      id: 4,
      subject: "DBMS",
      subjectCode: "sub-dbms",
      title: "Database Normalization Case Study",
      dueDate: "05 July 2026",
      maxMarks: 10,
      status: "Pending",
      questions: [
        "1. Given the relation R(A, B, C, D, E, F) and functional dependencies F = {A->B, C->D, AC->E, B->F}, identify the candidate keys.",
        "2. Determine the highest normal form of the relation (1NF, 2NF, or 3NF).",
        "3. Decompose the relation into BCNF while preserving dependencies, if applicable."
      ],
      submissionText: "",
    },
  ]);

  // State-driven quizzes list
  const [quizzes, setQuizzes] = useState([
    {
      id: "q-1",
      subject: "Operating Systems",
      title: "CPU Scheduling Algorithms Practice",
      questionsCount: 3,
      timeLimit: "3 Mins",
      status: "Not Taken",
      score: null,
      questions: [
        {
          id: 1,
          question: "What is the turnaround time of a process?",
          options: [
            "A) Submission time minus Completion time",
            "B) Completion time minus Submission time",
            "C) Waiting time minus Service time",
            "D) Completion time minus Waiting time"
          ],
          correctIndex: 1,
          explanation: "Turnaround time is the total duration from the moment a process is submitted to the moment it completes execution (Turnaround = Completion Time - Arrival Time)."
        },
        {
          id: 2,
          question: "Which CPU scheduling algorithm can potentially lead to starvation for long processes?",
          options: [
            "A) Round Robin",
            "B) First Come First Served",
            "C) Shortest Job First (Non-preemptive)",
            "D) Shortest Remaining Time First"
          ],
          correctIndex: 3,
          explanation: "Shortest Remaining Time First (preemptive SJF) will continuously schedule newly arrived shorter processes, causing longer processes to starve."
        },
        {
          id: 3,
          question: "In Round Robin scheduling, if the time quantum is set extremely large, it behaves like:",
          options: [
            "A) First Come First Served (FCFS)",
            "B) Shortest Job First (SJF)",
            "C) Priority Scheduling",
            "D) Last In First Served"
          ],
          correctIndex: 0,
          explanation: "If the time quantum is larger than the longest CPU burst, no preemption occurs, and processes execute to completion in the order they arrived (FCFS)."
        }
      ]
    },
    {
      id: "q-2",
      subject: "Database Systems",
      title: "Relational Normalization Forms",
      questionsCount: 3,
      timeLimit: "3 Mins",
      status: "Not Taken",
      score: null,
      questions: [
        {
          id: 1,
          question: "Which normal form specifically addresses multi-valued dependencies?",
          options: [
            "A) Second Normal Form (2NF)",
            "B) Third Normal Form (3NF)",
            "C) Boyce-Codd Normal Form (BCNF)",
            "D) Fourth Normal Form (4NF)"
          ],
          correctIndex: 3,
          explanation: "Fourth Normal Form (4NF) eliminates multi-valued dependencies, which occur when one attribute independently determines multiple values of another attribute."
        },
        {
          id: 2,
          question: "A database table is in 2NF if it is in 1NF and:",
          options: [
            "A) Has no transitive dependencies",
            "B) Has no partial dependencies (every non-prime attribute is fully dependent on the primary key)",
            "C) Has no multi-valued attributes",
            "D) Possesses a unique primary key"
          ],
          correctIndex: 1,
          explanation: "Second Normal Form (2NF) requires that there are no partial dependencies, meaning no non-prime attribute depends on only a subset of a composite primary key."
        },
        {
          id: 3,
          question: "What is the critical constraint of Boyce-Codd Normal Form (BCNF)?",
          options: [
            "A) For every functional dependency X -> Y, X must be a superkey",
            "B) For every functional dependency X -> Y, Y must be a prime attribute",
            "C) The table must only contain numeric primary keys",
            "D) No primary key can contain more than two attributes"
          ],
          correctIndex: 0,
          explanation: "BCNF is a stricter version of 3NF. It states that for any non-trivial functional dependency X -> Y, X must be a candidate key or a superkey."
        }
      ]
    }
  ]);

  // Submission Modal State
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [submissionInput, setSubmissionInput] = useState("");
  const [uploadedFile, setUploadedFile] = useState(null);

  // Active Quiz State
  const [activeQuiz, setActiveQuiz] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [quizScoreReport, setQuizScoreReport] = useState(null);

  // Open submission portal
  const handleOpenSubmit = (assignment) => {
    setSelectedAssignment(assignment);
    setSubmissionInput(assignment.submissionText || "");
    setUploadedFile(null);
  };

  // Confirm submission
  const handleConfirmSubmit = () => {
    if (!submissionInput.trim()) {
      alert("Please write a text description or upload a file for your assignment.");
      return;
    }

    setAssignments((prev) =>
      prev.map((item) =>
        item.id === selectedAssignment.id
          ? { ...item, status: "Submitted", submissionText: submissionInput }
          : item
      )
    );

    setSelectedAssignment(null);
  };

  // Mock file selector
  const triggerMockUpload = () => {
    setUploadedFile({ name: "practice-assignment-submission.zip" });
  };

  // Start Quiz
  const handleStartQuiz = (quiz) => {
    setActiveQuiz(quiz);
    setCurrentQuestionIndex(0);
    setSelectedAnswers({});
    setQuizScoreReport(null);
  };

  // Select Option
  const handleSelectOption = (questionId, optionIndex) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionId]: optionIndex
    }));
  };

  // Quiz Navigation
  const handleNextQuestion = () => {
    if (currentQuestionIndex < activeQuiz.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePrevQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  // Finish and Grade Quiz
  const handleFinishQuiz = () => {
    let correctCount = 0;
    activeQuiz.questions.forEach((q) => {
      if (selectedAnswers[q.id] === q.correctIndex) {
        correctCount++;
      }
    });

    const percent = Math.round((correctCount / activeQuiz.questions.length) * 100);
    const scoreStr = `${correctCount}/${activeQuiz.questions.length} (${percent}%)`;

    // Save final report
    setQuizScoreReport({
      correctCount,
      totalCount: activeQuiz.questions.length,
      percentage: percent,
    });

    // Update main quizzes state
    setQuizzes((prev) =>
      prev.map((q) =>
        q.id === activeQuiz.id
          ? { ...q, status: "Graded", score: scoreStr }
          : q
      )
    );
  };

  const handleCloseQuiz = () => {
    setActiveQuiz(null);
    setQuizScoreReport(null);
  };

  return (
    <div className="assignments-container">
      {/* Page Header */}
      <div className="assignments-header">
        <h1 className="assignments-title">Assignments & Quizzes</h1>
        <p className="assignments-subtitle">
          Submit your practice assignments and take interactive self-grading quizzes to check your subject concepts.
        </p>
      </div>

      {/* Tabs navigation */}
      <div className="tabs-navigation">
        <button
          className={`tab-nav-btn ${activeTab === "assignments" ? "active" : ""}`}
          onClick={() => setActiveTab("assignments")}
        >
          Practice Assignments
        </button>
        <button
          className={`tab-nav-btn ${activeTab === "quizzes" ? "active" : ""}`}
          onClick={() => setActiveTab("quizzes")}
        >
          Interactive Quizzes
        </button>
      </div>

      {/* TAB 1: PRACTICE ASSIGNMENTS */}
      {activeTab === "assignments" && (
        <div className="assignments-grid">
          {assignments.map((item) => (
            <div key={item.id} className={`assignment-card ${item.subjectCode}`}>
              <div>
                <div className="card-header-info">
                  <span className="subject-badge">{item.subject}</span>
                  <span
                    className={`status-badge ${
                      item.status === "Graded"
                        ? "graded"
                        : item.status === "Submitted"
                        ? "submitted"
                        : "pending"
                    }`}
                  >
                    {item.status} {item.status === "Graded" && `(${item.grade})`}
                  </span>
                </div>
                <h3 className="card-title">{item.title}</h3>

                <div className="card-meta-list">
                  <div className="meta-item">
                    <CalendarMonthIcon className="meta-icon" />
                    <span>
                      Due Date: <strong>{item.dueDate}</strong>
                    </span>
                  </div>
                  <div className="meta-item">
                    <StarsIcon className="meta-icon" />
                    <span>
                      Max Marks: <strong>{item.maxMarks} Points</strong>
                    </span>
                  </div>
                </div>

                <div style={{ marginTop: "14px", marginBottom: "20px" }}>
                  <h4 className="practice-details-title">Practice Questions:</h4>
                  <ul className="practice-questions-list">
                    {item.questions.map((q, idx) => (
                      <li key={idx}>{q}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="card-actions-wrapper">
                {item.status === "Pending" ? (
                  <button
                    className="primary-card-btn"
                    onClick={() => handleOpenSubmit(item)}
                  >
                    Submit Practice
                  </button>
                ) : (
                  <button
                    className="primary-card-btn action-success"
                    onClick={() => handleOpenSubmit(item)}
                  >
                    Resubmit Practice
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 2: INTERACTIVE QUIZZES */}
      {activeTab === "quizzes" && (
        <div className="quizzes-grid">
          {quizzes.map((quiz) => (
            <div key={quiz.id} className="quiz-card">
              <div>
                <div className="card-header-info">
                  <span className="subject-badge">{quiz.subject}</span>
                  <span
                    className={`status-badge ${
                      quiz.status === "Graded" ? "graded" : "pending"
                    }`}
                  >
                    {quiz.status === "Graded" ? `Taken (${quiz.score})` : "Not Taken"}
                  </span>
                </div>
                <h3 className="card-title">{quiz.title}</h3>

                <div className="card-meta-list">
                  <div className="meta-item">
                    <HelpIcon className="meta-icon" />
                    <span>
                      Questions: <strong>{quiz.questionsCount} MCQs</strong>
                    </span>
                  </div>
                  <div className="meta-item">
                    <TimerIcon className="meta-icon" />
                    <span>
                      Time Limit: <strong>{quiz.timeLimit}</strong>
                    </span>
                  </div>
                </div>
              </div>

              <div className="card-actions-wrapper">
                <button
                  className="primary-card-btn"
                  onClick={() => handleStartQuiz(quiz)}
                >
                  {quiz.status === "Graded" ? "Retake Quiz" : "Start Quiz"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* SUBMISSION MODAL OVERLAY */}
      {selectedAssignment && (
        <div className="modal-overlay">
          <div className="modal-content-box">
            <div className="modal-header">
              <h3 className="modal-title">Submit: {selectedAssignment.title}</h3>
              <p className="modal-desc">
                Provide text notes, code solutions, or drop your practice archive below.
              </p>
            </div>

            <div className="modal-body">
              <div className="modal-form-group">
                <label htmlFor="solution-input">Text Solution / Notes</label>
                <textarea
                  id="solution-input"
                  placeholder="Paste your source code, algorithms, or answers here..."
                  value={submissionInput}
                  onChange={(e) => setSubmissionInput(e.target.value)}
                />
              </div>

              <div className="modal-file-upload-box" onClick={triggerMockUpload}>
                <CloudUploadIcon className="upload-icon" />
                <p className="upload-text">Drag & drop or Click to choose files (.zip, .pdf, .txt)</p>
                {uploadedFile ? (
                  <div className="upload-filename">Selected: {uploadedFile.name}</div>
                ) : (
                  selectedAssignment.status !== "Pending" && (
                    <div className="upload-filename" style={{ color: "#027a48" }}>
                      Already uploaded: project-submission.zip
                    </div>
                  )
                )}
              </div>
            </div>

            <div className="modal-footer">
              <button
                className="modal-btn-cancel"
                onClick={() => setSelectedAssignment(null)}
              >
                Cancel
              </button>
              <button className="modal-btn-submit" onClick={handleConfirmSubmit}>
                Confirm Submit
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FULLSCREEN QUIZ PLAYER OVERLAY */}
      {activeQuiz && (
        <div className="quiz-fullscreen-overlay">
          <div className="quiz-content-frame">
            {quizScoreReport === null ? (
              /* LIVE QUIZ SCREEN */
              <>
                <div className="quiz-progress-wrapper">
                  <div className="quiz-progress-text">
                    <span>
                      Quiz: <strong>{activeQuiz.title}</strong>
                    </span>
                    <span>
                      Question {currentQuestionIndex + 1} of {activeQuiz.questions.length}
                    </span>
                  </div>
                  <div className="quiz-progress-bar-bg">
                    <div
                      className="quiz-progress-bar-fill"
                      style={{
                        width: `${
                          ((currentQuestionIndex + 1) / activeQuiz.questions.length) * 100
                        }%`,
                      }}
                    ></div>
                  </div>
                </div>

                <div className="quiz-question-box">
                  <h3 className="quiz-question-title">
                    {activeQuiz.questions[currentQuestionIndex].question}
                  </h3>

                  <div className="quiz-options-list">
                    {activeQuiz.questions[currentQuestionIndex].options.map((opt, idx) => {
                      const qId = activeQuiz.questions[currentQuestionIndex].id;
                      const isSelected = selectedAnswers[qId] === idx;
                      return (
                        <button
                          key={idx}
                          className={`quiz-option-button ${isSelected ? "selected" : ""}`}
                          onClick={() => handleSelectOption(qId, idx)}
                        >
                          <span className="option-letter">
                            {String.fromCharCode(65 + idx)}
                          </span>
                          {opt.substring(3)}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="quiz-player-footer">
                  <button
                    className="quiz-nav-btn prev"
                    onClick={handlePrevQuestion}
                    disabled={currentQuestionIndex === 0}
                  >
                    Previous
                  </button>

                  <button
                    className="quiz-nav-btn prev"
                    onClick={handleCloseQuiz}
                    style={{ marginLeft: "auto", marginRight: "10px" }}
                  >
                    Quit Quiz
                  </button>

                  {currentQuestionIndex < activeQuiz.questions.length - 1 ? (
                    <button className="quiz-nav-btn next" onClick={handleNextQuestion}>
                      Next Question
                    </button>
                  ) : (
                    <button className="quiz-nav-btn finish" onClick={handleFinishQuiz}>
                      Submit Quiz
                    </button>
                  )}
                </div>
              </>
            ) : (
              /* QUIZ SCORE REPORT & KEY REVIEW SCREEN */
              <div className="quiz-results-box">
                <StarsIcon className="results-icon" />
                <h2 className="results-heading">Quiz Completed!</h2>

                <div className="score-display-wrapper">
                  <p className="score-text">
                    {quizScoreReport.correctCount} / {quizScoreReport.totalCount}
                  </p>
                  <p className="score-desc">
                    You scored <strong>{quizScoreReport.percentage}%</strong>
                  </p>
                </div>

                <h3 className="review-header">Detailed Question Review:</h3>
                <div style={{ maxHeight: "40vh", overflowY: "auto", marginBottom: "20px" }}>
                  {activeQuiz.questions.map((q) => {
                    const chosenIdx = selectedAnswers[q.id];
                    const isCorrect = chosenIdx === q.correctIndex;
                    return (
                      <div key={q.id} className="review-item">
                        <h4 className="review-q-title">
                          Q{q.id}. {q.question}
                        </h4>

                        <div
                          className={`review-option-check ${
                            isCorrect ? "correct" : "incorrect"
                          }`}
                        >
                          {isCorrect ? (
                            <>
                              <CheckCircleIcon style={{ fontSize: "1rem" }} />
                              Correct Option: <strong>{q.options[q.correctIndex]}</strong>
                            </>
                          ) : (
                            <>
                              <ErrorIcon style={{ fontSize: "1rem" }} />
                              Incorrect Choice. You selected:{" "}
                              <strong>
                                {chosenIdx !== undefined
                                  ? q.options[chosenIdx]
                                  : "No option selected"}
                              </strong>
                            </>
                          )}
                        </div>

                        {!isCorrect && (
                          <div
                            className="review-option-check correct"
                            style={{ marginTop: "6px" }}
                          >
                            <CheckCircleIcon style={{ fontSize: "1rem" }} />
                            Correct Option is: <strong>{q.options[q.correctIndex]}</strong>
                          </div>
                        )}

                        <div className="review-explanation">
                          <strong>Concept Explanation:</strong> {q.explanation}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <button className="close-results-btn" onClick={handleCloseQuiz}>
                  Back to Quiz Board
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Assignments;
