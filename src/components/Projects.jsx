import React, { useState } from "react";
import { motion } from "framer-motion";
import { Dialog } from "@headlessui/react";
import project1 from "../assets/project1.jpg";
import project2 from "../assets/project2.jpg";
import project3 from "../assets/project3.jpg";

const projects = [
  { title: "Live Performance Shoot", tag: "Video Production", img: project1 },
  { title: "Timco Rebrand", tag: "Brand Identity", img: project2 },
  { title: "#TimworkOnSet", tag: "Social Media Campaign", img: project3 },
];

export default function Projects() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section id="projects" className="mt-24 px-6 max-w-6xl mx-auto scroll-mt-16">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
      >
        <h3 className="text-3xl font-bold bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-rose-500 bg-clip-text text-transparent">
          Selected Projects
        </h3>

        {/* View All Button */}
        <button
          onClick={() => setIsOpen(true)}
          className="px-4 py-2 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white text-sm font-medium hover:opacity-90 transition"
        >
          View all →
        </button>
      </motion.div>

      {/* Project Grid */}
      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((p, i) => (
          <motion.div
            key={p.title}
            className="relative rounded-2xl overflow-hidden group shadow-lg"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            viewport={{ once: true }}
          >
            <img
              src={p.img}
              alt={p.title}
              className="w-full h-64 object-cover transform group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition duration-500"></div>
            <div className="absolute bottom-4 left-4 text-white opacity-0 group-hover:opacity-100 transition duration-500">
              <div className="text-sm text-pink-300">{p.tag}</div>
              <div className="font-semibold text-lg">{p.title}</div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Modal */}
      <Dialog open={isOpen} onClose={() => setIsOpen(false)} className="relative z-50">
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" aria-hidden="true" />
        <div className="fixed inset-0 flex items-center justify-center p-6">
          <Dialog.Panel className="bg-white rounded-2xl max-w-4xl w-full p-6 shadow-2xl overflow-y-auto max-h-[90vh]">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-gray-800">All Projects</h2>
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-500 hover:text-gray-700 text-lg"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {projects.map((p) => (
                <div key={p.title} className="relative rounded-lg overflow-hidden group">
                  <img
                    src={p.img}
                    alt={p.title}
                    className="w-full h-48 object-cover transform group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition duration-300 flex flex-col justify-end p-3">
                    <p className="text-xs text-pink-300">{p.tag}</p>
                    <p className="text-white font-semibold">{p.title}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 text-right">
              <a
                href="https://www.instagram.com/timworkagency/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-rose-500 hover:underline"
              >
                View more on Instagram →
              </a>
            </div>
          </Dialog.Panel>
        </div>
      </Dialog>
    </section>
  );
}
