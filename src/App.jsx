
import React, { useState, useContext } from "react";
import { QuizProvider, QuizContext } from "./Components/context/QuizeContext";
import QuizSelector from "./Components/quiz/QuizeSelector";
import QuestionCard from "./Components/quiz/QuestionCard";
import Result from "./Components/quiz/Result";
function AppContent() {
  const { questions, currentQuestionIndex } = useContext(QuizContext);
  const [quizStarted, setQuizStarted] = useState(false);

  const startQuiz = () => setQuizStarted(true);

  if (!quizStarted) {
    return <QuizSelector startQuiz={startQuiz} />;
  }

  if (currentQuestionIndex >= questions.length) {
    return <Result />;
  }

  return <QuestionCard />;
}

export default function App() {
  return (
    <QuizProvider>
      {/* Full Page Wrapper */}
      <div className="min-h-screen bg-gray-100">
        <AppContent />
      </div>
    </QuizProvider>
  );
}
