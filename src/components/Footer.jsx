import React from "react";
import { Instagram } from "lucide-react";
import logo from "../assets/logo.png";

export default function Footer() {
  const email = "timworkagency@gmail.com"; // 👈 Dynamic email variable
  const location = "Eldoret, Kenya";

  return (
    <footer className="bg-gray-900 text-gray-300 py-12 mt-20">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10">
        
        {/* --- LOGO & VISION --- */}
        <div>
          <div className="flex items-center gap-3">
            <img
              src={logo}
              alt="Timwork Media Logo"
              className="w-10 h-10 object-contain rounded-lg"
            />
            <h3 className="text-2xl font-bold text-white">Timwork Digital Agency</h3>
          </div>

          <p className="mt-3 text-gray-400 leading-relaxed">
            Crafting bold visuals & unforgettable campaigns that inspire audiences 
            and elevate brands worldwide.
          </p>
        </div>

        {/* --- CONTACT --- */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-3">Contact</h4>
          <p className="text-gray-400">📍 {location}</p>
          <a
            href={`mailto:${email}`}
            className="text-gray-400 hover:text-pink-500 transition"
          >
            📧 {email}
          </a>
        </div>

        {/* --- SOCIALS --- */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-3">Follow Us</h4>
          <a
            href="https://instagram.com/timworkagency"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-pink-500 transition"
          >
            <Instagram size={22} />
            Instagram
          </a>
        </div>
      </div>

      <div className="border-t border-gray-800 mt-10 pt-6 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} Timwork Digital Agency. All rights reserved.
      </div>
    </footer>
  );
}
