import { motion } from "framer-motion";
import React, { useState } from "react";

const RSVPSection = () => {
  const [formData, setFormData] = useState({
    nama: "",
    hadir: "Hadir",
    pesan: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Logika kirim pesan (bisa ke WhatsApp atau Database)
    const pesanWA = `Halo, saya ${formData.nama}. Saya menyatakan ${formData.hadir} di acara pernikahan Aris & Amira. Pesan: ${formData.pesan}`;
    window.open(
      `https://wa.me/628123456789?text=${encodeURIComponent(pesanWA)}`,
      "_blank"
    );
  };

  return (
    <section className="min-h-screen w-full py-24 px-6 relative flex flex-col items-center justify-center overflow-hidden">
      {/* Background Decor - Garis Silang Halus */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[1px] h-full bg-amber-400 rotate-12" />
        <div className="absolute top-0 right-1/4 w-[1px] h-full bg-amber-400 -rotate-12" />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="w-full max-w-xl z-10"
      >
        {/* Card Container */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-8 md:p-12 rounded-[2rem] shadow-2xl relative">
          {/* Header */}
          <div className="text-center mb-10">
            <h2 className="font-serif text-3xl md:text-4xl text-amber-100 italic mb-2">
              Konfirmasi Kehadiran
            </h2>
            <p className="text-white/60 text-xs tracking-[0.3em] uppercase">
              RSVP Online
            </p>
            <div className="h-[1px] w-12 bg-amber-400/50 mx-auto mt-6" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Input Nama */}
            <div>
              <label className="text-amber-100/80 text-[10px] uppercase tracking-widest ml-1 mb-2 block">
                Nama Lengkap
              </label>
              <input
                type="text"
                required
                className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-400 transition-colors placeholder:text-white/20"
                placeholder="Masukkan nama Anda..."
                onChange={(e) =>
                  setFormData({ ...formData, nama: e.target.value })
                }
              />
            </div>

            {/* Select Kehadiran */}
            <div>
              <label className="text-amber-100/80 text-[10px] uppercase tracking-widest ml-1 mb-2 block">
                Konfirmasi Kehadiran
              </label>
              <select
                className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-400 transition-colors appearance-none"
                onChange={(e) =>
                  setFormData({ ...formData, hadir: e.target.value })
                }
              >
                <option className="bg-stone-900" value="Hadir">
                  Sangat Senang, Saya Akan Hadir
                </option>
                <option className="bg-stone-900" value="Tidak Hadir">
                  Mohon Maaf, Saya Berhalangan Hadir
                </option>
              </select>
            </div>

            {/* Textarea Pesan */}
            <div>
              <label className="text-amber-100/80 text-[10px] uppercase tracking-widest ml-1 mb-2 block">
                Ucapan & Doa
              </label>
              <textarea
                rows="4"
                className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-400 transition-colors placeholder:text-white/20 resize-none"
                placeholder="Tulis ucapan selamat..."
                onChange={(e) =>
                  setFormData({ ...formData, pesan: e.target.value })
                }
              ></textarea>
            </div>

            {/* Submit Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full bg-amber-200 text-stone-900 font-bold py-4 rounded-xl tracking-[0.2em] uppercase text-xs shadow-[0_0_20px_rgba(251,191,36,0.3)] hover:bg-white transition-all duration-500 mt-4"
            >
              Kirim Konfirmasi
            </motion.button>
          </form>
        </div>

        {/* Branding Kecil */}
        <p className="mt-12 text-center text-white/30 text-[10px] tracking-[0.5em] uppercase">
          Digital Invitation by Jejak Momen
        </p>
      </motion.div>
    </section>
  );
};

export default RSVPSection;
