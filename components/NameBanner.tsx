"use client";

import { motion } from "framer-motion";

export default function NameBanner() {
  // We define a base delay so you can easily adjust it in one place if 1s feels too long or short
  const BASE_DELAY = 1.0; 

  return (
    <div className="absolute inset-0 z-20 flex flex-col items-center justify-center w-full pointer-events-none select-none">
      
      {/* 1. The Main Wrapper now waits 1 second before fading in */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ 
          duration: 0.5, 
          delay: BASE_DELAY 
        }}
        className="relative w-full max-w-[1000px] px-4 mx-auto box-border"
      >
        
        {/* Top Line: ETHAN MCINTYRE */}
        <div className="w-full border-t border-b border-white/20 py-2 overflow-hidden">
          <motion.h1
            initial={{ x: "-20%", opacity: 0 }}
            animate={{ x: "0%", opacity: 1 }}
            transition={{
              duration: 0.8,
              delay: BASE_DELAY, // Waits 1 second before sliding
              ease: "backOut",
            }}
            className="m-0 relative -top-[0.22em] leading-none text-[8vw] sm:text-6xl md:text-7xl font-bold text-white text-center whitespace-nowrap tracking-wider"
          >
            ETHAN MCINTYRE
          </motion.h1>
        </div>

        {/* Bottom Lines: services (hang below the name so the name stays vertically centered) */}
        <div className="absolute top-full left-0 w-full px-4">
        <div className="w-full border-b border-white/20 py-2 overflow-hidden">
          <motion.p
            initial={{ x: "20%", opacity: 0 }}
            animate={{ x: "0%", opacity: 1 }}
            transition={{
              duration: 0.8,
              delay: BASE_DELAY + 0.15,
              ease: "backOut",
            }}
            className="m-0 relative -top-[0.22em] leading-none text-base sm:text-3xl md:text-4xl font-bold text-white/80 text-center whitespace-nowrap tracking-wider"
          >
            BOOKKEEPING &amp; ACCOUNTING
          </motion.p>
        </div>

        <div className="w-full border-b border-white/20 py-2 overflow-hidden">
          <motion.p
            initial={{ x: "-20%", opacity: 0 }}
            animate={{ x: "0%", opacity: 1 }}
            transition={{
              duration: 0.8,
              delay: BASE_DELAY + 0.3,
              ease: "backOut",
            }}
            className="m-0 relative -top-[0.22em] leading-none text-base sm:text-3xl md:text-4xl font-bold text-white/80 text-center whitespace-nowrap tracking-wider"
          >
            TECHNOLOGY &amp; OPERATIONS
          </motion.p>
        </div>
        </div>

      </motion.div>
    </div>
  );
}