import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Cover = ({ onOpen }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = () => {
    setIsOpen(true);

    if (onOpen) onOpen();
  };

  const weddingData = {
    couple: "Aris & Amira",
    date: "Sabtu, 17 Agustus 2026",
    bgImage:
      "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop",
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            initial={{ y: 0 }}
            exit={{
              y: "-100%",
              transition: { duration: 1.3, ease: [0.43, 0.13, 0.23, 0.96] },
            }}
            className="absolute inset-0 z-50 flex items-center justify-center"
          >
            <div
              className="absolute inset-0 bg-cover bg-center bg-no-repeat"
              style={{ backgroundImage: `url(${weddingData.bgImage})` }}
            >
              <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px]" />
              <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/80" />
            </div>

            <motion.div
              initial={{ height: 0 }}
              animate={{ height: "100%" }}
              transition={{ duration: 1.6 }}
              className="hidden md:block absolute left-12 lg:left-20 top-0 w-[1px] bg-gradient-to-b from-transparent via-amber-200/20 to-transparent"
            />
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: "100%" }}
              transition={{ duration: 1.6, delay: 0.2 }}
              className="hidden md:block absolute right-12 lg:right-20 top-0 w-[1px] bg-gradient-to-b from-transparent via-amber-200/20 to-transparent"
            />

            {/* Content Container */}
            <div className="relative z-10 text-center px-4 sm:px-8 w-full max-w-4xl">
              <motion.p
                initial={{ opacity: 0, letterSpacing: "0.2em" }}
                animate={{ opacity: 1, letterSpacing: "0.3em" }}
                transition={{ duration: 1.6 }}
                className="text-[10px] md:text-xs lg:text-sm uppercase mb-6 md:mb-10 text-amber-200/90 font-light"
              >
                The Wedding of
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 1.2 }}
                className="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-9xl text-amber-100 mb-6 italic leading-tight"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {weddingData.couple}
              </motion.h1>

              {/* Decorative Divider */}
              <motion.div
                initial={{ opacity: 0, scaleX: 0 }}
                animate={{ opacity: 1, scaleX: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="flex items-center justify-center gap-3 md:gap-4 mb-8"
              >
                <span className="w-8 sm:w-16 h-[1px] bg-amber-200/40" />
                <span className="w-1.5 h-1.5 rotate-45 border border-amber-200/60" />
                <span className="w-8 sm:w-16 h-[1px] bg-amber-200/40" />
              </motion.div>

              {/* Date */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2, duration: 0.8 }}
                className="text-amber-50/80 font-light text-sm sm:text-lg md:text-xl tracking-[0.2em] md:tracking-[0.4em] mb-10 md:mb-16"
              >
                {weddingData.date}
              </motion.p>

              {/* Button - Better Touch Target for Mobile */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleOpen}
                className="group relative px-8 py-3.5 md:px-12 md:py-4 overflow-hidden border border-amber-200/40 text-amber-100 bg-black/10 backdrop-blur-sm"
              >
                <span className="relative z-10 text-[10px] md:text-xs tracking-[0.3em] uppercase">
                  Buka Undangan
                </span>
                <span className="absolute inset-0 bg-amber-200/10 -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
              </motion.button>
            </div>

            {/* Corner Frames - Adjusted size for mobile */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
              className="absolute top-6 left-6 md:top-10 md:left-10 w-16 h-16 md:w-28 md:h-28 border-t border-l border-amber-200/20"
            />
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
              className="absolute bottom-6 right-6 md:bottom-10 md:right-10 w-16 h-16 md:w-28 md:h-28 border-b border-r border-amber-200/20"
            />
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              transition={{ delay: 2, duration: 1 }}
              className="absolute bottom-4 w-full text-center z-10"
            >
              <p className="text-[9px] md:text-[10px] tracking-[0.3em] text-amber-100/60 uppercase font-light">
                Digital Invitation by{" "}
                <span className="font-semibold text-amber-200/80 tracking-widest">
                  Jejak Momen
                </span>
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MAIN CONTENT */}
    </div>
  );
};

export default Cover;
