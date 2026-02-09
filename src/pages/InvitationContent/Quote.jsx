import React from "react";
import { motion } from "framer-motion";

const QuoteSection = () => {
  return (
    <section className="relative min-h-screen w-full flex items-center justify-center px-6 py-32 overflow-hidden">
      {/* Soft background light */}
      <div className="absolute inset-0 " />

      {/* Decorative floating lines */}
      <motion.div
        initial={{ height: 0, opacity: 0 }}
        whileInView={{ height: "100%", opacity: 1 }}
        transition={{ duration: 2 }}
        className="absolute left-16 top-0 w-[1px] bg-gradient-to-b from-transparent via-amber-300/30 to-transparent"
      />
      <motion.div
        initial={{ height: 0, opacity: 0 }}
        whileInView={{ height: "100%", opacity: 1 }}
        transition={{ duration: 2, delay: 0.3 }}
        className="absolute right-16 top-0 w-[1px] bg-gradient-to-b from-transparent via-amber-300/30 to-transparent"
      />

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.6, ease: "easeOut" }}
        className="relative z-10 max-w-3xl text-center"
      >
        {/* Opening mark */}
        <motion.span
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 0.15, scale: 1 }}
          transition={{ duration: 1.5 }}
          className="block text-amber-200 text-7xl md:text-8xl font-serif mb-6"
        >
          “
        </motion.span>

        {/* Main quote */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 1.8 }}
          className="text-white text-xl md:text-2xl lg:text-3xl font-serif italic leading-relaxed tracking-wide mb-10"
        >
          Dan di antara tanda-tanda kebesaran-Nya ialah Dia menciptakan
          pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung
          dan merasa tenteram kepadanya, serta Dia menjadikan di antaramu rasa
          kasih dan sayang.
        </motion.p>

        {/* Elegant divider */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="flex items-center justify-center gap-4 mb-8"
        >
          <span className="h-[1px] w-20 bg-amber-300/70" />
          <span className="w-2 h-2 rotate-45 border border-amber-300/70" />
          <span className="h-[1px] w-20 bg-amber-300/70" />
        </motion.div>

        {/* Reference */}
        <motion.p
          initial={{ opacity: 0, letterSpacing: "0.2em" }}
          whileInView={{ opacity: 1, letterSpacing: "0.45em" }}
          transition={{ delay: 1, duration: 1.2 }}
          className="text-amber-200 uppercase text-xs tracking-[0.4em]"
        >
          Surah Ar-Rum · Ayat 21
        </motion.p>
      </motion.div>

      {/* Bottom ornament */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 0.4, y: 0 }}
        transition={{ delay: 1.2, duration: 1.5 }}
        className="absolute bottom-16 flex flex-col items-center gap-4"
      >
        <span className="w-[1px] h-16 bg-gradient-to-b from-transparent via-amber-300 to-transparent" />
        <span className="text-amber-200/60 text-[10px] tracking-[0.5em] uppercase">
          Sacred Union
        </span>
      </motion.div>
    </section>
  );
};

export default QuoteSection;
