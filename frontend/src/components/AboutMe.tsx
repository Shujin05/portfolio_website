import profile from "../assets/pfp.jpg";
import profile2 from "../assets/profile2.jpg"; 
import profile3 from "../assets/profile3.jpg"; 
import profile4 from "../assets/profile4.jpg"; 
import profile5 from "../assets/profile5.jpg"; 
import React, { useState, useEffect } from "react";
import { TypeAnimation } from "react-type-animation";

const AboutMe: React.FC = () => {
  const images = [profile, profile4, profile2, profile5, profile3];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const imageInterval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length); 
    }, 3000);

    return () => clearInterval(imageInterval);
  }, []);

  return (
    <section className="py-20 px-6 flex justify-between items-center">
      <div className="px-12 w-[600px]">
        <TypeAnimation
          sequence={[
            "Hi, I'm Shu Jin !",
            1000,
            "Aspiring Software Engineer",
            1000,
            "Data Science Major",
            1000,
          ]}
          wrapper="span"
          style={{ fontSize: "3em", display: "inline-block" }}
          speed={50}
          repeat={Infinity}
        ></TypeAnimation>
        <p className="font-sans text-lg py-2">
          a Data Science & Analytics and Computer Science student at NUS,
          passionate about the intersection of data science and software
          engineering to build meaningful products
        </p>
      </div>
      <div className="px-20">
        <img
          src={images[currentIndex]} 
          className="w-100 h-100 rounded-full object-cover"
          alt="Profile"
        />
      </div>
    </section>
  );
};

export default AboutMe;
