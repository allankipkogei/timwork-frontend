import React from "react";
import { motion } from "framer-motion";
import hero1 from "../assets/hero1.jpg"; // correctly imported

export default function Hero() {
  return (
    <section
      id="hero"
      className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center mt-12 px-6 max-w-6xl mx-auto scroll-mt-16"
    >
      {/* LEFT: Text Section */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
      >
        <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
          Timwork Digital Agency —{" "}
          <span className="bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-rose-500 bg-clip-text text-transparent">
            Crafting bold visuals
          </span>{" "}
          & memorable campaigns
        </h1>

        <p className="mt-5 text-gray-700 max-w-xl">
          We help brands tell stories that move audiences — through video,
          creative strategy, and social-first campaigns that grow attention and
          drive revenue.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href="#projects"
            className="px-6 py-3 rounded-lg bg-gradient-to-r from-indigo-600 to-fuchsia-600 text-white font-semibold shadow hover:opacity-90 transition"
          >
            See our work
          </a>
          <a
            href="#contact"
            className="px-6 py-3 rounded-lg border border-gray-300 hover:bg-gray-100 transition"
          >
            Start a project
          </a>
        </div>

        <div className="mt-6 flex flex-wrap gap-3 text-sm text-gray-600">
          {["Video Production", "Branding", "Social Ads"].map((tag) => (
            <div
              key={tag}
              className="bg-white/80 border rounded-lg px-3 py-2 hover:bg-gradient-to-r hover:from-pink-100 hover:to-rose-100 transition"
            >
              {tag}
            </div>
          ))}
        </div>
      </motion.div>

      {/* RIGHT: Image Section */}
      <motion.div
        className="rounded-2xl overflow-hidden shadow-xl"
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
      >
        <img
          src={hero1} // ✅ use imported variable here
          alt="Timwork Media Hero"
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
        />
      </motion.div>
    </section>
  );
}
