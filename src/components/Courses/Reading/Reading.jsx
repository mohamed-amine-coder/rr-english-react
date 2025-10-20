import React, { useState, useEffect } from "react";
import "./Reading.css";
import Navbar from "../../Home/Home-jsx/Navbar";
import { readingData } from "./readingData";
import { auth } from "../../../js/firebase";
import { useNavigate } from "react-router-dom";
import { updateUserProgress, getUserProgress } from "../../../js/firestoreUtils";

function Reading() {
  const chunkSize = 2;
  const navigate = useNavigate();

  const [currentUser, setCurrentUser] = useState(null);
  const [chunkIndex, setChunkIndex] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [correctAnswered, setCorrectAnswered] = useState(0);
  const [allowedQuestions, setAllowedQuestions] = useState([]);
  const [selectedOption, setSelectedOption] = useState("");
  const [feedback, setFeedback] = useState("");
  const [showNextGroupBtn, setShowNextGroupBtn] = useState(false);

  // جلب التقدم من Firestore + تأكد من المستخدم
  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (user) => {
      if (user) {
        setCurrentUser(user);
        const progress = await getUserProgress(user.uid, "reading");
        if (progress) {
          setChunkIndex(progress.chunkIndex);
          setCurrentQuestion(progress.currentQuestion);
          setScore(progress.score);
          setCorrectAnswered(progress.correctAnswered);
        }
      } else {
        navigate("/login");
      }
    });

    setAllowedQuestions(readingData);
    return () => unsubscribe();
  }, []);

  const getCurrentChunk = () => {
    const start = chunkIndex * chunkSize;
    return allowedQuestions.slice(start, start + chunkSize);
  };

  const saveProgress = async (reset = false) => {
    if (!currentUser) return;
    await updateUserProgress(currentUser.uid, "reading", {
      chunkIndex: reset ? 0 : chunkIndex,
      currentQuestion: reset ? 0 : currentQuestion,
      score: reset ? 0 : score,
      correctAnswered: reset ? 0 : correctAnswered,
    });
  };

  const handleOptionClick = async (option, correct) => {
    setSelectedOption(option);

    if (option === correct) {
      setScore((prev) => prev + 1);
      setCorrectAnswered((prev) => prev + 1);
      setFeedback("✅ صح! فهمتي النص!");
    } else {
      setFeedback(`❌ خطأ! الجواب الصحيح هو "${correct}"`);
    }

    await saveProgress();
  };

  const handleNext = async () => {
    const chunk = getCurrentChunk();
    if (currentQuestion + 1 < chunk.length) {
      setCurrentQuestion((prev) => prev + 1);
      setSelectedOption("");
      setFeedback("");
      await saveProgress();
    } else {
      setShowNextGroupBtn(true);
    }
  };

  const handleNextGroup = async () => {
    setChunkIndex((prev) => prev + 1);
    setCurrentQuestion(0);
    setScore(0);
    setCorrectAnswered(0);
    setSelectedOption("");
    setFeedback("");
    setShowNextGroupBtn(false);
    await saveProgress(true);
  };

  if (allowedQuestions.length === 0) return <p>Loading...</p>;

  const chunk = getCurrentChunk();
  const question = chunk[currentQuestion];
  if (!question) return <p>📖 ساليتي كل النصوص!</p>;

  const progressPercent = (correctAnswered / chunk.length) * 100;

  return (
    <div className="container">
      <Navbar />
      <div className="reading-container">
        <h2 className="reading-title">📖 قسم القراءة</h2>

        <div className="progress-container">
          <div
            className="progress-bar"
            style={{ width: `${progressPercent}%` }}
          ></div>
        </div>

        <div className="text-card">
          <p>{question.text}</p>
        </div>

        <div className="options-grid">
          {question.options.map((option, idx) => (
            <button
              key={idx}
              className={`option-btn ${
                selectedOption
                  ? option === question.correct
                    ? "correct"
                    : option === selectedOption
                    ? "wrong"
                    : ""
                  : ""
              }`}
              onClick={() => handleOptionClick(option, question.correct)}
              disabled={!!selectedOption}
            >
              {option}
            </button>
          ))}
        </div>

        {feedback && <p className="feedback-text">{feedback}</p>}

        {!showNextGroupBtn && (
          <button
            className="next-btn"
            onClick={handleNext}
            disabled={!selectedOption}
          >
            لي تابعو ⬅️
          </button>
        )}

        {showNextGroupBtn && (
          <button className="next-group-btn" onClick={handleNextGroup}>
            المجموعة التالية ⬅️
          </button>
        )}
      </div>
    </div>
  );
}

export default Reading;
