import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  getProjects,
  deleteProject,
  getProjectBudget,
} from "../../api/ProjectApi/ProjectApi/";

export default function ProjectHome() {
  const [projects, setProjects] = useState([]);
  const [budgets, setBudgets] = useState({});
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // ---------------- FETCH ALL PROJECTS ----------------
  const fetchProjects = async () => {
    try {
      const res = await getProjects();
      setProjects(res.data);

      // fetch budget for each project
      const budgetData = {};
      for (const project of res.data) {
        const id = project.url.split("/").filter(Boolean).pop();
        try {
          const budgetRes = await getProjectBudget(id);
          budgetData[id] = budgetRes.data.Budget;
        } catch (err) {
          budgetData[id] = 0;
        }
      }

      setBudgets(budgetData);
      setLoading(false);
    } catch (error) {
      console.error("Failed to fetch projects", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  // ---------------- DELETE HANDLER ----------------
  const handleDelete = async (url) => {
    const id = url.split("/").filter(Boolean).pop();

    if (!window.confirm("Are you sure want to delete this project?")) return;

    try {
      await deleteProject(id);
      fetchProjects(); // refresh
    } catch (error) {
      console.error("Delete failed", error);
    }
  };

  if (loading) return <p className="text-lg p-5">Loading Projects...</p>;

  return (
    <div className="p-5">
      <div className="flex justify-between items-center mb-5">
        <h1 className="text-2xl font-bold">Projects</h1>

        <button
          onClick={() => navigate("/projects/add")}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          + Add Project
        </button>
      </div>

      {/* PROJECT LIST GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {projects.map((project) => {
          const id = project.url.split("/").filter(Boolean).pop();

          return (
            <div
              key={project.url}
              className="bg-white p-4 rounded shadow hover:shadow-lg transition"
            >
              <h2 className="text-xl font-semibold mb-2">{project.name}</h2>

              <p className="text-sm mb-1">
                <strong>Status:</strong> {project.status}
              </p>

              <p className="text-sm mb-1">
                <strong>Team Lead:</strong>{" "}
                {project.team_lead ? project.team_lead : "Not Assigned"}
              </p>

              <p className="text-sm mb-1">
                <strong>Team Members:</strong> {project.team.length}
              </p>

              <p className="text-sm mb-2">
                <strong>Budget:</strong> ₹{budgets[id] || 0}
              </p>

              <div className="flex gap-2 mt-3">
                <button
                  onClick={() => navigate(`/projects/${id}`)}
                  className="px-3 py-1 bg-gray-700 text-white rounded"
                >
                  View
                </button>

                <button
                  onClick={() => navigate(`/projects/edit/${id}`)}
                  className="px-3 py-1 bg-blue-600 text-white rounded"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(project.url)}
                  className="px-3 py-1 bg-red-600 text-white rounded"
                >
                  Delete
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
