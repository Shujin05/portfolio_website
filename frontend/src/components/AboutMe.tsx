import profile from "../assets/pfp.jpg";
import profile2 from "../assets/profile2.jpg"; 
import profile3 from "../assets/profile3.mp4"; 
import profile4 from "../assets/profile4.jpg"; 
import profile5 from "../assets/profile5.mp4"; 
import React, { useState, useEffect, useRef } from "react";
import { TypeAnimation } from "react-type-animation";

const AboutMe: React.FC = () => {
  const media = [
    { type: "image", src: profile },
    { type: "video", src: profile3 }, 
    { type: "image", src: profile2 },
    { type: "image", src: profile4 },
    { type: "video", src: profile5 }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const mediaInterval = setInterval(() => {
      if (media[currentIndex].type === "video") {
        if (videoRef.current && videoRef.current.paused) {
          videoRef.current.play();
        }
      } else {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % media.length);
      }
    }, 1500); 

    return () => clearInterval(mediaInterval); 
  }, [currentIndex]);

  const handleVideoEnd = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % media.length);
  };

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
          passionate about using both data science and software
          engineering to build meaningful products
        </p>
      </div>
      <div className="px-20">
        {media[currentIndex].type === "image" ? (
          <img
            src={media[currentIndex].src}
            className="w-100 h-100 rounded-full object-cover"
            alt="Profile"
          />
        ) : (
          <video
            ref={videoRef}
            className="w-100 h-100 rounded-full object-cover"
            onEnded={handleVideoEnd}
            muted
            autoPlay
          >
            <source src={media[currentIndex].src} type="video/mp4" />
          </video>
        )}
      </div>
    </section>
  );
};

export default AboutMe;
