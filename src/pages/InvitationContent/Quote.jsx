import React from "react";
import { motion } from "framer-motion";

const QuoteSection = () => {
  return (
    <section className="min-h-screen w-full flex flex-col items-center justify-center p-8 text-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5 }}
        className="max-w-2xl bg-white/5 p-10 rounded-2xl backdrop-blur-sm shadow-xl border border-white/20"
      >
        <span className="text-amber-700 text-5xl font-serif">“</span>
        <p className="text-white text-xl md:text-2xl font-serif italic leading-relaxed mb-6">
          "Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan
          pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung
          dan merasa tenteram kepadanya."
        </p>
        <div className="h-[1px] w-20 bg-amber-400 mx-auto mb-4" />
        <p className="text-white uppercase tracking-[0.3em] text-sm font-medium">
          — Ar-Rum: 21
        </p>
      </motion.div>
    </section>
  );
};

export default QuoteSection;
