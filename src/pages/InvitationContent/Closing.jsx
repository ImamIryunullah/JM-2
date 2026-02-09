import { motion } from "framer-motion";
import React from "react";

const ClosingSection = () => {
  return (
    <section className="min-h-screen w-full flex flex-col items-center justify-center py-24 px-6 relative overflow-hidden">
      {/* Background Ornamen - Pendaran Cahaya */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-amber-400/10 rounded-full blur-[120px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5 }}
        className="text-center z-10 max-w-3xl"
      >
        {/* Foto Penutup / Outro */}
        <div className="w-40 h-40 md:w-56 md:h-56 mx-auto mb-12 rounded-full border-2 border-amber-200/30 p-2 overflow-hidden shadow-2xl">
          <img
            src="/galeri/4.jpg" // Ganti dengan foto prewedding favorit
            alt="Closing"
            className="w-full h-full object-cover rounded-full grayscale hover:grayscale-0 transition-all duration-1000"
          />
        </div>

        <h2 className="font-serif text-3xl md:text-5xl text-white italic mb-8 drop-shadow-lg">
          Terima Kasih
        </h2>

        <p className="text-white/80 text-sm md:text-lg leading-relaxed font-light mb-12 px-4 italic">
          "Merupakan suatu kehormatan dan kebahagiaan bagi kami{" "}
          <br className="hidden md:block" />
          apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan{" "}
          <br className="hidden md:block" />
          doa restu bagi perjalanan baru kami."
        </p>

        <div className="space-y-4">
          <p className="text-amber-200 text-xs tracking-[0.5em] uppercase">
            Kami yang berbahagia,
          </p>
          <h3 className="font-serif text-4xl md:text-6xl text-white italic drop-shadow-2xl">
            Aris <span className="text-amber-400">&</span> Amira
          </h3>
        </div>

        {/* Footer Credit */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.5 }}
          transition={{ delay: 1 }}
          className="mt-32"
        >
          <div className="flex flex-col items-center gap-2">
            <p className="text-[10px] tracking-[0.4em] text-white uppercase font-light">
              Digital Invitation by
            </p>
            <p className="text-amber-200 font-bold tracking-[0.2em] text-xs">
              JEJAK MOMEN
            </p>
          </div>
        </motion.div>
      </motion.div>

      {/* Ornamen Garis Akhir */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-amber-400/50 to-transparent" />
    </section>
  );
};

export default ClosingSection;
