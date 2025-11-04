import React, { useState } from "react";
import { Link, scroller } from "react-scroll";
import { Menu, X } from "lucide-react";
import logo from "../assets/logo.png";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navLinks = [
    { id: "about", label: "About" },
    { id: "services", label: "Services" },
    { id: "projects", label: "Projects" },
    { id: "contact", label: "Contact" },
  ];

  // smooth scroll when button is clicked
  const handleScrollToContact = () => {
    scroller.scrollTo("contact", {
      smooth: true,
      duration: 600,
      offset: -70,
    });
  };

  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-white/60 border-b border-white/30">
      <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* LOGO + BRAND NAME */}
        <div className="flex items-center gap-3">
          <img
            src={logo}
            alt="Timwork Media Logo"
            className="w-10 h-10 object-contain rounded-lg"
          />
          <span className="font-semibold text-gray-800 text-lg">
            Timwork Digital Agency
          </span>
        </div>

        {/* DESKTOP LINKS */}
        <ul className="hidden md:flex items-center gap-6 text-sm">
          {navLinks.map((link) => (
            <li key={link.id}>
              <Link
                to={link.id}
                smooth={true}
                duration={600}
                offset={-70}
                className="hover:text-pink-600 cursor-pointer transition"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* CTA BUTTON (DESKTOP) */}
        <button
          onClick={handleScrollToContact}
          className="hidden md:inline-block px-5 py-2 rounded-lg bg-gradient-to-r from-pink-500 to-rose-500 text-white text-sm font-medium shadow-md hover:shadow-lg hover:scale-[1.03] transition-transform duration-200"
        >
          Get in touch
        </button>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-gray-700"
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {/* MOBILE MENU DROPDOWN */}
      {menuOpen && (
        <div className="md:hidden bg-white/90 backdrop-blur-md border-t border-gray-200">
          <ul className="flex flex-col items-center gap-4 py-4">
            {navLinks.map((link) => (
              <li key={link.id}>
                <Link
                  to={link.id}
                  smooth={true}
                  duration={600}
                  offset={-70}
                  onClick={() => setMenuOpen(false)}
                  className="text-gray-700 hover:text-pink-600 transition"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <button
                onClick={() => {
                  setMenuOpen(false);
                  handleScrollToContact();
                }}
                className="px-4 py-2 rounded-lg bg-gradient-to-r from-pink-500 to-rose-500 text-white text-sm font-medium shadow-md hover:shadow-lg hover:scale-[1.03] transition-transform duration-200"
              >
                Get in touch
              </button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
