import "./index.css";
import WorkExperience from "./components/WorkExperience";
import Navbar from "./components/Navbar";
import AboutMe from "./components/AboutMe";
import Projects from "./components/Projects";
import Footer from "./components/Footer";

function App() {
  return (
    <div
      className="min-h-screen min-w-screen bg-cover bg-center bg-fixed bg-gradient-to-r from-[#0f172a]  to-[#334155]"
    >
      <div className="w-full">
        <Navbar />
      <div id="about" className="w-full">
        <AboutMe />
      </div>
      <div id="experience" className= "items-center p-10">
        <WorkExperience />
      </div>
      <div id="projects" className= "items-center p-10">
        <Projects />
      </div>
      <div id="contact" className= "items-center p-10 w-full">
        <Footer />
      </div>
    </div>
    </div>
  );
}

export default App;