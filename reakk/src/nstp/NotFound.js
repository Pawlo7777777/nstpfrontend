import React from "react";
import { motion } from "framer-motion";
import './NotFound.css';

const NotFound = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-violet-600 text-white cosmic-background"
    >
      {/* Stars background */}
      <div className="stars"></div>
      <div className="stars2"></div>
      <div className="stars3"></div>
      
      {/* Shooting stars */}
      <div className="shooting-stars">
        {[...Array(12)].map((_, i) => (
          <div key={i} className="shooting-star" style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 50}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${2 + Math.random() * 3}s`
          }}></div>
        ))}
      </div>

      {/* Floating planets - now with 8 planets! */}
      <div className="floating-planets">
        <div className="planet planet-1"></div>
        <div className="planet planet-2"></div>
        <div className="planet planet-3"></div>
        <div className="planet planet-4"></div>
        <div className="planet planet-5"></div>
        <div className="planet planet-6"></div>
        <div className="planet planet-7"></div>
        <div className="planet planet-8"></div>
        <div className="planet planet-9"></div>
      </div>

      {/* Asteroid belt */}
      <div className="asteroid-belt">
        {[...Array(15)].map((_, i) => (
          <div key={i} className="asteroid" style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            width: `${5 + Math.random() * 10}px`,
            height: `${5 + Math.random() * 10}px`,
            animationDelay: `${Math.random() * 10}s`,
            animationDuration: `${30 + Math.random() * 30}s`
          }}></div>
        ))}
      </div>

      <div className="text-center space-y-6 relative z-10 px-4">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <img
            src="http://localhost/apiiii/uploads/boss.jpg"
            alt="Page Not Found Illustration"
            className="w-72 h-72 mx-auto rounded-full border-4 border-white/20 shadow-xl object-cover hover:scale-105 transition-transform duration-500 cosmic-avatar"
          />
        </motion.div>

        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-4"
        >
          <h1 className="text-9xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-yellow-300 drop-shadow-2xl">
            404
          </h1>
          <p className="text-4xl font-bold text-white/90 tracking-wide">
            Galactic Error Detected
          </p>
          <p className="text-xl text-white/70 max-w-lg mx-auto leading-relaxed">
            Our cosmic scanners can't locate this page in the known universe.
            It may have been pulled into a wormhole or destroyed by supernova.
          </p>
        </motion.div>

        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <a
            href="/"
            className="inline-flex items-center px-8 py-4 mt-6 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-bold rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 group warp-button"
          >
            <span>Engage Warp Drive</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </a>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default NotFound;