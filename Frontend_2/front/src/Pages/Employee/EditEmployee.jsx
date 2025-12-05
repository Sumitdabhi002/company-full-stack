import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import EmployeeForm from "./EmployeeForm";
import all_api from "../../api/all_api";

function EditEmployee() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [initialValues, setInitialValues] = useState(null);

  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const res = await all_api.get(`employees/${id}/`);
        setInitialValues(res.data);
      } catch (error) {
        console.error("Failed to load employee", error);
      }
    };
    fetchEmployee();
  }, [id]);

  const handleUpdate = async (data) => {
    try {
      await all_api.put(`employees/${id}/`, data);
      navigate("/home");
    } catch (error) {
      console.error("Failed to update employee:", error);
    }
  };

  return initialValues ? (
    <EmployeeForm initialValues={initialValues} onSubmit={handleUpdate} />
  ) : (
    <p className="text-center mt-20 text-lg">Loading...</p>
  );
}

export default EditEmployee