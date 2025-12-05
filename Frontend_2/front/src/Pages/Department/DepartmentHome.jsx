import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  getDepartments,
  deleteDepartment,
  getDeptTotalSalary,
} from "../../api/DepartmentApi/DepartmentApi";

export default function DepartmentHome() {
  const [departments, setDepartments] = useState([]);
  const [totalSalary, setTotalSalary] = useState({});
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchDepartments = async () => {
    try {
      const res = await getDepartments();
      setDepartments(res.data);

      const salaryRes = await getDeptTotalSalary();
      // Convert array to object keyed by department name
      const salaryObj = {};
      salaryRes.data.forEach((item) => {
        salaryObj[item.Department] = item["Total Salary"];
      });
      setTotalSalary(salaryObj);

      setLoading(false);
    } catch (error) {
      console.error("Failed to fetch departments", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDepartments();
  }, []);

  const handleDelete = async (url) => {
    const id = url.split("/").filter(Boolean).pop();
    if (!window.confirm("Are you sure to delete this department?")) return;

    try {
      await deleteDepartment(id);
      fetchDepartments();
    } catch (error) {
      console.error("Delete failed", error);
    }
  };

  if (loading) return <p className="text-lg">Loading...</p>;

  return (
    <div className="p-5">
      <h1 className="text-2xl font-bold mb-4">Departments</h1>

      <button
        className="bg-blue-600 text-white px-4 py-2 rounded mb-4"
        onClick={() => navigate("/departments/add")}
      >
        + Add Department
      </button>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {departments.map((dept) => {
          const id = dept.url.split("/").filter(Boolean).pop();
          return (
            <div key={id} className="bg-white p-4 rounded shadow">
              <h2 className="text-xl font-semibold">{dept.name}</h2>

              <p>
                <strong>Total Salary:</strong> ₹
                {totalSalary[dept.name] || 0}
              </p>

              <div className="mt-2 flex gap-2">
                <button
                  className="px-3 py-1 bg-blue-600 text-white rounded"
                  onClick={() => navigate(`/departments/edit/${id}`)}
                >
                  Edit
                </button>
                <button
                  className="px-3 py-1 bg-red-600 text-white rounded"
                  onClick={() => handleDelete(dept.url)}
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
