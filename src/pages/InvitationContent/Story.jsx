import { motion } from "framer-motion";
import React from "react";

const StorySection = () => {
  const stories = [
    {
      year: "2020",
      title: "Pertama Bertemu",
      desc: "Takdir mempertemukan kami di sebuah perpustakaan kota. Percakapan singkat tentang buku favorit menjadi awal dari segalanya.",
    },
    {
      year: "2022",
      title: "Mulai Menjalin Kasih",
      desc: "Setelah dua tahun berteman baik, kami memutuskan untuk melangkah lebih jauh dan berkomitmen untuk saling mendukung satu sama lain.",
    },
    {
      year: "2025",
      title: "Lamaran",
      desc: "Di bawah cahaya senja, janji suci diucapkan. Sebuah cincin menjadi simbol bahwa kami siap mengarungi hidup bersama selamanya.",
    },
  ];

  return (
    <section className="min-h-screen w-full py-24 px-6 relative flex flex-col items-center overflow-hidden">
      {/* Judul Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="text-center mb-20 relative z-10"
      >
        <span className="text-amber-400 text-[10px] tracking-[0.5em] uppercase block mb-2">
          Our Journey
        </span>
        <h2 className="font-serif text-3xl md:text-5xl text-white italic drop-shadow-md">
          Cerita Kita
        </h2>
        <div className="h-[1px] w-16 bg-amber-400 mx-auto mt-4" />
      </motion.div>

      {/* Timeline Container */}
      <div className="relative max-w-4xl w-full">
        {/* Garis Tengah Timeline */}
        <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-amber-400/50 to-transparent" />

        <div className="space-y-24">
          {stories.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className={`flex flex-col items-center ${
                index % 2 === 0 ? "md:flex-row-reverse" : "md:flex-row"
              } relative`}
            >
              {/* Dot Tengah */}
              <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 bg-amber-400 rounded-full border-4 border-stone-900 z-10 shadow-[0_0_10px_rgba(251,191,36,0.8)]" />

              {/* Box Cerita */}
              <div className="w-full md:w-1/2 px-4 md:px-12 text-center md:text-left">
                <div
                  className={`bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/10 shadow-xl ${
                    index % 2 === 0 ? "md:text-left" : "md:text-right"
                  }`}
                >
                  <span className="text-amber-300 font-serif text-2xl italic mb-2 block">
                    {item.year}
                  </span>
                  <h3 className="text-white font-bold text-lg mb-3 tracking-widest uppercase">
                    {item.title}
                  </h3>
                  <p className="text-white/70 text-sm leading-relaxed font-light italic">
                    "{item.desc}"
                  </p>
                </div>
              </div>

              {/* Spacer untuk sisi seberang */}
              <div className="hidden md:block w-1/2" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Ornamen Akhir Cerita */}
      <motion.div
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        className="mt-20 relative"
      >
        <div className="text-amber-400 text-3xl">❤</div>
      </motion.div>
    </section>
  );
};

export default StorySection;
