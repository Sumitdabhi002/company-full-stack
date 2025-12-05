import all_api from "../all_api"; 

// Create a new employee
export const createEmployee = (data) => all_api.post("employees/", data);

// Get all employees
export const getEmployees = () => all_api.get("employees/");

// Get employee details by ID
export const getEmployeeById = (id) => all_api.get(`employees/${id}/`);

// Update employee by ID
export const updateEmployee = (id, data) => all_api.put(`employees/${id}/`, data);

// Delete employee by ID
export const deleteEmployee = (id) => all_api.delete(`employees/${id}/`);


// Get employee's department using employee ID
export const getEmployeeDepartment = (id) => all_api.get(`employees/${id}/department/`);

// Highest salary employees
export const getHighestSalaryEmployees = () => all_api.get("employees/highest-salary/");

// Second highest salary holder grouped by department
export const getSecondHighestSalaryByDepartment = () =>
  all_api.get("employees/second-highest-salary/");

//Extract id from url
export const getIdFromUrl = (url) => {
  const parts = url.split("/").filter(Boolean); // remove empty strings
  return parts[parts.length - 1]; // last part is ID
};

