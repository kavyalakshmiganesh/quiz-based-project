import React, { useState } from "react";
import QuizPage from "./QuizPage";
import ResultPage from "./ResultPage";



function App() {
  const[ isFinished, setIsFinished] = useState(false);
  const [score, setScore] = useState(0);

  return (
    <div>
      {isFinished ? (
        <ResultPage score={score} />
      ) : (
        <QuizPage 
          setIsFinished={setIsFinished} 
          setScore={setScore} 
        />  
      )}
    </div> 
  );
}

export default App;