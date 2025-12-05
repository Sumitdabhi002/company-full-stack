import React from "react";
import { useNavigate } from "react-router-dom";
import EmployeeForm from "./EmployeeForm";
import all_api from "../../api/all_api";

export default function AddEmployee() {
  const navigate = useNavigate();

  const handleAdd = async (data) => {
    try {
      await all_api.post("employees/", data);
      navigate("/home");
    } catch (error) {
      console.log("Failed to Add", error);
    }
  };

  return <EmployeeForm onSubmit={handleAdd} />;
}
