import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { name: "Home", href: "#home" },
    { name: "Experience", href: "#experience" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    {
      name: "Achievements & Certifications",
      href: "#achievements",
    },
    { name: "Contact", href: "#contact" },
  ];

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/95 backdrop-blur-lg border-b border-gray-800">
      
      {/* Navbar Container */}
      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10 lg:px-12">
        <div className="h-20 flex items-center justify-between">

          {/* Logo */}
          <a
            href="#home"
            onClick={handleLinkClick}
            className="
              text-2xl
              sm:text-3xl
              font-bold
              tracking-wide
              text-white
              hover:text-gray-300
              transition-colors
              duration-300
              shrink-0
            "
          >
            Muskan Pandey
          </a>

          {/* Desktop Navigation */}
          <ul className="hidden lg:flex items-center gap-6 xl:gap-9 text-sm xl:text-base font-medium">
            {navItems.map((item) => (
              <li key={item.name}>
                <a
                  href={item.href}
                  className="
                    relative
                    text-gray-200
                    hover:text-white
                    transition-colors
                    duration-300
                    whitespace-nowrap
                    py-2
                  "
                >
                  {item.name}

                  {/* Hover underline */}
                  <span
                    className="
                      absolute
                      left-0
                      -bottom-1
                      w-0
                      h-0.5
                      bg-white
                      transition-all
                      duration-300
                      group-hover:w-full
                    "
                  ></span>
                </a>
              </li>
            ))}
          </ul>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="
              lg:hidden
              flex
              items-center
              justify-center
              w-11
              h-11
              rounded-lg
              border
              border-gray-700
              text-white
              hover:bg-gray-800
              transition-all
              duration-300
            "
          >
            {menuOpen ? (
              <span className="text-3xl leading-none font-light">
                ×
              </span>
            ) : (
              <span className="text-2xl leading-none">
                ☰
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`
          lg:hidden
          overflow-hidden
          transition-all
          duration-300
          ease-in-out
          ${
            menuOpen
              ? "max-h-125 opacity-100"
              : "max-h-0 opacity-0"
          }
        `}
      >
        <div className="border-t border-gray-800 bg-black">
          <ul className="px-5 sm:px-6 py-4 space-y-1">

            {navItems.map((item) => (
              <li key={item.name}>
                <a
                  href={item.href}
                  onClick={handleLinkClick}
                  className="
                    flex
                    items-center
                    min-h-12
                    w-full
                    px-4
                    py-3
                    rounded-lg
                    text-gray-200
                    text-base
                    font-medium
                    hover:text-white
                    hover:bg-gray-900
                    transition-all
                    duration-300
                  "
                >
                  {item.name}
                </a>
              </li>
            ))}

          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;