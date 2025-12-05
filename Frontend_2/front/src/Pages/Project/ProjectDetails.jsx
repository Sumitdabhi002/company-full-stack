import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  getProjectById,
  getProjectBudget,
  deleteProject,
} from "../../api/ProjectApi/ProjectApi/";

export default function ProjectDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [project, setProject] = useState(null);
  const [budget, setBudget] = useState(0);
  const [loading, setLoading] = useState(true);

  const fetchProject = async () => {
    try {
      const res = await getProjectById(id);
      setProject(res.data);

      const budgetRes = await getProjectBudget(id);
      setBudget(budgetRes.data.Budget);

      setLoading(false);
    } catch (err) {
      console.error("Failed to fetch project", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProject();
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm("Are you sure want to delete this project?")) return;

    try {
      await deleteProject(id);
      navigate("/projects");
    } catch (err) {
      console.error("Delete failed", err);
    }
  };

  if (loading) return <p className="p-5">Loading...</p>;
  if (!project) return <p className="p-5">Project not found.</p>;

  return (
    <div className="p-6 max-w-3xl mx-auto bg-white shadow rounded">
      <h1 className="text-2xl font-bold mb-2">{project.name}</h1>
      <p className="text-gray-700 mb-1">
        <strong>Status:</strong> {project.status}
      </p>
      <p className="text-gray-700 mb-1">
        <strong>Team Lead:</strong>{" "}
        {project.team_lead ? project.team_lead : "Not Assigned"}
      </p>
      <p className="text-gray-700 mb-3">
        <strong>Budget:</strong> ₹{budget}
      </p>

      <h2 className="text-xl font-semibold mt-4 mb-2">Team Members</h2>
      <div className="space-y-2">
        {project.team.length === 0 ? (
          <p className="text-gray-500">No team members assigned.</p>
        ) : (
          project.team.map((member) => {
            const empId = member.split("/").filter(Boolean).pop();
            return (
              <div
                key={member}
                onClick={() => navigate(`/employee/${empId}`)}
                className="p-2 bg-gray-100 rounded cursor-pointer hover:bg-gray-200"
              >
                Employee ID: {empId}
              </div>
            );
          })
        )}
      </div>

      <div className="flex gap-3 mt-6">
        <button
          onClick={() => navigate(`/projects/edit/${id}`)}
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          Edit
        </button>

        <button
          onClick={handleDelete}
          className="px-4 py-2 bg-red-600 text-white rounded"
        >
          Delete
        </button>

        <button
          onClick={() => navigate("/projects")}
          className="px-4 py-2 bg-gray-600 text-white rounded"
        >
          Back
        </button>
      </div>
    </div>
  );
}
