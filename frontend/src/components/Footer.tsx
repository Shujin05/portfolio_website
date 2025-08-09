import React from "react";
import linkedinlogo from "../assets/linkedin.png"

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 py-12 w-full">
        <div className="max-w-4xl mx-auto text-center mb-6 px-4" >
            <h2 className="font-mono text-4xl font-bold mb-2">Contact</h2>
             <p className="text-lg text-gray-300">Let's Stay in Touch!</p>
        </div>
        <div className="py-2 flex justify-center space-x-12">
        <a
            href="https://www.linkedin.com/in/shu-jin-lim/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="hover:text-blue-500 transition-colors"
        >
            <span className="text-white hover:text-gray-400 transition-colors">
            <img 
            src={linkedinlogo}
            className="w-12 h-12"
            />
            </span>
        </a>

        <a
            href="https://github.com/Shujin05"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="hover:text-gray-400 transition-colors"
        >
            <span className="text-white hover:text-gray-400 transition-colors">
            <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            viewBox="0 0 24 24"
            className="w-12 h-12"
            >
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.387.6.11.82-.26.82-.577v-2.23c-3.338.724-4.033-1.61-4.033-1.61-.546-1.388-1.333-1.757-1.333-1.757-1.09-.744.082-.729.082-.729 1.205.086 1.838 1.24 1.838 1.24 1.07 1.835 2.807 1.305 3.492.997.11-.775.418-1.305.762-1.605-2.665-.3-5.466-1.335-5.466-5.93 0-1.31.467-2.382 1.235-3.222-.125-.303-.535-1.523.115-3.176 0 0 1.005-.322 3.3 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.28-1.552 3.285-1.23 3.285-1.23.655 1.653.245 2.873.12 3.176.77.84 1.23 1.912 1.23 3.222 0 4.61-2.807 5.625-5.48 5.92.43.37.823 1.1.823 2.22v3.293c0 .32.21.69.825.572C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12z" />
            </svg>
            </span>
        </a>

        <a
            href="mailto:limshujin2005l@gmail.com"
            aria-label="Send Email"
        >
            <span className="text-white hover:text-gray-400 transition-colors">
            <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            viewBox="0 0 24 24"
            className="w-12 h-12"
            >
            <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
            </svg>
            </span>
        </a>
        </div>
    </footer>
  );
};

export default Footer;
