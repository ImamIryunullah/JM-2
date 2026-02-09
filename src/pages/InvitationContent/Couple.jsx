import { motion } from "framer-motion";
import React from "react";

const CoupleSection = () => {
  return (
    <section className="min-h-screen w-full flex flex-col items-center justify-center py-12 px-6 relative overflow-hidden">
      {/* Judul Section - Putih Bersih dengan Shadow */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-center mb-16"
      >
        <h2 className="font-serif text-3xl md:text-5xl text-white italic drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
          Mempelai
        </h2>
        <div className="h-[1px] w-20 bg-amber-400 mx-auto mt-4 shadow-lg" />
      </motion.div>

      <div className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-24 w-full max-w-6xl">
        {/* Mempelai Pria */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2 }}
          className="text-center"
        >
          {/* Frame Foto dengan Ring Emas Menyala */}
          <div className="w-52 h-52 md:w-72 md:h-72 rounded-full border-[3px] border-amber-100 p-2 mb-8 mx-auto shadow-[0_0_20px_rgba(251,191,36,0.4)]">
            <img
              src="/galeri/Pria.jpeg"
              className="w-full h-full object-cover rounded-full shadow-md"
              alt="Mempelai Pria"
            />
          </div>

          {/* Nama Mempelai - Warna Emas Khusus */}
          <h3 className="font-serif text-4xl md:text-5xl text-amber-100 mb-3 italic drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
            Aris Pratama, S.T
          </h3>

          <div className="space-y-1">
            <p className="text-white/80 text-xs md:text-sm tracking-[0.3em] uppercase font-light drop-shadow-md">
              Putra pertama dari
            </p>
            <p className="text-white text-lg md:text-xl font-medium drop-shadow-md">
              Bpk. Bambang Wijaya <span className="text-amber-400">&</span> Ibu
              Ratna Sari
            </p>
          </div>
        </motion.div>

        {/* Simbol Dan (&) */}
        <div className="font-serif text-6xl text-amber-400/60 italic md:block hidden animate-pulse">
          &
        </div>

        {/* Mempelai Wanita */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2 }}
          className="text-center"
        >
          {/* Frame Foto dengan Ring Emas Menyala */}
          <div className="w-52 h-52 md:w-72 md:h-72 rounded-full border-[3px] border-amber-100 p-2 mb-8 mx-auto shadow-[0_0_20px_rgba(251,191,36,0.4)]">
            <img
              src="/galeri/Wanita.jpg"
              className="w-full h-full object-cover rounded-full shadow-md"
              alt="Mempelai Wanita"
            />
          </div>

          {/* Nama Mempelai - Warna Emas Khusus */}
          <h3 className="font-serif text-4xl md:text-5xl text-amber-100 mb-3 italic drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
            Amira Putri, S.Ars
          </h3>

          <div className="space-y-1">
            <p className="text-white/80 text-xs md:text-sm tracking-[0.3em] uppercase font-light drop-shadow-md">
              Putri bungsu dari
            </p>
            <p className="text-white text-lg md:text-xl font-medium drop-shadow-md">
              Bpk. Ahmad Suherman <span className="text-amber-400">&</span> Ibu
              Siti Aminah
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CoupleSection;
