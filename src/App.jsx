import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";


export default function App() {
  return (
    <div className="min-h-screen font-sans bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 text-gray-900">
      <Header />
      <main className="max-w-6xl mx-auto px-6 py-12">
        <Hero />
        <About />
        <Services />
        <Projects />
        <Contact />
        <Footer />
      </main>
    </div>
  );
}
