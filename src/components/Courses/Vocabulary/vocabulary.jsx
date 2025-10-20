import React, { useState, useEffect } from "react";
import "./Vocabulary.css";
import { questions } from "./questionsData";
import Navbar from "../../Home/Home-jsx/Navbar";
import { auth } from "../../../js/firebase";
import { useNavigate } from "react-router-dom";
import { updateUserProgress, getUserProgress } from "../../../js/firestoreUtils";

function Vocabulary() {
  const chunkSize = 8;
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

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (user) => {
      if (user) {
        setCurrentUser(user);
        const progress = await getUserProgress(user.uid, "vocabulary");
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

    setAllowedQuestions(questions);
    return () => unsubscribe();
  }, []);

  const getCurrentChunk = () => {
    const start = chunkIndex * chunkSize;
    return allowedQuestions.slice(start, start + chunkSize);
  };

  const saveProgress = async (reset = false) => {
    if (!currentUser) return;
    await updateUserProgress(currentUser.uid, "vocabulary", {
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
      setFeedback(`${currentUser?.displayName || currentUser?.email} ماعلكش`);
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
  if (!question) return <p>📚 ساليتي كل الأسئلة!</p>;

  const progressPercent = (correctAnswered / chunk.length) * 100;

  return (
    <div className="container">
      <Navbar />
      <div className="vocabulary-container">
        <h2 className="vocabulary-title">📚 قسم المفردات</h2>

        <div className="progress-container">
          <div
            className="progress-bar"
            style={{ width: `${progressPercent}%` }}
          ></div>
        </div>

        <h3 className="question-group">{question.groupName}</h3>

        <div className="word-card">
          <span className="sound">{question.sound}</span>
          <span className="word">{question.word}</span>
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

export default Vocabulary;
