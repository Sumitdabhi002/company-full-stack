// api/DepartmenetApi/DepartmentApi.js
import all_api from "../all_api"; 

// Create Department
export const createDepartment = (data) =>
  all_api.post("departments/", data);

// Get all Departments (WITHOUT employees)
export const getDepartments = () =>
  all_api.get("departments/");

// Get department BY ID (WITH employees)
export const getDepartmentById = (id) =>
  all_api.get(`departments/${id}/`);

// Update department
export const updateDepartment = (id, data) =>
  all_api.put(`departments/${id}/`, data);

// Delete department (only if no employees exist)
export const deleteDepartment = (id) =>
  all_api.delete(`departments/${id}/`);

// Total salary under each department
export const getDeptTotalSalary = () =>
  all_api.get("departments/total-salary/");
