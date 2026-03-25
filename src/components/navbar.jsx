import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-600">Sazid Portfolio</h1>
        <ul className="flex space-x-6 text-gray-700 font-medium">
          <li>
            <NavLink
              to="/home"
              className={({ isActive }) =>
                isActive ? "text-blue-600 border-b-2 border-blue-600 pb-1" : "hover:text-blue-500"
              }
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                isActive ? "text-blue-600 border-b-2 border-blue-600 pb-1" : "hover:text-blue-500"
              }
            >
              About
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/card"
              className={({ isActive }) =>
                isActive ? "text-blue-600 border-b-2 border-blue-600 pb-1" : "hover:text-blue-500"
              }
            >
              Projects
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                isActive ? "text-blue-600 border-b-2 border-blue-600 pb-1" : "hover:text-blue-500"
              }
            >
              Contact
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/login"
              className={({ isActive }) =>
                isActive ? "text-blue-600 border-b-2 border-blue-600 pb-1" : "hover:text-blue-500"
              }
            >
              Login
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
}