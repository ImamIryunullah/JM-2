import { motion } from "framer-motion";
import React from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1.2, ease: "easeOut" },
  },
};

const slideSoft = (direction = 1) => ({
  hidden: { opacity: 0, x: 60 * direction },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 1.3, ease: "easeOut" },
  },
});

const CoupleSection = () => {
  return (
    <section className="relative min-h-screen w-full flex items-center justify-center px-6 py-20 overflow-hidden">
      {/* Soft glow background */}
      <div className="absolute inset-0 " />

      <div className="relative z-10 w-full max-w-7xl">
        {/* Title */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <p className="uppercase tracking-[0.4em] text-amber-400/80 text-xs mb-4">
            The Bride & The Groom
          </p>
          <h2 className="font-serif text-4xl md:text-6xl text-white italic">
            Mempelai
          </h2>
          <div className="h-px w-24 bg-amber-400 mx-auto mt-8 opacity-70" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-20">
          {/* Groom */}
          <motion.div
            variants={slideSoft(-1)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80 mx-auto mb-10">
              <div className="absolute inset-0 rounded-full border border-amber-300/40 shadow-[0_0_40px_rgba(251,191,36,0.25)]" />
              <img
                src="/galeri/Pria.jpeg"
                alt="Mempelai Pria"
                className="relative z-10 w-full h-full object-cover rounded-full"
              />
            </div>

            <h3 className="font-serif text-4xl md:text-5xl text-amber-100 italic mb-4">
              Aris Pratama, S.T
            </h3>

            <p className="text-white/70 text-sm tracking-widest uppercase mb-2">
              Putra Pertama dari
            </p>
            <p className="text-white text-lg leading-relaxed">
              Bapak Bambang Wijaya <br />
              <span className="text-amber-400">&</span> Ibu Ratna Sari
            </p>
          </motion.div>

          {/* Separator */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="hidden md:flex items-center justify-center"
          >
            <span className="font-serif text-7xl text-amber-400/60 italic">
              &
            </span>
          </motion.div>

          {/* Bride */}
          <motion.div
            variants={slideSoft(1)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80 mx-auto mb-10">
              <div className="absolute inset-0 rounded-full border border-amber-300/40 shadow-[0_0_40px_rgba(251,191,36,0.25)]" />
              <img
                src="/galeri/Wanita.jpg"
                alt="Mempelai Wanita"
                className="relative z-10 w-full h-full object-cover rounded-full"
              />
            </div>

            <h3 className="font-serif text-4xl md:text-5xl text-amber-100 italic mb-4">
              Amira Putri, S.Ars
            </h3>

            <p className="text-white/70 text-sm tracking-widest uppercase mb-2">
              Putri Bungsu dari
            </p>
            <p className="text-white text-lg leading-relaxed">
              Bapak Ahmad Suherman <br />
              <span className="text-amber-400">&</span> Ibu Siti Aminah
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CoupleSection;
