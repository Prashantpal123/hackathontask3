import React, { useState, useContext } from "react";
import axios from "axios";
import { QuizContext } from "../context/QuizeContext";
import { Button } from "../ui/Button";

const subjects = [
  "Class 10 - English",
  "Class 10 - Mathematics",
  "Class 10 - Science",
  "Class 10 - Social Science",
];

const questionCounts = [5, 10, 15];

const fallbackQuestions = [
  { questionText: "What is the capital of India?", options: ["Delhi", "Mumbai", "Kolkata", "Chennai"], correctAnswer: "Delhi" },
  { questionText: "Which planet is known as the Red Planet?", options: ["Earth", "Mars", "Jupiter", "Venus"], correctAnswer: "Mars" },
  { questionText: "2 + 2 * 2 = ?", options: ["6", "8", "4", "2"], correctAnswer: "6" },
  { questionText: "Who wrote 'Hamlet'?", options: ["Shakespeare", "Dickens", "Tolstoy", "Hemingway"], correctAnswer: "Shakespeare" },
  { questionText: "What is H2O?", options: ["Oxygen", "Water", "Hydrogen", "Helium"], correctAnswer: "Water" },
];

export default function QuizSelector({ startQuiz }) {
  const { setQuestions, setQuizDetails } = useContext(QuizContext);
  const [subject, setSubject] = useState(subjects[0]);
  const [numQuestions, setNumQuestions] = useState(5);
  const [loading, setLoading] = useState(false);

  const handleStart = async () => {
    setLoading(true);

    try {
      const res = await axios.post(
        "https://api.paraheights.com/edzy-api/hackathon/task/quizDetails",
        { examSubjectName: subject, numberOfQuestions: numQuestions },
        { headers: { "Content-Type": "application/json" } }
      );

      const rawQuestions = res.data?.data?.questions || [];

      const questions = rawQuestions.map((q) => ({
        questionText: q.text,
        options: q.optionOrdering.map((opt) => ({ id: opt._id, text: opt.text })),
        correctAnswer: q.questionInfo.option
      }));

      setQuestions(questions);
      setQuizDetails(subject, numQuestions);
      startQuiz();
    } catch (err) {
      console.error("API failed, using fallback questions", err);
      setQuestions(fallbackQuestions.slice(0, numQuestions));
      setQuizDetails(subject, numQuestions);
      startQuiz();
    } finally {
      setLoading(false);
    }
  };

  // Skeleton loader component
  const Skeleton = () => (
    <div className="animate-pulse space-y-4">
      <div className="h-8 bg-gray-300 rounded w-3/4 mx-auto"></div>
      <div className="h-6 bg-gray-300 rounded w-full"></div>
      <div className="h-6 bg-gray-300 rounded w-full"></div>
      <div className="h-12 bg-gray-300 rounded w-full"></div>
      <div className="h-12 bg-gray-300 rounded w-full"></div>
      <div className="h-6 bg-gray-300 rounded w-1/2 mx-auto"></div>
    </div>
  );

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gradient-to-tr from-indigo-100 via-white to-purple-100 z-50">
      <div className="w-[95%] max-w-lg bg-white rounded-2xl shadow-2xl border border-gray-200 p-6 sm:p-8">
        {loading ? (
          <Skeleton />
        ) : (
          <>
            <h1 className="text-3xl font-extrabold text-center text-indigo-600 mb-6">
              Select Your Quiz
            </h1>

            <div className="mb-5">
              <label className="block font-semibold text-gray-700 mb-2">Subject</label>
              <select
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-400"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              >
                {subjects.map((sub) => <option key={sub}>{sub}</option>)}
              </select>
            </div>

            <div className="mb-6">
              <label className="block font-semibold text-gray-700 mb-2">Number of Questions</label>
              <select
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-400"
                value={numQuestions}
                onChange={(e) => setNumQuestions(Number(e.target.value))}
              >
                {questionCounts.map((num) => <option key={num}>{num}</option>)}
              </select>
            </div>

            <Button
              onClick={handleStart}
              disabled={loading}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-lg"
            >
              Start Quiz
            </Button>

            <p className="text-center text-gray-400 text-sm mt-4">
              Powered by Edzy.ai
            </p>
          </>
        )}
      </div>
    </div>
  );
}
