import { motion } from "framer-motion";
import React from "react";

const EventSection = () => {
  const events = [
    {
      title: "Akad Nikah",
      date: "Sabtu, 17 Agustus 2026",
      time: "08.00 - 10.00 WIB",
      location: "Masjid Agung Al-Barkah",
      address: "Jl. Veteran No.1, margajaya, Bekasi Selatan",
      link: "https://maps.google.com",
    },
    {
      title: "Resepsi",
      date: "Sabtu, 17 Agustus 2026",
      time: "11.00 - 13.00 WIB",
      location: "Grand Ballroom Hotel",
      address: "Jl. Jendral Sudirman Kav. 10-12, Jakarta Pusat",
      link: "https://maps.google.com",
    },
  ];

  return (
    <section className="min-h-screen w-full py-24 px-6 relative overflow-hidden flex flex-col items-center justify-center">
      {/* Ornamen Garis Dekoratif (Background) agar tidak kosong */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-full bg-gradient-to-b from-transparent via-amber-400 to-transparent" />
        <div className="absolute top-1/4 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
      </div>

      {/* Judul Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-center mb-16 relative z-10"
      >
        <h2 className="font-serif text-3xl md:text-5xl text-white italic drop-shadow-md">
          Waktu & Tempat
        </h2>
        <div className="flex items-center justify-center gap-4 mt-4">
          <div className="h-[1px] w-12 bg-amber-400" />
          <div className="w-2 h-2 rotate-45 border border-amber-400" />
          <div className="h-[1px] w-12 bg-amber-400" />
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-5xl relative z-10">
        {events.map((event, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            className="group relative bg-white/10 backdrop-blur-md border border-white/20 p-8 md:p-12 rounded-2xl text-center hover:bg-white/15 transition-all duration-500 shadow-2xl"
          >
            {/* Ikon Dekoratif Atas */}
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-amber-100 text-stone-900 px-4 py-1 rounded-full text-[10px] tracking-[0.3em] uppercase font-bold">
              {event.title}
            </div>

            <h3 className="font-serif text-3xl text-amber-100 mb-6 italic">
              {event.date}
            </h3>

            <div className="space-y-4 text-white">
              <div className="flex flex-col items-center">
                <span className="text-amber-400 text-xs tracking-[0.2em] uppercase mb-1">
                  Pukul
                </span>
                <p className="text-lg font-light tracking-widest">
                  {event.time}
                </p>
              </div>

              <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent my-6" />

              <div className="flex flex-col items-center">
                <span className="text-amber-400 text-xs tracking-[0.2em] uppercase mb-1">
                  Lokasi
                </span>
                <p className="text-xl font-serif mb-2 italic tracking-wide">
                  {event.location}
                </p>
                <p className="text-sm text-white/70 leading-relaxed max-w-[250px]">
                  {event.address}
                </p>
              </div>

              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href={event.link}
                target="_blank"
                rel="noreferrer"
                className="inline-block mt-8 px-8 py-3 bg-amber-100/10 border border-amber-100/50 text-amber-100 rounded-full text-xs tracking-[0.2em] uppercase hover:bg-amber-100 hover:text-stone-900 transition-all duration-300"
              >
                Lihat Lokasi
              </motion.a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default EventSection;
