
import { Link, useNavigate } from "react-router";
import {
  ShoppingCart,
  Menu,
  X,
  User,
  LogOut,
} from "lucide-react";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState(null);

  const navigate = useNavigate();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Categories", path: "/category" },
    { name: "Products", path: "/product" },
    { name: "About", path: "/about" },
  ];

  // Check logged-in user
  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch {
        setUser(null);
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("userId");

    setUser(null);
    setMenuOpen(false);

    navigate("/login");
  };

  return (
    <nav className="bg-secondary text-white shadow-lg relative z-50">

      <div className="max-w-8xl mx-auto px-5 md:px-8 h-20 flex items-center justify-between">

        
        <Link to="/" className="text-3xl font-extrabold tracking-tight">
          Shop<span className="text-primary">zy</span>
        </Link>

        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.name}>
              <Link
                to={link.path}
                className="text-gray-200 hover:text-primary transition-colors duration-300 font-medium"
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>
        <div className="hidden md:flex items-center gap-5">

          {user ? (
            <>
              <Link
                to="/profile"
                className="flex items-center gap-2 hover:text-primary transition-colors"
              >
                <User size={22} />
                <span>{user.username}</span>
              </Link>

              <button
                onClick={handleLogout}
                className="flex items-center gap-2 hover:text-primary transition-colors"
              >
                <LogOut size={20} />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="hover:text-primary transition-colors"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="hover:text-primary transition-colors"
              >
                Register
              </Link>
            </>
          )}

         
          <Link to="/cart" className="relative hover:text-primary transition">
            <ShoppingCart size={25} />
          </Link>

        </div>

        <div className="flex md:hidden items-center gap-5">

          <Link to="/cart" className="relative">
            <ShoppingCart size={24} />
          </Link>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>

        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden absolute top-full left-0 w-full bg-secondary shadow-xl overflow-hidden transition-all duration-300 ${
          menuOpen
            ? "max-h-96 opacity-100 visible"
            : "max-h-0 opacity-0 invisible"
        }`}
      >

        <ul className="flex flex-col px-6 py-4 gap-5">

          {navLinks.map((link) => (
            <li key={link.name}>
              <Link
                to={link.path}
                onClick={() => setMenuOpen(false)}
                className="block text-gray-200 hover:text-primary transition-colors font-medium"
              >
                {link.name}
              </Link>
            </li>
          ))}

          <hr className="border-gray-600" />

          {user ? (
            <>
              <Link
                to="/profile"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2 hover:text-primary"
              >
                <User size={20} />
                {user.username}
              </Link>

              <button
                onClick={handleLogout}
                className="flex items-center gap-2 text-left hover:text-primary"
              >
                <LogOut size={20} />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
                className="bg-primary text-white text-center py-2.5 rounded-lg font-semibold"
              >
                Login
              </Link>

              <Link
                to="/register"
                onClick={() => setMenuOpen(false)}
                className="bg-primary text-white text-center py-2.5 rounded-lg font-semibold"
              >
                Register
              </Link>
            </>
          )}

        </ul>
      </div>

    </nav>
  );
}
