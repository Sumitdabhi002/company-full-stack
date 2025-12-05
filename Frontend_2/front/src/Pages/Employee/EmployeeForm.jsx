import { useState, useEffect } from "react";
import all_api from "../../api/all_api";

function EmployeeForm({ initialValues, onSubmit }) {
  const [form, setForm] = useState({
    name: "",
    salary: "",
    designation: "",
    department: "",
    address: "",
  });

  const [departments, setDepartments] = useState([]);

  // Update form when editing
  useEffect(() => {
    if (initialValues) {
      setForm({
        name: initialValues.name || "",
        salary: initialValues.salary || "",
        designation: initialValues.designation || "",
        department: initialValues.department || "",
        address: initialValues.address || "",
      });
    }
  }, [initialValues]);

  // Fetch departments
  useEffect(() => {
    const fetchDepartments = async () => {
      try {
        const res = await all_api.get("departments/");
        setDepartments(res.data);
      } catch (error) {
        console.error("Failed to fetch departments:", error);
      }
    };
    fetchDepartments();
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ ...form, salary: parseFloat(form.salary) });
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50">
      <form
        onSubmit={handleSubmit}
        className="space-y-4 p-6 bg-white rounded-lg shadow-md w-full max-w-md"
      >
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          className="border p-2 w-full rounded-lg"
          required
        />

        <input
          name="salary"
          placeholder="Salary"
          type="number"
          value={form.salary}
          onChange={handleChange}
          className="border p-2 w-full rounded-lg"
          required
        />

        <input
          name="designation"
          placeholder="Designation"
          value={form.designation}
          onChange={handleChange}
          className="border p-2 w-full rounded-lg"
          required
        />

        <select
          name="department"
          value={form.department}
          onChange={handleChange}
          className="border p-2 w-full rounded-lg"
          required
        >
          <option value="">Select Department</option>
          {departments.map((dept) => (
            <option key={dept.url} value={dept.url}>
              {dept.name}
            </option>
          ))}
        </select>

        <input
          name="address"
          placeholder="Address"
          value={form.address}
          onChange={handleChange}
          className="border p-2 w-full rounded-lg"
          required
        />

        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white rounded-lg w-full"
        >
          Submit
        </button>
      </form>
    </div>
  );
}

export default EmployeeForm