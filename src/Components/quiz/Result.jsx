import React, { useContext } from "react";
import { QuizContext } from "../context/QuizeContext";

export default function Result() {
  const { score, incorrectAttempts, questions, resetQuiz } =
    useContext(QuizContext);

  const total = questions.length;
  const percentage = Math.round((score / total) * 100);

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gradient-to-br from-indigo-200 via-white to-purple-200">
      <div className="w-[95%] max-w-md bg-white rounded-3xl shadow-2xl border border-gray-200 p-8 text-center animate-fadeIn">

        <h2 className="text-3xl font-bold text-indigo-700 mb-6 tracking-wide">
          Quiz Summary
        </h2>

        {/* Score Circle */}
        <div className="flex justify-center mb-6">
          <div className="relative w-32 h-32 rounded-full bg-indigo-100 flex items-center justify-center shadow-inner">
            <span className="text-3xl font-bold text-indigo-700">
              {percentage}%
            </span>
            <span className="absolute bottom-2 text-xs text-gray-500">
              Accuracy
            </span>
          </div>
        </div>

        {/* Score Details */}
        <p className="text-lg font-semibold text-gray-800 mb-1">
          Final Score
        </p>
        <p className="text-2xl font-bold text-green-600 mb-4">
          {score} / {total}
        </p>

        <p className="text-md text-red-500 mb-6">
          ❌ Incorrect Attempts: {incorrectAttempts}
        </p>

        {/* Buttons */}
        <button
          onClick={resetQuiz}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg transition-all duration-200 shadow-md"
        >
          🔄 Reattempt Quiz
        </button>
      </div>
    </div>
  );
}
