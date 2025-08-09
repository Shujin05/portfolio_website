import React from "react";

const Navbar: React.FC = () => {
  return (
    <nav className="sticky top-0 bg-gray-900 text-white flex justify-between items-center px-12 py-4 shadow-md z-50">
      <div>
        <h2 className="font-mono text-lg">Shu Jin</h2>
      </div>

      <div className="flex items-center space-x-8 px-6">
        <a href="#about">
          <span className="font-mono text-white hover:text-gray-400">About Me</span>
        </a>
        <a href="#experience">
          <span className="font-mono text-white hover:text-gray-400">Experience</span>
        </a>
        <a href="#projects">
          <span className="font-mono text-white hover:text-gray-400">Projects</span>
        </a>
        <a href="#contact">
          <span className="font-mono text-white hover:text-gray-400">Contact</span>
        </a>

        <a
          href="/limshujin_cv.pdf" 
          download="limshujin_cv.pdf"
          className="font-mono bg-white hover:bg-gray-400 hover:text-white py-2 px-4 rounded-full transition-colors"
        >
          <span className="text-gray-900 hover:text-white">
          Download Resume
          </span>
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
