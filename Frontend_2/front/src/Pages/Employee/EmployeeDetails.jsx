import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getEmployeeById, deleteEmployee } from "../../api/EmployeeApi/EmployeeApi";

export default function EmployeeDetails() {
  const { id } = useParams();
  const [emp, setEmp] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    getEmployeeById(id)
      .then(res => setEmp(res.data))
      .catch(err => console.error(err));
  }, [id]);

  if (!emp) return <p>Loading...</p>;

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this employee?")) return;
    try {
      await deleteEmployee(id);
      navigate("/home");
    } catch (err) {
      console.error("Delete failed", err);
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow max-w-md mx-auto mt-10">
      <h1 className="text-2xl font-bold mb-4">{emp.name}</h1>
      <p><strong>Salary:</strong> ₹{emp.salary}</p>
      <p><strong>Designation:</strong> {emp.designation}</p>
      <p><strong>Address:</strong> {emp.address}</p>
      <p><strong>Department:</strong> {emp.department}</p>

      <div className="mt-6 flex gap-3">
        <button
          className="px-4 py-2 bg-red-600 text-white rounded"
          onClick={handleDelete}
        >
          Delete
        </button>
        <button
          className="px-4 py-2 bg-blue-600 text-white rounded"
          onClick={() => navigate(`/employee/edit/${id}`)}
        >
          Edit
        </button>
      </div>
    </div>
  );
}
