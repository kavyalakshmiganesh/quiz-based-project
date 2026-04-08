import React, { useState, useEffect } from "react";
import QuestionCard from "./components/QuestionCard.jsx";
import Timer from "./components/Timer.jsx";
import ResultCard from "./components/ResultCard.jsx";

const questionsData = [
  {
    id: 1,
    question: "What is React?",
    options: ["Library", "Framework", "Language", "Tool"],
    answer: "Library",
  },
  {
    id: 2,
    question: "useState is a?",
    options: ["Hook", "API", "Library", "Component"],
    answer: "Hook",
  },
];

function QuizPage() {
  const [time, setTime] = useState(30);
  const [answers, setAnswers] = useState({});
  const [showResult, setShowResult] = useState(false);

  // ⏱️ Timer Logic
  useEffect(() => {
    const interval = setInterval(() => {
      setTime((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setShowResult(true); // auto submit
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // 📌 Store Answers
  const handleAnswer = (qid, option) => {
    setAnswers({ ...answers, [qid]: option });
  };

  // 🧮 Score Calculation (with negative marking)
  const calculateScore = () => {
    let score = 0;

    questionsData.forEach((q) => {
      if (answers[q.id] === q.answer) {
        score += 1;        // ✅ correct
      } else if (answers[q.id]) {
        score -= 0.5;      // ❌ wrong
      }
    });

    return score;
  };

  // 🏁 Show Result
  if (showResult) {
    return (
      <ResultCard
        score={calculateScore()}
        total={questionsData.length}
      />
    );
  }

  // 📺 Quiz UI
  return (
    <div>
      <h1>Quiz App </h1>

      <Timer time={time} />

      {questionsData.map((q) => (
        <QuestionCard
          key={q.id}
          question={q}
          onAnswer={handleAnswer}
        />
      ))}

      {/* ✅ Submit Button */}
      <button
        onClick={() => setShowResult(true)}
        style={{ marginTop: "20px", padding: "10px" }}
      >
        Submit Quiz
      </button>
    </div>
  );
}

export default QuizPage;