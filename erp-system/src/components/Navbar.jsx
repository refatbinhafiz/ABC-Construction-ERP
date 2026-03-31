import { NavLink } from "react-router-dom";

function Navbar() {
  const linkStyle = "px-3 py-2 rounded transition-all duration-200";
  const activeStyle = "bg-blue-900 shadow-md";

  return (
    <nav className="bg-blue-700 text-white p-3 sm:p-5 flex flex-col sm:flex-row justify-between items-center shadow-lg">
      <h1 className="font-bold text-lg sm:text-xl mb-2 sm:mb-0 tracking-wide">
        ABC Construction ERP
      </h1>

      <div className="flex flex-col sm:flex-row gap-2 sm:gap-4">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `${linkStyle} ${isActive ? activeStyle : "hover:bg-blue-500"}`
          }
        >
          Dashboard
        </NavLink>

        <NavLink
          to="/projects"
          className={({ isActive }) =>
            `${linkStyle} ${isActive ? activeStyle : "hover:bg-blue-500"}`
          }
        >
          Projects
        </NavLink>

        <NavLink
          to="/tasks"
          className={({ isActive }) =>
            `${linkStyle} ${isActive ? activeStyle : "hover:bg-blue-500"}`
          }
        >
          Tasks & Teams
        </NavLink>

        <NavLink
          to="/payments"
          className={({ isActive }) =>
            `${linkStyle} ${isActive ? activeStyle : "hover:bg-blue-500"}`
          }
        >
          Payments
        </NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
