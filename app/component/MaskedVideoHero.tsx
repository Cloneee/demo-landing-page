"use client"
import React from "react";
import { motion } from "framer-motion";

const MaskedVideoHero = () => {
  // const masking = <svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" style={{ position: 'absolute' }}><defs><clipPath id="idClipMagic" clipPathUnits="objectBoundingBox"><path d="M0,1 L0,0.2 Q0.5,-0.2 1,0.2 L1,1 Z"></path></clipPath></defs></svg>

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-8 overflow-hidden">
      {/*{masking}*/}
      <div className="flex flex-col items-center justify-center w-full max-w-sm sm:max-w-md lg:max-w-lg">
        <motion.div
          className="relative w-[300px] h-[400px] sm:w-[300px] sm:h-[600px] overflow-hidden mb-8"
          style={{
            // clipPath: 'url(#idClipMagic)',
            clipPath: 'path("M 0 200 C 0 0 300 0 300 200 L 300 600 L 0 600 Z")'
          }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
        >
          <video
            className="absolute top-0 left-0 w-full h-full object-cover"
            src="/video-starter.mp4"
            autoPlay
            loop
            muted
            playsInline
          />
        </motion.div>
      </div>
      <div className="flex flex-col items-center justify-center w-full">
        {/* --- Text Content --- */}
        <motion.div
          className="text-center"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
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
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1], delay: 0.7 }}
        >
          <a href="#">Enter</a>
        </motion.button>

        {/* --- Sound Text --- */}
        <motion.p
          className="absolute bottom-4 text-[10px] tracking-widest uppercase opacity-50"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1], delay: 0.9 }}
        >
          Click anywhere for sound
        </motion.p>
      </div>
    </div>
  );
};

export default MaskedVideoHero;
