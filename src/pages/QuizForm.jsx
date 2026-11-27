import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import "../quiz.css";

export default function QuizForm() {
  const { subject } = useParams();
  const navigate = useNavigate();

  // Convert frontend route names to EXACT MongoDB subject names
  const subjectMap = {
    // Data Structure
    DataStructure: "Data Structure",
    "Data Structure": "Data Structure",

    // OOP
    OOP: "Object Oriented Programming",
    ObjectOrientedProgramming: "Object Oriented Programming",
    "Object Oriented Programming": "Object Oriented Programming",

    // DBMS
    DBMS: "Database Management System",
    DatabaseManagementSystem: "Database Management System",
    "Database Management System": "Database Management System",

    // Probability & Statistics
    ProbabilityStatistics: "Probability & Statistics",
    ProbabilityAndStatistics: "Probability & Statistics",
    "Probability&Statistics": "Probability & Statistics",
    "Probability & Statistics": "Probability & Statistics",

    // Web Technology
    WebTechnology: "Web Technology",
    WebTechnologies: "Web Technology",
    "Web Technology": "Web Technology"
  };

  const formattedSubject =
    subjectMap[subject] || decodeURIComponent(subject);

  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        console.log("Frontend subject:", subject);
        console.log("MongoDB subject:", formattedSubject);

        const url = https://basic-quiz-application.onrender.com/api/quiz/${encodeURIComponent(
          formattedSubject
        )}`;

        console.log("Request URL:", url);

        const res = await axios.get(url);

        console.log("Questions:", res.data);

        const data = res.data.slice(0, 5);

        setQuestions(data);
        setAnswers(new Array(data.length).fill(""));
        setError("");

        if (data.length === 0) {
          setError("No questions available for this subject");
        }
      } catch (err) {
        console.error("Error fetching questions:", err);

        setQuestions([]);
        setError("Unable to load questions");
      }
    };

    fetchQuestions();
  }, [subject, formattedSubject]);

  const handleSubmit = () => {
    if (answers.includes("")) {
      setError("Please attempt all questions before submitting");
      return;
    }

    let score = 0;

    questions.forEach((q, i) => {
      if (answers[i] === q.answer) {
        score++;
      }
    });

    navigate("/result", {
      state: {
        score,
        total: questions.length
      }
    });
  };

  const progress =
    questions.length > 0
      ? (answers.filter((a) => a !== "").length /
          questions.length) *
        100
      : 0;

  return (
    <>
      <div className="header-bar"></div>

      <div className="quiz-container">

        <h2 className="quiz-title">
          {formattedSubject} Quiz
        </h2>

        <div className="progress-container">
          <div
            className="progress-bar"
            style={{
              width: `${progress}%`
            }}
          ></div>
        </div>

        {error && (
          <p className="error-text">
            {error}
          </p>
        )}

        {questions.map((q, i) => (
          <div
            className="question-box"
            key={q._id || i}
          >
            <h4>
              {i + 1}. {q.question}
            </h4>

            {q.options.map((opt, index) => (
              <label
                key={index}
                className="option"
              >
                <input
                  type="radio"
                  name={`q${i}`}
                  value={opt}
                  onChange={() => {
                    const newAnswers = [...answers];

                    newAnswers[i] = opt;

                    setAnswers(newAnswers);
                    setError("");
                  }}
                />

                {opt}
              </label>
            ))}
          </div>
        ))}

        {questions.length > 0 && (
          <button onClick={handleSubmit}>
            Submit Quiz
          </button>
        )}

      </div>
    </>
  );
}
