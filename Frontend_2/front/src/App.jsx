import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./Components/Header";

import EmployeeHome from "./Pages/Employee/EmployeeHome";
import AddEmployee from "./Pages/Employee/AddEmployee";
import EditEmployee from "./Pages/Employee/EditEmployee";
import EmployeeDetails from "./Pages/Employee/EmployeeDetails";
import DepartmentHome from "./Pages/Department/DepartmentHome";
import AddDepartment from "./Pages/Department/AddDepartment";
import EditDepartment from "./Pages/Department/EditDepartment";
import ProjectHome from "./Pages/Project/ProjectHome";
import AddProject from "./Pages/Project/AddProject";
import EditProject from "./Pages/Project/EditProject";
import ProjectDetails from "./Pages/Project/ProjectDetails";

function App() {
  return (
    <Router>
      <Header />

      <Routes>
        <Route path="/" element={<EmployeeHome />} />
        <Route path="/home" element={<EmployeeHome />} />

        <Route path="/employee/add" element={<AddEmployee />} />
        <Route path="/employee/edit/:id" element={<EditEmployee />} />
        <Route path="/employee/:id" element={<EmployeeDetails />} />
        <Route path="/departments" element={<DepartmentHome />} />
        <Route path="/departments/add" element={<AddDepartment />} />
        <Route path="/departments/edit/:id" element={<EditDepartment />} />
        <Route path="/projects" element={<ProjectHome />} />
        <Route path="/projects/add" element={<AddProject />} />
        <Route path="/projects/edit/:id" element={<EditProject />} />
        <Route path="/projects/:id" element={<ProjectDetails />} />
      </Routes>
    </Router>
  );
}

export default App;
