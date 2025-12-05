// src/Pages/Project/AddProject.jsx
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { createProject } from "../../api/ProjectApi/ProjectApi/";

export default function AddProject() {
  const [name, setName] = useState("");
  const [status, setStatus] = useState("NEW");
  const [budget, setBudget] = useState("");
  const [team, setTeam] = useState([]); // Array of employee URLs
  const [teamLead, setTeamLead] = useState(""); // Single employee URL
  const [employees, setEmployees] = useState([]); // All employees from backend
  const navigate = useNavigate();

  // Fetch employees from backend
  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/v1/employees/")
      .then((res) => res.json())
      .then((data) => setEmployees(data))
      .catch((err) => console.error("Failed to load employees", err));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!name.trim()) {
      alert("Project name is required");
      return;
    }
    if (team.length === 0) {
      alert("Please select at least one team member");
      return;
    }
    if (teamLead && !team.includes(teamLead)) {
      alert("Team Lead must be part of the selected team");
      return;
    }

    try {
      await createProject({
        name,
        status,
        team,
        team_lead: teamLead || null,
        budget: budget ? parseFloat(budget) : null,
      });

      alert("Project created successfully!");
      navigate("/projects");
    } catch (err) {
      console.error("Failed to create project", err.response?.data || err);
      alert("Failed to create project. Check console for details.");
    }
  };

  return (
    <div className="p-6 max-w-lg mx-auto bg-white shadow-md rounded-md mt-6">
      <h1 className="text-2xl font-bold mb-6 text-center">Add Project</h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        {/* Project Name */}
        <div>
          <label className="block font-semibold mb-1">Project Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Status */}
        <div>
          <label className="block font-semibold mb-1">Status</label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="NEW">NEW</option>
            <option value="ON-GOING">ON-GOING</option>
            <option value="ENDED">ENDED</option>
          </select>
        </div>

        {/* Budget */}
        <div>
          <label className="block font-semibold mb-1">Budget (₹)</label>
          <input
            type="number"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Team */}
        <div>
          <label className="block font-semibold mb-1">Team</label>
          {/* Team */}
          <select
            multiple
            value={team}
            onChange={(e) =>
              setTeam(Array.from(e.target.selectedOptions, (o) => o.value))
            }
            className="w-full border px-3 py-2 rounded h-32 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {employees.map((emp, index) => (
              <option
                key={emp.id || index} // fallback to index if emp.id is undefined
                value={`http://127.0.0.1:8000/api/v1/employees/${emp.id}/`}
              >
                {emp.name}
              </option>
            ))}
          </select>

          {/* Team Lead */}
         {/* Team */}
<select
  multiple
  value={team}
  onChange={(e) =>
    setTeam(Array.from(e.target.selectedOptions, (o) => o.value))
  }
  className="w-full border px-3 py-2 rounded h-32 focus:outline-none focus:ring-2 focus:ring-blue-500"
>
  {employees.map((emp, index) => (
    <option
      key={emp.id ?? index} // use emp.id if available, fallback to index
      value={`http://127.0.0.1:8000/api/v1/employees/${emp.id}/`}
    >
      {emp.name}
    </option>
  ))}
</select>

{/* Team Lead */}
<select
  value={teamLead}
  onChange={(e) => setTeamLead(e.target.value)}
  className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
>
  <option value="">-- Select Team Lead --</option>
  {employees.map((emp, index) => (
    <option
      key={emp.id ?? index} // same fix here
      value={`http://127.0.0.1:8000/api/v1/employees/${emp.id}/`}
    >
      {emp.name}
    </option>
  ))}
</select>

        </div>

        {/* Submit */}
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          Add Project
        </button>
      </form>
    </div>
  );
}
