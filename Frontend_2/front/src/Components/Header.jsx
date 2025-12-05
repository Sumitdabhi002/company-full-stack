import { Link, useNavigate } from "react-router-dom";

export default function Header() {
  const navigate = useNavigate();

  return (
    <header className="bg-gray-800 text-white p-4 flex justify-between items-center">
      <div className="text-xl font-bold cursor-pointer" onClick={() => navigate("/")}>
        Company Portal
      </div>

      <nav className="flex gap-4">
        <Link to="/home" className="hover:text-gray-300">
          Employees
        </Link>

        <Link to="/departments" className="hover:text-gray-300">
          Departments
        </Link>

         <Link className="hover:text-gray-300" to="/projects">Projects</Link> 
        {/* You can add more links here */}
      </nav>
    </header>
  );
}
