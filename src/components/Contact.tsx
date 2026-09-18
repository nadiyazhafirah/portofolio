"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <motion.section 
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      id="contact" 
      className="scroll-mt-24 relative overflow-hidden bg-gradient-to-br from-blue-600 to-indigo-700 text-white p-8 md:p-12 rounded-3xl shadow-xl text-center space-y-6"
    >
      <div className="max-w-xl mx-auto space-y-3 relative z-10">
        <h2 className="text-3xl font-extrabold tracking-tight">Mari Bekerja Sama!</h2>
        <p className="text-blue-100 text-sm leading-relaxed">
          Saya terbuka untuk posisi full-time, proyek lepas, atau kolaborasi di bidang IT Support, Data Analytics, dan Sistem Informasi.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row justify-center items-center gap-4 relative z-10 pt-2">
        <motion.a
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          href="mailto:nadiyazhafirah02@gmail.com"
          className="w-full sm:w-auto px-6 py-3.5 bg-white text-blue-700 font-bold rounded-xl text-sm shadow-md flex items-center justify-center gap-2 hover:bg-blue-50 transition"
        >
          <Mail className="w-4 h-4" /> nadiyazhafirah02@gmail.com
        </motion.a>

        <motion.a
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          href="https://www.linkedin.com/in/nadiya-zhafirah-737283227/"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full sm:w-auto px-6 py-3.5 bg-blue-800/80 text-white font-semibold rounded-xl text-sm border border-blue-400/30 flex items-center justify-center gap-2 hover:bg-blue-800 transition"
        >
        </motion.a>
      </div>

      <div className="pt-4 flex justify-center items-center gap-6 text-xs text-blue-200 relative z-10">
        <span className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5" /> 083185503914</span>
        <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" /> Bukittinggi, Sumatera Barat</span>
      </div>
    </motion.section>
  );
}