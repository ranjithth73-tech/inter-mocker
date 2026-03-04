import { useState, useEffect } from "react";
import API from "../services/api";
import { Link } from "react-router-dom";
const Dashboard = () => {
  const [interviews, setInterviews] = useState([]);
  const [showModel, setShowModel] = useState(false);
  const [newInterview, setNewInterview] = useState({
    job_role: "",
    dificulty_level: "medium",
    duration_minutes: 30,
  });

  useEffect(() => {
    fetchInterviews();
  }, []);

  const fetchInterviews = async () => {
    const response = await API.get("/interviews/");
    setInterviews(response.data);
  };

  const createInterview = async (e) => {
    e.preventDefault();
    await API.post("/interviews/", newInterview);
    setShowModel(false);
    fetchInterviews();
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">My Interviews</h1>
        <button
          onClick={() => setShowModel(true)}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          New Interview
        </button>
      </div>
      <div className="grid gap-5">
        {interviews.map((interview) => (
          <div key={interview.id} className="bg-white p-6 rounded shadow">
            <h3 className="text-xl font-semibold">{interview.job_role}</h3>
            <p className="text-gray-600">Difficulty{interview.difficulty}</p>
            <p className="text-sm text-gray-500">
              {new Date(interview.created_at).toLocaleDateString()}
            </p>
            <Link
              to={`/interview/${interview.id}`}
              className="mt-4 inline-block bg-green-600 text-white px-4 py-2 rounded"
            >
              {interview.status === "pending" ? "Start Interview" : "Continue"}
            </Link>
          </div>
        ))}
      </div>
      {showModel && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-8 rounded max-w-md w-full">
            <h2 className="text-2xl font-bold mb-6">Create Interview</h2>
            <form onSubmit={createInterview} className="space-y-4">
              <input
                type="text"
                placeholder="Job Role (e.g. Python Developer)"
                className="w-full border rounded p-3"
                value={newInterview.job_role}
                onChange={(e) =>
                  setNewInterview({ ...newInterview, job_role: e.target.value })
                }
              />
              <select
                className="w-full border rounded p-3"
                value={newInterview.difficulty}
                onChange={(e) =>
                  setNewInterview({
                    ...newInterview,
                    difficulty: e.target.value,
                  })
                }
              >
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
              <button
                type="submit"
                className="w-full bg-blue-600 text-white p-3 rounded"
              >
                Create
              </button>

              <button
                onClick={() => setShowModel(false)}
                className="w-full bg-gray-300 p-3 rounded"
              >
                Cancel
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
