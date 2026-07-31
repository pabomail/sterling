import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";
import logo from '../assets/logo.png'

const links = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-xl shadow-lg py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6">

        {/* Logo */}

        <Link to="/" className="flex items-center">

          <img
            src={logo}
            alt="Sterling Payroll"
            className=" w-[100px]"
          />

        </Link>

        {/* Desktop */}

        <nav className="hidden items-center gap-10 lg:flex">

          {links.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `relative font-medium transition ${
                  isActive
                    ? "text-blue-700"
                    : scrolled
                    ? "text-slate-700 hover:text-blue-700"
                    : "text-white hover:text-blue-200"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.name}

                  {isActive && (
                    <span className="absolute -bottom-2 left-0 h-[3px] w-full rounded-full bg-blue-700"></span>
                  )}
                </>
              )}
            </NavLink>
          ))}

        </nav>

        {/* CTA */}

        <div className="hidden lg:block">

           <a
                  href="mailto:support@sterlingpayrollfinancial.com"
                  className="mt-10 inline-flex items-center rounded-full bg-white px-8 py-4 font-semibold text-blue-700 transition hover:scale-105"
                >
            Contact Us
          </a>

        </div>

        {/* Mobile Toggle */}

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className={`text-2xl lg:hidden ${
            scrolled ? "text-slate-800" : "text-white"
          }`}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

      </div>

      {/* Mobile Menu */}

      <div
        className={`overflow-hidden bg-white transition-all duration-300 lg:hidden ${
          menuOpen ? "max-h-[500px]" : "max-h-0"
        }`}
      >
        <div className="mx-auto max-w-7xl px-6 py-4">

          {links.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `block rounded-xl px-4 py-4 font-medium transition ${
                  isActive
                    ? "bg-blue-50 text-blue-700"
                    : "text-slate-700 hover:bg-slate-100"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}

          <Link
            to="/contact"
            onClick={() => setMenuOpen(false)}
            className="mt-6 block rounded-full bg-blue-700 py-3 text-center font-semibold text-white transition hover:bg-blue-800"
          >
            Contact Us
          </Link>

        </div>
      </div>
    </header>
  );
};

export default Navbar;