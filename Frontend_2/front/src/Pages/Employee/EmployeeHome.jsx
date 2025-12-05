import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  deleteEmployee,
  getHighestSalaryEmployees,
  getSecondHighestSalaryByDepartment,
} from "../../api/EmployeeApi/EmployeeApi";
import all_api from "../../api/all_api"; // assuming all_api is your axios instance

export default function EmployeeHome() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalData, setModalData] = useState(null);
  const [modalTitle, setModalTitle] = useState("");
  const [searchId, setSearchId] = useState("");

  const navigate = useNavigate();

  const fetchEmployees = () => {
    setLoading(true);
    fetch("http://127.0.0.1:8000/api/v1/employees/")
      .then(res => res.json())
      .then(data => {
        setEmployees(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  if (loading) return <p>Loading...</p>;

  const handleDelete = async (url) => {
    const id = url.split("/").filter(Boolean).pop();
    if (!window.confirm("Are you sure to delete this employee?")) return;
    try {
      await deleteEmployee(id);
      fetchEmployees(); // refresh list
    } catch (error) {
      console.error("Delete failed", error);
    }
  };

  // Search by Employee ID
  const handleSearch = async () => {
    if (!searchId) {
      fetchEmployees();
      return;
    }

    try {
      const res = await all_api.get(`employees/${searchId}/`);
      setEmployees([res.data]); // wrap in array to map
    } catch (error) {
      console.error("Employee not found", error);
      alert("Employee not found!");
      setEmployees([]);
    }
  };

  // Highest Salary
  const handleHighestSalary = async () => {
    try {
      const res = await getHighestSalaryEmployees();
      const employeesArray = Array.isArray(res.data.Employees)
        ? res.data.Employees
        : [];
      setModalData(employeesArray);
      setModalTitle(`Highest Salary: ₹${res.data["Highest Salary"]}`);
    } catch (error) {
      console.error(error);
    }
  };

  // Second Highest Salary
  const handleSecondHighest = async () => {
    try {
      const res = await getSecondHighestSalaryByDepartment();
      const secondHighestArray = Object.entries(res.data).flatMap(
        ([department, employees]) =>
          employees.map(emp => ({ department, ...emp }))
      );
      setModalData(secondHighestArray);
      setModalTitle("Second Highest Salary by Department");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="p-5">
      <h1 className="text-2xl font-bold mb-4">Employee List</h1>

      {/* SEARCH & BUTTONS */}
      <div className="flex flex-wrap gap-3 mb-4 items-center">
        <input
          type="number"
          placeholder="Search by Employee ID"
          value={searchId}
          onChange={(e) => setSearchId(e.target.value)}
          className="border p-2 rounded w-48"
        />
        <button
          className="bg-gray-600 text-white px-4 py-2 rounded"
          onClick={handleSearch}
        >
          Search
        </button>

        <button
          className="bg-blue-600 text-white px-4 py-2 rounded"
          onClick={() => navigate("/employee/add")}
        >
          + Add Employee
        </button>

        <button
          className="bg-green-600 text-white px-4 py-2 rounded"
          onClick={handleHighestSalary}
        >
          Highest Salary
        </button>

        <button
          className="bg-purple-600 text-white px-4 py-2 rounded"
          onClick={handleSecondHighest}
        >
          2nd Highest Salary
        </button>
      </div>

      {/* EMPLOYEE CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {employees.map(emp => {
          const id = emp.url?.split("/").filter(Boolean).pop() || emp.id;
          return (
            <div key={emp.url || emp.id} className="bg-white p-4 rounded shadow">
              <h2 className="text-xl font-semibold">{emp.name}</h2>
              <p><strong>Salary:</strong> ₹{emp.salary}</p>
              <p><strong>Designation:</strong> {emp.designation}</p>
              <p><strong>Address:</strong> {emp.address}</p>
              <p><strong>Department:</strong> {id}</p>

              <div className="mt-4 flex gap-2">
                <button
                  className="px-3 py-1 bg-green-600 text-white rounded"
                  onClick={() => navigate(`/employee/${id}`)}
                >
                  Details
                </button>
                <button
                  className="px-3 py-1 bg-blue-600 text-white rounded"
                  onClick={() => navigate(`/employee/edit/${id}`)}
                >
                  Edit
                </button>
                <button
                  className="px-3 py-1 bg-red-600 text-white rounded"
                  onClick={() => handleDelete(emp.url)}
                >
                  Delete
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* MODAL */}
      {modalData && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
          <div className="bg-white p-6 rounded-lg shadow-xl w-96 max-h-[80vh] overflow-y-auto">
            <h2 className="text-xl font-bold mb-4">{modalTitle}</h2>

            {modalData.map(emp => (
              <div
                key={emp.id}
                className="border p-2 rounded mb-2 shadow-sm bg-gray-50"
              >
                <p><strong>Name:</strong> {emp.name}</p>
                <p><strong>Salary:</strong> ₹{emp.salary}</p>
                {emp.department && <p><strong>Department:</strong> {emp.department}</p>}
              </div>
            ))}

            <button
              className="mt-4 bg-red-600 text-white px-4 py-2 rounded w-full"
              onClick={() => setModalData(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
 