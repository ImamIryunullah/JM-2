import { motion, AnimatePresence } from "framer-motion";
import React, { useState } from "react";

const GiftSection = () => {
  const [copied, setCopied] = useState(false);

  const bankData = [
    {
      bank: "BANK BCA",
      number: "1234567890",
      owner: "Aris Pratama",
      logo: "/galeri/BCA.svg", // Ganti jika ada logo lokal
    },
    {
      bank: "BANK MANDIRI",
      number: "0987654321",
      owner: "Amira Putri",
      logo: "https://upload.wikimedia.org/wikipedia/commons/a/ad/Bank_Mandiri_logo_2016.svg",
    },
  ];

  const copyToClipboard = (num) => {
    navigator.clipboard.writeText(num);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="min-h-screen w-full py-24 px-6 relative flex flex-col items-center justify-center overflow-hidden">
      {/* Judul Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="text-center mb-16 relative z-10"
      >
        <span className="text-amber-400 text-[10px] tracking-[0.5em] uppercase block mb-2">
          Love Gift
        </span>
        <h2 className="font-serif text-3xl md:text-5xl text-white italic drop-shadow-md">
          Kado Digital
        </h2>
        <p className="text-white/60 text-sm mt-4 max-w-md mx-auto leading-relaxed">
          Doa restu Anda merupakan karunia yang sangat berarti bagi kami. Namun
          jika memberi adalah ungkapan kasih, kami menyediakan sarana kado
          digital.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl relative z-10">
        {bankData.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-3xl text-center flex flex-col items-center shadow-xl group"
          >
            {/* Logo Bank (Opsional) */}
            <div className="h-10 mb-6 flex items-center justify-center grayscale invert brightness-200">
              <h4 className="text-amber-200 font-bold tracking-widest text-xl">
                {item.bank}
              </h4>
            </div>

            <p className="text-white/70 text-xs tracking-widest uppercase mb-2">
              Nomor Rekening
            </p>
            <h3 className="text-white text-2xl font-mono tracking-wider mb-2">
              {item.number}
            </h3>
            <p className="text-amber-100 font-serif italic mb-8">
              a.n {item.owner}
            </p>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => copyToClipboard(item.number)}
              className="flex items-center gap-2 px-6 py-2 bg-amber-100/10 border border-amber-200/50 text-amber-100 rounded-full text-[10px] tracking-[0.2em] uppercase hover:bg-amber-100 hover:text-stone-900 transition-all duration-300"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2"
                />
              </svg>
              Salin Nomor
            </motion.button>
          </motion.div>
        ))}
      </div>

      {/* Notifikasi Berhasil Salin */}
      <AnimatePresence>
        {copied && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-10 z-50 bg-amber-200 text-stone-900 px-6 py-3 rounded-full shadow-2xl font-bold text-xs tracking-widest uppercase"
          >
            Nomor Rekening Berhasil Disalin!
          </motion.div>
        )}
      </AnimatePresence>

      {/* Ornamen Garis Halus */}
      <div className="mt-20 opacity-30">
        <div className="h-[1px] w-32 bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
      </div>
    </section>
  );
};

export default GiftSection;
