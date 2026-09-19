"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      id="about" 
      className="scroll-mt-24"
    >
      <div className="bg-white/70 backdrop-blur-sm border border-slate-200/80 p-8 rounded-2xl shadow-sm space-y-3">
        <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
          <span className="w-2 h-6 bg-blue-600 rounded-full inline-block" />
          Tentang Saya
        </h2>
        <p className="text-slate-600 leading-relaxed text-sm md:text-base">
          Saya tertarik untuk mengembangkan karir di bidang teknologi informasi, dengan fokus pada pengembangan perangkat lunak, analisis data, atau manajemen sistem informasi. Berbekal latar belakang pendidikan Sarjana Sistem Informasi, saya terbiasa melakukan analisis kebutuhan sistem, pengelolaan basis data, serta analisis data untuk mendukung operasional dan pengambilan keputusan.
        </p>
      </div>
    </motion.section>
  );
}
