import React from "react";
import { useRef } from "react";
import brewhaven from "../assets/bewhaven.png"
import coralquest from "../assets/coralquest.png"
import sobergraphics from "../assets/sobergraphics.png"
import quickart from "../assets/quickart.png"
import pawgress from "../assets/pawgress.png"
import car_resale from "../assets/car_resale.png"

const projects = [
  {
    image: sobergraphics,
    name: "SoberGraphics.sg",
    skills: ["HTML", "CSS", "Javascript", "Dall-E", "GPT-4o", "Flask"],
    type: "SWE",
    description:
      "A full-stack AI website that generates drug preventive educational posters tailored to intended target audience based on user prompt",
    link: "https://github.com/Shujin05/SoberGraphics",
  },
  {
    image: pawgress,
    name: "Pawgress",
    skills: ["React Native", "Node.js", "MongoDB", "Typescript"],
    type: "SWE",
    description:
      "A productivity mobile application to encourage users to stay focussed during study sessions, with the companion of a virtual pet cat",
    link: "https://github.com/yk-tuturu/study-app",
  },
  {
    image: quickart,
    name: "QuicKart",
    skills: ["React", "Javascript", "MongoDB", "Node.js"],
    type: "SWE",
    description:
      "A full-stack online minimart for users to exchange vouchers for grocery supplies, with a dedicated admin panel for store owners to track inventory and manage orders",
    link: "https://github.com/Shujin05/QuicKart",
  },
  {
    image: brewhaven,
    name: "BrewHaven",
    skills: ["React", "Javascript", "MongoDB", "Node.js"],
    type: "SWE",
    description:
      "A full-stack food delivery website for users to browse menu items and order food, with a dedicated admin panel for restaurant owners to track inventory and manage orders",
    link: "https://github.com/Shujin05/BrewHaven",
  },
  {
    image: coralquest,
    name: "CoralQuest",
    skills: ["React Native", "Typescript", "Supabase"],
    type: "SWE",
    description:
      "A mobile learning application that gamifies coral education, with a leaderboard, bite-sized content with post-lecture quizzes and a points system",
    link: "https://github.com/Shujin05/CoralQuest",
  },
  {
    image: car_resale,
    name: "Car Resale Price Prediction",
    skills: ["Python", "Pandas", "Scikit-learn", "Streamlit", "Matplotlib", "Beautiful Soup"],
    type: "Data Science",
    description:
      "Scraped and pre-processed data from popular car resale websites in Malaysia to develop a machine learning model to predict the resale price of a car",
    link: "https://github.com/Shujin05/car-resale-price-prediction",
  },
];

const Projects: React.FC = () => {
  return (
    <section className="py-12 px-6">
      <h2 className="text-3xl font-bold text-white font-mono mb-10">Projects</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => {
          const cardRef = useRef<HTMLDivElement>(null);

          const handleMouseMove = (e: React.MouseEvent) => {
            if (!cardRef.current) return;
            const card = cardRef.current;
            const rect = card.getBoundingClientRect();

            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * 10; 
            const rotateY = ((centerX - x) / centerX) * 10; 

            card.style.transform = `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
          };

          const handleMouseLeave = () => {
            if (!cardRef.current) return;
            cardRef.current.style.transform = `perspective(600px) rotateX(0deg) rotateY(0deg)`;
          };

          return (
            <div
              key={index}
              ref={cardRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="bg-gray-700 rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
              style={{ transition: "transform 0.2s ease" }} 
            >
              <img
                src={project.image}
                alt={project.name}
                className="w-80 h-45 object-contain mb-4"
              />
              <h3 className="text-2xl font-bold mb-2 font-mono">{project.name}</h3>
              <div className="space-x-2 flex flex-wrap gap-2">
                {project.skills.map((skill, index) => (
                  <p
                    className="inline-block text-sm bg-gray-900 rounded-full px-3 py-1 text-white"
                    key={index}
                  >
                    {skill}
                  </p>
                ))}
              </div>
              <p className="text-white mb-4 py-2">{project.description}</p>
              {project.link.startsWith("http") ? (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gray-900 rounded py-2 px-4 hover:underline font-semibold"
                >
                  <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="white"
                  viewBox="0 0 24 24"
                  className="w-6 h-6 inline-block"
                  >
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.387.6.11.82-.26.82-.577v-2.23c-3.338.724-4.033-1.61-4.033-1.61-.546-1.388-1.333-1.757-1.333-1.757-1.09-.744.082-.729.082-.729 1.205.086 1.838 1.24 1.838 1.24 1.07 1.835 2.807 1.305 3.492.997.11-.775.418-1.305.762-1.605-2.665-.3-5.466-1.335-5.466-5.93 0-1.31.467-2.382 1.235-3.222-.125-.303-.535-1.523.115-3.176 0 0 1.005-.322 3.3 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.28-1.552 3.285-1.23 3.285-1.23.655 1.653.245 2.873.12 3.176.77.84 1.23 1.912 1.23 3.222 0 4.61-2.807 5.625-5.48 5.92.43.37.823 1.1.823 2.22v3.293c0 .32.21.69.825.572C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                  <span className="text-white px-2">Github</span>
                </a>
              ) : (
                <p className="text-gray-500 italic">{project.link}</p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Projects;
