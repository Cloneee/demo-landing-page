"use client"
import React, { useState, useRef, useEffect } from "react";
import { motion, useAnimation } from "framer-motion";

const MaskedVideoHero = () => {
  const [isEntered, setIsEntered] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const controls = useAnimation();

  const handleEnter = () => {
    setIsEntered(true);
  };

  useEffect(() => {
    if (isEntered) {
      controls.start({
        clipPath: `path("M 0 0 L ${window.innerWidth} 0 L ${window.innerWidth} ${window.innerHeight} L 0 ${window.innerHeight} Z")`,
        backgroundColor: "#995435",
        transition: { duration: 1, ease: [0.76, 0, 0.24, 1] },
      });
      if (videoRef.current) {
        videoRef.current.pause();
      }
    }
  }, [isEntered, controls]);

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-8 overflow-hidden">
      <div className="flex flex-col items-center justify-center w-full max-w-sm sm:max-w-md lg:max-w-lg">
        <motion.div
          className="relative w-[300px] h-[400px] sm:w-[300px] sm:h-[600px] overflow-hidden mb-8"
          style={{
            clipPath: 'path("M 0 200 C 0 0 300 0 300 200 L 300 600 L 0 600 Z")'
          }}
          initial={{ scale: 0, opacity: 0 }}
          animate={controls}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.video
            ref={videoRef}
            className="absolute top-0 left-0 w-full h-full object-cover"
            src="/video-starter.mp4"
            autoPlay
            loop
            muted
            playsInline
            animate={{ opacity: isEntered ? 0 : 1 }}
            transition={{ duration: 0.5 }}
          />
        </motion.div>
      </div>
      <div className="flex flex-col items-center justify-center w-full">
        {/* --- Text Content --- */}
        <motion.div
          className="text-center"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: isEntered ? 50 : 0, opacity: isEntered ? 0 : 1 }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1], delay: 0.5 }}
        >
          <p className="text-xs tracking-widest uppercase mb-2 opacity-70 font-sans">
            A MULTI-DISCIPLINARY DESIGN STUDIO
          </p>
          <h1
            className="text-3xl sm:text-4xl lg:text-5xl font-serif leading-snug tracking-tighter"
            style={{ fontFamily: "Georgia, serif" }}
          >
            Elevating Spaces,
            <br />
            Defining Aesthetics, Cultivating Brands
          </h1>
        </motion.div>

        {/* --- Enter Button --- */}
        <motion.button
          className="swipe up"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: isEntered ? 50 : 0, opacity: isEntered ? 0 : 1 }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1], delay: 0.7 }}
          onClick={handleEnter}
        >
          <a href="#">Enter</a>
        </motion.button>

        {/* --- Sound Text --- */}
        <motion.p
          className="absolute bottom-4 text-[10px] tracking-widest uppercase opacity-50"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: isEntered ? 50 : 0, opacity: isEntered ? 0 : 1 }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1], delay: 0.9 }}
        >
          Click anywhere for sound
        </motion.p>
      </div>
    </div>
  );
};

export default MaskedVideoHero;
