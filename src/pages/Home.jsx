import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaPlay, FaPause, FaMusic } from "react-icons/fa";

import Cover from "./InvitationContent/Cover";
import QuoteSection from "./InvitationContent/Quote";
import CoupleSection from "./InvitationContent/Couple";
import EventSection from "./InvitationContent/Event";
import GallerySection from "./InvitationContent/Galeri";
import StorySection from "./InvitationContent/Story";
import RSVPSection from "./InvitationContent/RSVP";
import GiftSection from "./InvitationContent/WeddingGift";
import ClosingSection from "./InvitationContent/Closing";

const Home = () => {
  const [opened, setOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const audioRef = useRef(null);

  // ▶️ Play music ketika cover dibuka
  useEffect(() => {
    if (opened && audioRef.current) {
      audioRef.current.volume = 0.6;
      audioRef.current.play().catch(() => {});
      setIsPlaying(true);
    }
  }, [opened]);

  const toggleMusic = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <main className="relative min-h-screen w-full overflow-hidden">
      {/* COVER */}
      <Cover onOpen={() => setOpened(true)} />

      {/* AUDIO */}
      <audio ref={audioRef} loop>
        <source src="/sounds/Westlife.mp3" type="audio/mpeg" />
      </audio>

      {/* BACKGROUND VIDEO */}
      {opened && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2 }}
          className="fixed inset-0 z-0"
        >
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          >
            <source
              src="https://res.cloudinary.com/dmsglhz97/video/upload/v1770649558/Prewedding_gzilov.mp4"
              type="video/mp4"
            />
          </video>
          <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px]" />
        </motion.div>
      )}

      {/* CONTENT */}
      {opened && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="relative z-10"
        >
          <QuoteSection />
          <CoupleSection />
          <EventSection />
          <StorySection />
          <GallerySection />
          <RSVPSection />
          <GiftSection />
          <ClosingSection />
        </motion.div>
      )}

      {/* 🎵 MUSIC CONTROL */}
      <AnimatePresence>
        {opened && (
          <motion.button
            onClick={toggleMusic}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full
            bg-black/40 backdrop-blur-md border border-white/20 shadow-lg text-white"
          >
            <motion.div
              animate={{
                rotate: isPlaying ? 360 : 0,
              }}
              transition={{
                repeat: isPlaying ? Infinity : 0,
                duration: 4,
                ease: "linear",
              }}
              className="absolute opacity-20"
            >
              <FaMusic size={26} />
            </motion.div>

            {isPlaying ? <FaPause /> : <FaPlay />}
          </motion.button>
        )}
      </AnimatePresence>
    </main>
  );
};

export default Home;
