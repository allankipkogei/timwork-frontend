import React from "react";
import { motion } from "framer-motion";
import about1 from "../assets/about1.jpg";
import about2 from "../assets/about2.jpg";
import about3 from "../assets/about3.jpg";

export default function About() {
  return (
    <section
      id="about"
      className="mt-24 px-6 max-w-6xl mx-auto scroll-mt-16"
    >
      <motion.div
        className="bg-white/60 p-8 rounded-2xl border backdrop-blur-sm shadow-sm"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <div className="md:flex md:items-center md:gap-10">
          {/* Text Section */}
          <motion.div
            className="md:w-1/2"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-rose-500 bg-clip-text text-transparent">
              About Digital Agency
            </h2>
            <p className="mt-4 text-gray-700 leading-relaxed">
              We are a creative studio focused on storytelling through video and
              digital experiences. From startups to scaleups, we build campaigns
              that cut through the noise and capture hearts.
            </p>
            <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gray-700">
              <li>• Strategic storytelling</li>
              <li>• Full production</li>
              <li>• Social-first creative</li>
              <li>• Performance-driven ads</li>
            </ul>
          </motion.div>

          {/* Image Section */}
          <motion.div
            className="md:w-1/2 mt-6 md:mt-0 grid grid-cols-2 gap-3"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <img
              src={about1}
              alt="Timwork team working on a project"
              className="rounded-lg object-cover w-full h-40"
            />
            <img
              src={about2}
              alt="Creative workspace"
              className="rounded-lg object-cover w-full h-40"
            />
            <img
              src={about3}
              alt="Behind the scenes video production"
              className="rounded-lg object-cover w-full h-40"
            />
            <motion.div
              className="rounded-lg bg-gradient-to-br from-indigo-500 to-rose-400 text-white flex items-center justify-center font-semibold text-center"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              Let’s Create
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
