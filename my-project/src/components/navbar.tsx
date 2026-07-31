import { Link, useLocation } from "react-router";

function Navbar() {
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-5">
        {/* Name */}
        <Link
          to="/"
          className="text-2xl font-bold text-slate-800 hover:text-blue-700 transition"
        >
          My Portfolio 
        </Link>

        {/* Navigation */}
        <div className="flex items-center gap-8 text-m font-medium">
          <Link
            to="/"
            className={`transition ${
              location.pathname === "/"
                ? "text-gray-700"
                : "text-slate-600 hover:text-gray-700"
            }`}
          >
            Home
          </Link>
          <Link
            to="/about"
            className={`transition ${
              location.pathname === "/about"
                ? "text-gray-700"
                : "text-slate-600 hover:text-gray-700"
            }`}
          >
            About
          </Link>
          <Link
            to="/projects"
            className={`transition ${
              location.pathname === "/projects"
                ? "text-gray-700"
                : "text-slate-600 hover:text-gray-700"
            }`}
          >
            Projects
          </Link>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;