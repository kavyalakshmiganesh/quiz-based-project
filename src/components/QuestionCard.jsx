import React from "react";

const QuestionCard = ({ question, onAnswer }) => {
  return (
    <div>
      <h3>{question.question}</h3>

      {question.options.map((opt, index) => (
        <button
          key={index}
          onClick={() => onAnswer(question.id, opt)}
        >
          {opt}
        </button>
      ))}
    </div>     
  );
};

export default QuestionCard;