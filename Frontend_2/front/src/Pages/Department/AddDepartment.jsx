import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createDepartment } from "../../api/DepartmentApi/DepartmentApi";

export default function AddDepartment() {
  const [name, setName] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createDepartment({ name });
      navigate("/departments");
    } catch (error) {
      console.error("Failed to add department", error);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50">
      <form
        onSubmit={handleSubmit}
        className="space-y-4 p-6 bg-white rounded-lg shadow-md w-full max-w-md"
      >
        <h2 className="text-xl font-bold">Add Department</h2>
        <input
          type="text"
          placeholder="Department Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2 w-full rounded-lg"
          required
        />
        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white rounded-lg w-full"
        >
          Add
        </button>
      </form>
    </div>
  );
}
