import { Link, NavLink } from "react-router-dom";
import { FaExpeditedssl } from "react-icons/fa6";

function Navbar() {
  return (
    <nav className="flex fixed top-0 left-0 right-0 justify-between items-center h-16 px-8 bg-slate-900 text-white">
      <div className="logo font-bold text-xl flex items-center gap-2">
        PassMan
        <FaExpeditedssl />
      </div>
      <ul className="flex md:gap-15 gap-10 font-semibold">
        <li>
          <NavLink
            to="/"
            className={({ isActive }) => (isActive ? "text-green-400" : "")}
            end
          >
            Home
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/password"
            className={({ isActive }) => (isActive ? "text-green-400" : "")}
          >
            All Password
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
