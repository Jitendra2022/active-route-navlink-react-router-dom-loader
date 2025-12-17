import { NavLink } from "react-router-dom";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white shadow-md h-12 flex items-center justify-center">
      <nav>
        <ul className="flex gap-6 text-sm font-medium">
          <NavLink
            to="/Home"
            className={({ isActive }) =>
              isActive
                ? "bg-green-600 text-white font-bold px-3 py-1 rounded"
                : "text-gray-700 hover:text-green-600 px-3 py-1"
            }
          >
            Home
          </NavLink>
          <NavLink to="/about" className={({ isActive }) =>
              isActive
                ? "bg-green-600 text-white font-bold px-3 py-1 rounded"
                : "text-gray-700 hover:text-green-600 px-3 py-1"
            }>
            About
          </NavLink>
          <NavLink
            to="/contact-us"
            className={({ isActive }) =>
              isActive
                ? "bg-green-600 text-white font-bold px-3 py-1 rounded"
                : "text-gray-700 hover:text-green-600 px-3 py-1"
            }
          >
            contactUS
          </NavLink>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
