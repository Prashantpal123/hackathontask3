import React, { createContext, useState } from "react";

export const QuizContext = createContext();

export function QuizProvider({ children }) {
  const [questions, setQuestions] = useState([]);
  const [quizDetails, setQuizDetailsState] = useState({
    subject: "",
    totalQuestions: 0,
  });

  const setQuizDetails = (subject, total) => {
    setQuizDetailsState({ subject, totalQuestions: total });
  };

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [incorrectAttempts, setIncorrectAttempts] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [disabled, setDisabled] = useState(false);

  const handleSelect = (id) => {
    if (disabled) return;

    setSelectedOption(id);
    setDisabled(true);

    const correct = questions[currentQuestionIndex].correctAnswer;

    if (id === correct) {
      setScore((prev) => prev + 1);
    } else {
      setIncorrectAttempts((prev) => prev + 1);
    }
  };

  const nextQuestion = () => {
    setSelectedOption(null);
    setDisabled(false);
    setCurrentQuestionIndex((prev) => prev + 1);
  };

  const resetQuiz = () => {
    setCurrentQuestionIndex(0);
    setScore(0);
    setIncorrectAttempts(0);
    setSelectedOption(null);
    setDisabled(false);
  };

  return (
    <QuizContext.Provider
      value={{
        questions,
        currentQuestionIndex,
        score,
        incorrectAttempts,
        selectedOption,
        disabled,
        handleSelect,
        nextQuestion,
        resetQuiz,
        setQuestions,
        setQuizDetails,
        quizDetails,
      }}
    >
      {children}
    </QuizContext.Provider>
  );
}
