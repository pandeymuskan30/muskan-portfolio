import { useState } from "react";

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);

  return (

    <nav className="fixed top-0 left-0 w-full bg-black/90 backdrop-blur-md text-white border-b border-gray-800 z-50">

      {/* Navbar Container */}
      <div className="flex justify-between items-center px-6 md:px-12 py-5">

        {/* Logo */}
        <h1 className="text-2xl md:text-3xl font-bold tracking-wide">
          Muskan.
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-10 text-lg font-medium">

          <li>
            <a
              href="#home"
              className="hover:text-gray-400 transition duration-300"
            >
              Home
            </a>
          </li>

          <li>
            <a
              href="#experience"
              className="hover:text-gray-400 transition duration-300"
            >
              Experience
            </a>
          </li>

          <li>
            <a
              href="#skills"
              className="hover:text-gray-400 transition duration-300"
            >
              Skills
            </a>
          </li>

          <li>
            <a
              href="#projects"
              className="hover:text-gray-400 transition duration-300"
            >
              Projects
            </a>
          </li>

          <li>
            <a
              href="#achievements"
              className="hover:text-gray-400 transition duration-300"
            >
              Achievements & Certifications
            </a>
          </li>

          <li>
            <a
              href="#contact"
              className="hover:text-gray-400 transition duration-300"
            >
              Contact
            </a>
          </li>

        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-3xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

      </div>

      {/* Mobile Menu */}
      {menuOpen && (

        <ul className="md:hidden flex flex-col gap-6 px-6 pb-6 pt-2 text-lg bg-black border-t border-gray-800">

          <li>
            <a
              href="#home"
              onClick={() => setMenuOpen(false)}
              className="block hover:text-gray-400 transition duration-300"
            >
              Home
            </a>
          </li>

          <li>
            <a
              href="#experience"
              onClick={() => setMenuOpen(false)}
              className="block hover:text-gray-400 transition duration-300"
            >
              Experience
            </a>
          </li>

          <li>
            <a
              href="#skills"
              onClick={() => setMenuOpen(false)}
              className="block hover:text-gray-400 transition duration-300"
            >
              Skills
            </a>
          </li>

          <li>
            <a
              href="#projects"
              onClick={() => setMenuOpen(false)}
              className="block hover:text-gray-400 transition duration-300"
            >
              Projects
            </a>
          </li>

          <li>
            <a
              href="#achievements"
              onClick={() => setMenuOpen(false)}
              className="block hover:text-gray-400 transition duration-300"
            >
              Achievements & Certifications
            </a>
          </li>

          <li>
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="block hover:text-gray-400 transition duration-300"
            >
              Contact
            </a>
          </li>

        </ul>

      )}

    </nav>

  );
}

export default Navbar;