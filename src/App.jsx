import React from 'react';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Experience from './sections/Experience';
import Achievements from './sections/Achievements';
import Contact from './sections/Contact';

function App() {
  return (
    <div className="font-sans antialiased text-gray-900 bg-slate-50">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Achievements />
        <Contact />
      </main>

      <footer className="bg-gray-900 text-white py-8 text-center border-t border-gray-800">
        <div className="container">
          <p className="mb-2">&copy; 2026 Singarapu Prasanna Kumar. All rights reserved.</p>
          <p className="text-gray-500 text-sm">Built with React, Tailwind CSS & Framer Motion</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
