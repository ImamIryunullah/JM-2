import { motion } from "framer-motion";
import React from "react";

const GallerySection = () => {
  const images = [
    { src: "/galeri/5.webp", size: "col-span-2 row-span-2" },
    { src: "/galeri/1.jpg", size: "col-span-1 row-span-1" },
    { src: "/galeri/1.webp", size: "col-span-1 row-span-1" },
    { src: "/galeri/A.jpg", size: "col-span-1 row-span-2" },
    { src: "/galeri/B.jpg", size: "col-span-1 row-span-1" },
  ];

  return (
    <section className="min-h-screen w-full py-24 px-4 relative flex flex-col items-center">
      {/* Judul */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="text-center mb-16"
      >
        <span className="text-amber-400 text-xs tracking-[0.5em] uppercase block mb-2">
          Captured Moments
        </span>
        <h2 className="font-serif text-3xl md:text-5xl text-white italic drop-shadow-md">
          Galeri Bahagia
        </h2>
      </motion.div>

      {/* Grid Foto */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-5xl w-full auto-rows-[150px] md:auto-rows-[200px]">
        {images.map((img, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            className={`relative overflow-hidden rounded-xl border border-white/20 shadow-2xl ${img.size}`}
          >
            <img
              src={img.src}
              alt={`Gallery ${index}`}
              className="w-full h-full object-cover hover:scale-110 transition-transform duration-700 ease-in-out"
            />
            {/* Overlay tipis agar menyatu */}
            <div className="absolute inset-0 bg-black/10 hover:bg-transparent transition-colors duration-500" />
          </motion.div>
        ))}
      </div>

      {/* Teks Tambahan di bawah Galeri */}
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.7 }}
        className="mt-12 text-white font-serif italic text-lg text-center px-6"
      >
        "Setiap foto menceritakan sebuah cerita, dan ini adalah cerita kami."
      </motion.p>
    </section>
  );
};

export default GallerySection;
