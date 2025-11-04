import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const services = [
  {
    title: "Brand Strategy",
    desc: "Positioning, naming, and messaging that resonates with your audience.",
    details:
      "Our brand strategy process helps businesses find their voice and connect with the right audience. We craft positioning statements, tone of voice, and storytelling frameworks that turn your brand into a movement.",
  },
  {
    title: "Video Production",
    desc: "From concept to shoot to final edit — cinematic stories that convert.",
    details:
      "We handle the full production cycle — creative concept, scripting, shooting, editing, and post-production — all in-house. Whether it’s a product launch or brand documentary, our visuals captivate and convert.",
  },
  {
    title: "Social Media",
    desc: "Content calendars, community growth, and ad campaign strategy.",
    details:
      "We build consistent, engaging, and data-driven social media strategies. From reels to campaigns, we help brands grow audiences and drive measurable impact across platforms.",
  },
];

export default function Services() {
  const [selectedService, setSelectedService] = useState(null);

  return (
    <>
      <section
        id="services"
        className="mt-24 px-6 max-w-6xl mx-auto text-center scroll-mt-16"
      >
        <motion.h3
          className="text-3xl font-bold bg-gradient-to-r from-pink-600 to-rose-500 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Our Services
        </motion.h3>
        <motion.p
          className="text-gray-700 mt-3 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          We cover the full creative cycle — strategy, production, and
          distribution.
        </motion.p>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              className="p-6 rounded-2xl border bg-white/80 backdrop-blur shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 * i }}
            >
              <h4 className="font-semibold text-lg text-gray-900">{s.title}</h4>
              <p className="mt-2 text-sm text-gray-700">{s.desc}</p>
              <button
                onClick={() => setSelectedService(s)}
                className="mt-4 inline-block text-sm font-medium text-rose-500 hover:underline"
              >
                Learn more →
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white rounded-2xl shadow-2xl p-6 max-w-lg w-full relative"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <h4 className="text-2xl font-bold text-gray-900">
                {selectedService.title}
              </h4>
              <p className="mt-3 text-gray-700 leading-relaxed">
                {selectedService.details}
              </p>

              <button
                onClick={() => setSelectedService(null)}
                className="absolute top-4 right-4 text-gray-400 hover:text-rose-500 transition"
              >
                ✕
              </button>

              <div className="mt-6 flex justify-end">
                <button
                  onClick={() => setSelectedService(null)}
                  className="px-5 py-2 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-full font-medium hover:opacity-90 transition"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
