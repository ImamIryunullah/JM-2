import React, { useState } from "react";
import { motion } from "framer-motion";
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

  return (
    <main className="relative min-h-screen w-full">
      <Cover onOpen={() => setOpened(true)} />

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
            <source src="/prewedding.mp4" type="video/mp4" />
          </video>

          {/* UBAH BAGIAN INI: Gunakan bg-black/40 agar teks putih lebih "pop" */}
          <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px]" />
        </motion.div>
      )}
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
    </main>
  );
};

export default Home;
