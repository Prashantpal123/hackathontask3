import React, { useContext, useEffect, useState } from "react";
import { QuizContext } from "../context/QuizeContext";

export default function QuestionCard() {
  const {
    questions,
    currentQuestionIndex,
    selectedOption,
    disabled,
    handleSelect,
    nextQuestion,
  } = useContext(QuizContext);

  const question = questions[currentQuestionIndex];
  const correct = question.correctAnswer;

  const [timeElapsed, setTimeElapsed] = useState(0);

  useEffect(() => {
    setTimeElapsed(0);
    const timer = setInterval(() => setTimeElapsed(prev => prev + 1), 1000);
    return () => clearInterval(timer);
  }, [currentQuestionIndex]);

  const total = questions.length;
  const progress = Math.round(((currentQuestionIndex + 1) / total) * 100);

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gradient-to-br from-indigo-200 via-white to-purple-200 p-4 sm:p-6">
      <div className="w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-gray-300 p-4 sm:p-6 md:p-8 animate-fadeIn">

        {/* Title */}
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-indigo-700 text-center">
          Quiz in Progress
        </h2>

        {/* Progress Info */}
        <div className="flex justify-between items-center text-xs sm:text-sm text-gray-600 mt-3 mb-2">
          <span>Question {currentQuestionIndex + 1} of {total}</span>
          <span>{progress}% Completed</span>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-2 mb-5">
          <div
            className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        {/* Timer */}
        <p className="text-right text-xs sm:text-sm text-gray-500 mb-4">
          ⏱ Time Elapsed: <span className="font-semibold">{timeElapsed}s</span>
        </p>

        {/* Question */}
        <p className="text-base sm:text-lg md:text-xl font-semibold text-gray-800 mb-4 sm:mb-6 text-center">
          {question.questionText}
        </p>

        {/* Options */}
        <div className="flex flex-col gap-3">
          {question.options.map((option) => {
            const isCorrect = option.id === correct;
            const isSelected = option.id === selectedOption;

            return (
              <button
                key={option.id}
                onClick={() => handleSelect(option.id)}
                className={`p-2 sm:p-3 border rounded-lg text-left font-medium text-sm sm:text-base transition-all duration-200 
                ${
                  isSelected && isCorrect
                    ? "bg-green-100 border-green-500 text-green-700"
                    : isSelected && !isCorrect
                    ? "bg-red-100 border-red-500 text-red-700"
                    : isCorrect && disabled
                    ? "bg-green-50 border-green-400 text-green-700"
                    : "hover:bg-indigo-50 hover:border-indigo-400"
                }`}
              >
                {option.text}
              </button>
            );
          })}
        </div>

        {/* Feedback */}
        {disabled && selectedOption && selectedOption !== correct && (
          <p className="mt-3 sm:mt-4 text-red-600 text-center font-medium text-sm sm:text-base">
            ❌ Wrong! Correct answer highlighted.
          </p>
        )}
        {disabled && selectedOption === correct && (
          <p className="mt-3 sm:mt-4 text-green-600 text-center font-medium text-sm sm:text-base">
            ✅ Correct!
          </p>
        )}

        {/* Next Button */}
        <button
          onClick={nextQuestion}
          className="mt-4 sm:mt-6 w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 sm:py-3 rounded-lg transition shadow-md text-sm sm:text-base"
        >
          Next Question →
        </button>
      </div>
    </div>
  );
}
