import React, { useState } from "react";
import { motion } from "framer-motion";

export default function Contact() {
  const [status, setStatus] = useState("idle");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const response = await fetch("https://formspree.io/f/xjkpqpja", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  return (
    <motion.section
      id="contact"
      className="py-24 bg-gradient-to-br from-indigo-50 via-pink-50 to-rose-50 scroll-mt-16"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <div className="max-w-4xl mx-auto text-center px-6">
        <h2 className="text-3xl font-extrabold bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-rose-500 bg-clip-text text-transparent mb-4">
          Get in Touch
        </h2>
        <p className="mb-10 text-gray-700">
          We’d love to collaborate with you. Fill out the form below and we’ll
          get back to you soon!
        </p>

        <form
          onSubmit={handleSubmit}
          className="bg-white/80 backdrop-blur-md rounded-2xl shadow-xl p-8 max-w-xl mx-auto border border-gray-100"
        >
          <div className="mb-5">
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your Name"
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-fuchsia-400 transition"
            />
          </div>
          <div className="mb-5">
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Your Email"
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-fuchsia-400 transition"
            />
          </div>
          <div className="mb-5">
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Your Message"
              rows="5"
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-fuchsia-400 transition"
            />
          </div>

          <motion.button
            whileTap={{ scale: 0.97 }}
            type="submit"
            disabled={status === "sending"}
            className="bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-rose-500 text-white px-6 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition w-full"
          >
            {status === "sending" ? "Sending..." : "Send Message"}
          </motion.button>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: status === "success" || status === "error" ? 1 : 0 }}
            className="mt-4"
          >
            {status === "success" && (
              <p className="text-green-600">✅ Message sent successfully!</p>
            )}
            {status === "error" && (
              <p className="text-red-600">
                ❌ Something went wrong. Please try again.
              </p>
            )}
          </motion.div>
        </form>
      </div>
    </motion.section>
  );
}
