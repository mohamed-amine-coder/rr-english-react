import React, { useState, useEffect } from "react";
import "./Writing.css";
import Navbar from "../../Home/Home-jsx/Navbar";
import { writingQuestions } from "./writingData";
import { auth } from "../../../js/firebase";
import { updateUserProgress, getUserProgress } from "../../../js/firestoreUtils";

function Writing() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState("");
  const [feedback, setFeedback] = useState("");
  const [score, setScore] = useState(0);
  const [loaded, setLoaded] = useState(false);

  // 🟩 جلب التقدم من Firestore عند تحميل الصفحة
  useEffect(() => {
    const fetchProgress = async () => {
      const user = auth.currentUser;
      if (!user) return;

      const progress = await getUserProgress(user.uid, "writing");
      if (progress && progress.lastPrompt) {
        const idx = writingQuestions.findIndex(
          (q) => q.prompt === progress.lastPrompt
        );
        // ⬇️ نبدأ من السؤال اللي بعد آخر واحد تجاوب عليه
        setCurrentQuestionIndex(
          idx + 1 < writingQuestions.length ? idx + 1 : idx
        );
        setScore(progress.score || 0);
      } else {
        setCurrentQuestionIndex(0);
      }

      setLoaded(true);
    };

    fetchProgress();
  }, []);

  if (!loaded) return <p>Loading...</p>;

  const question = writingQuestions[currentQuestionIndex];
  if (!question) return <p>🎉 ساليتي جميع الأسئلة! برافو عليك 👏</p>;

  const handleSubmit = async () => {
    const user = auth.currentUser;
    if (!user) return;

    if (userAnswer.trim().toLowerCase() === question.correct.trim().toLowerCase()) {
      setFeedback("✅ ماعلكش!");
      const newScore = score + 1;
      setScore(newScore);

      // ⬆️ حفظ التقدم فـ Firestore
      await updateUserProgress(user.uid, "writing", {
        lastPrompt: question.prompt,
        score: newScore,
      });
    } else {
      setFeedback(`❌ خطأ! الجواب الصحيح هو "${question.correct}"`);
    }
  };

  const handleNext = () => {
    if (currentQuestionIndex + 1 < writingQuestions.length) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setUserAnswer("");
      setFeedback("");
    } else {
      setFeedback("🎉 ساليتي جميع الأسئلة!");
    }
  };

  const progressPercent = ((currentQuestionIndex + 1) / writingQuestions.length) * 100;

  return (
    <div className="container">
      <Navbar />
      <div className="writing-container">
        <h2 className="writing-title">✍️ قسم الكتابة</h2>

        <div className="progress-container">
          <div
            className="progress-bar"
            style={{ width: `${progressPercent}%` }}
          ></div>
        </div>

        <div className="text-card">
          <p>{question.prompt}</p>
        </div>

        <textarea
          className="writing-input"
          value={userAnswer}
          onChange={(e) => setUserAnswer(e.target.value)}
          placeholder="اكتب جوابك هنا..."
        ></textarea>

        <button className="submit-btn" onClick={handleSubmit} disabled={!userAnswer}>
          ✅ تحقق
        </button>

        {feedback && <p className="feedback-text">{feedback}</p>}

        <button
          className="next-btn"
          onClick={handleNext}
          disabled={!feedback}
        >
          لي تابعو ⬅️
        </button>
      </div>
    </div>
  );
}

export default Writing;
