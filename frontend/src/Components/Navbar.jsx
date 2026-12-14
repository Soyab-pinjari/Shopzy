
import { Link } from "react-router";
import { ShoppingCart, Menu, X, User } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Categories", path: "/category" },
    { name: "Products", path: "/product" },
    { name: "About", path: "/about" },
  ];

  return (
    
    <nav className="bg-secondary text-white shadow-lg relative z-50">

      <div className="max-w-7xl mx-auto px-5 md:px-8 h-20 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="text-3xl font-extrabold tracking-tight">
          Shop<span className="text-primary">zy</span>
        </Link>

        {/* Desktop Navigation */}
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

        {/* Right Side Buttons */}
        <div className="hidden md:flex items-center gap-5">

          <Link
            to="/login"
            className="hover:text-primary transition-colors"
          >
            Login
          </Link>

          <Link
            to="/register"
            c className="hover:text-primary transition-colors"
          >
            Register
          </Link>

          <Link to="/cart" className="relative hover:text-primary transition">
            <ShoppingCart size={25} />

            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
              0
            </span>
          </Link>

        </div>

        {/* Mobile Right Side */}
        <div className="flex md:hidden items-center gap-5">

          <Link to="/cart" className="relative">
            <ShoppingCart size={24} />

            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
              0
            </span>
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

        </ul>
      </div>

    </nav>
  );
}
