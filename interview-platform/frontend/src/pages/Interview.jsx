import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../services/api";

const Interview = () => {
  const { id } = useParams();
  const [interview, setInterview] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [answer, setAnswer] = useState("");
  const [timeLeft, setTimeLeft] = useState(30 * 60);

  useEffect(() => {
    loadInterview();
  }, [id]);

  useEffect(() => {
    if (interview && interview.status === "in_progress") {
      const timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 0) {
            completeInterview();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [interview]);

  const loadInterview = async () => {
    const response = await API.get(`/interviews/${id}/`);
    setInterview(response.data);

    if (response.data.status === "pending") {
      await API.post(`/interviews/${id}/start/`);
      loadNextQuestion();
    } else if (response.data.status === "in_progress") {
      loadNextQuestion();
    }
  };

  const loadNextQuestion = async () => {
    try {
      const response = await API.get(`/interviews/${id}/next-question/`);
      setCurrentQuestion(response.data);
      setAnswer("");
    } catch (error) {
      console.error("Error loading next question:", error);
      // If no next question, it might be completed
    }
  };

  const submitAnswer = async () => {
    await API.post("/answers/", {
      question: currentQuestion.id,
      answer_text: answer,
    });
    loadNextQuestion();
  };

  const completeInterview = async () => {
    await API.post(`/interviews/${id}/complete/`);
    window.location.href = `/result/${id}`;
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  if (!interview) return <div>Loading...</div>;

  if (interview.status === "completed") {
    return (
      <div className="max-w-4xl mx-auto text-center p-10">
        <h2 className="text-2xl font-bold mb-4">Interview Completed</h2>
        <p className="mb-6">This interview session has already ended.</p>
        <button
          onClick={() => (window.location.href = `/result/${id}`)}
          className="bg-blue-600 text-white px-6 py-3 rounded"
        >
          View Results
        </button>
      </div>
    );
  }

  if (!currentQuestion) return <div>Loading Question...</div>;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white p-6 rounded shadow mb-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold">{interview.job_role}</h2>
          <div className="text-xl font-mono">{formatTime(timeLeft)}</div>
        </div>
      </div>

      <div className="bg-white p-8 rounded shadow">
        <p className="text-sm text-gray-500 mb-2">
          Question {currentQuestion.question_number}
        </p>
        <h3 className="text-xl font-semibold mb-6">
          {currentQuestion.question_text}
        </h3>
        <textarea
          className="w-full p-4 border rounded mb-4"
          rows="10"
          value={answer}
          placeholder="Type your answer here..."
          onChange={(e) => setAnswer(e.target.value)}
        />
        <div className="flex gap-4">
          <button
            onClick={submitAnswer}
            className="bg-blue-600 text-white px-6 py-3 rounded font-semibold"
            disabled={!answer.trim()}
          >
            Submit Answer
          </button>
          <button
            onClick={completeInterview}
            className="bg-gray-600 text-white px-6 py-3 rounded font-semibold"
          >
            Finish Interview
          </button>
        </div>
      </div>
    </div>
  );
};

export default Interview;
