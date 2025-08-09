import { useRef } from "react";
import { useInView } from "framer-motion";
import htxLogo from "../assets/htx_logo.png";
import enterpriseLogo from "../assets/enterprise_logo.png";
import sutdLogo from "../assets/sutd_logo.png";
import { motion, useScroll, useTransform } from "framer-motion";

const experiences = [
  {
    logo: htxLogo,
    company: "Home Team Science & Technology Agency",
    role: "Software Engineer Intern",
    description:
      "collaborated in a team of 4 to develop a prototype full-stack AI website that generates drug preventive educational posters based on user prompt",
    date: "Jun 2025 - Aug 2025",
  },
  {
    logo: htxLogo,
    company: "Home Team Science & Technology Agency",
    role: "AI Engineer Intern",
    description:
      "implemented web scraping scripts and generated synthetic data to support HTX's in house LLM training",
    date: "Dec 2024 - Jan 2025",
  },
  {
    logo: enterpriseLogo,
    company: "Enterprise Singapore",
    role: "Market Research Intern",
    description:
      "conducted data analysis and literatures reviews to develop research briefs and identify regions in Southeast Asia with high investment potential for infrastructure development",
    date: "Feb 2024 - Jul 2024",
  },
  {
    logo: sutdLogo,
    company: "Singapore University of Technology and Design",
    role: "Product Engineering Research Student",
    description:
      "developed a prototype kangaroo-inspired robot with 3D printing, CAD and robotic programming, under the supervision of SUTD profesors",
    date: "Mar 2022 - Feb 2023",
  },
];

const WorkExperience: React.FC = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const coloredHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section ref={containerRef} className="py-12 px-6">
      <h2 className="text-3xl font-bold text-white font-mono mb-10">
        Work Experience
      </h2>

      <div className="flex">
        <div className="flex flex-col items-center mr-6 relative">
          <motion.div
            className="absolute top-0 bottom-0 w-[2px] bg-white" 
            style={{ height: coloredHeight }}
          />

          {experiences.map((exp, idx) => {
            const ref = useRef(null);
            const isInView = useInView(ref, { once: true, margin: "-100px" });

            return (
              <motion.div
                key={idx}
                ref={ref}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: idx * 0.2 }}
                className="py-10 mb-30 relative z-10"
              >
                <img
                  src={exp.logo}
                  alt={exp.company}
                  className="w-16 h-16 rounded-full object-contain"
                />
              </motion.div>
            );
          })}
        </div>

        <div className="flex flex-col space-y-25">
          {experiences.map((exp, idx) => {
            const ref = useRef(null);
            const isInView = useInView(ref, { once: true, margin: "-100px" });

            return (
              <motion.div
                key={idx}
                ref={ref}
                initial={{ opacity: 0, x: 100 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: idx * 0.2 }}
                className={`text-white rounded-xl px-6 py-4 flex justify-between items-center w-[1000px] bg-gray-900`}
              >
                <div>
                  <h2 className="text-2xl font-bold font-sans py-2">{exp.company}</h2>
                  <p className="font-mono">{exp.role}</p>
                  <ul className="list-disc list-inside mb-4 mt-2 text-sm w-[700px]">
                    <li>{exp.description}</li>
                  </ul>
                </div>
                <span className="text-sm">{exp.date}</span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WorkExperience;
