"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Download, Send, Sparkles, CheckCircle, GraduationCap, MapPin } from "lucide-react";

export default function Hero() {
  return (
    <section id="about" className="pt-4">
      <div className="bg-white/80 backdrop-blur-xl border border-slate-200/80 rounded-3xl p-8 md:p-12 shadow-xl shadow-slate-200/50 relative overflow-hidden">
        {/* Accent Glow di dalam Card */}
        <div className="absolute -right-16 -top-16 w-64 h-64 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />

        <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-10 relative z-10">
          
          {/* Teks Informasi */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6 max-w-xl md:w-3/5 text-center md:text-left"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-semibold shadow-sm">
              <Sparkles className="w-3.5 h-3.5 animate-pulse text-blue-600" />
              <span>Open for Job Opportunities</span>
            </div>

            <div className="space-y-2">
              <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Halo, Saya <br />
                <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-sky-500 bg-clip-text text-transparent">
                  Nadiya Zhafirah
                </span>
              </h1>
              <p className="text-base md:text-lg text-blue-600 font-semibold flex items-center justify-center md:justify-start gap-2">
                <GraduationCap className="w-5 h-5" />
                Lulusan Sarjana Sistem Informasi
              </p>
            </div>
            
            <p className="text-slate-600 leading-relaxed text-sm md:text-base">
              Memiliki kemampuan analisis kebutuhan sistem, pengelolaan basis data, serta pemahaman jaringan dan teknologi informasi yang kuat untuk mendukung operasional bisnis modern.
            </p>

            {/* Quick Badges */}
            <div className="flex flex-wrap justify-center md:justify-start gap-3 text-xs text-slate-500 pt-1">
              <span className="flex items-center gap-1 bg-slate-100 px-3 py-1 rounded-md font-medium">
                <MapPin className="w-3.5 h-3.5 text-blue-600" /> Bukittinggi / Padang
              </span>
              <span className="flex items-center gap-1 bg-slate-100 px-3 py-1 rounded-md font-medium">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-600" /> IT Support & Data
              </span>
            </div>
            
            {/* Action Buttons */}
            <div className="pt-3 flex flex-wrap gap-4 justify-center md:justify-start">
              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                href="#contact"
                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl font-semibold shadow-lg shadow-blue-500/25 transition flex items-center gap-2 text-sm"
              >
                <Send className="w-4 h-4" />
                Hubungi Saya
              </motion.a>
              
              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                href="/resume.pdf"
                target="_blank"
                className="px-6 py-3 bg-slate-50 border border-slate-200 text-slate-700 rounded-xl font-semibold hover:bg-slate-100 transition shadow-sm flex items-center gap-2 text-sm"
              >
                <Download className="w-4 h-4 text-slate-500" />
                Unduh CV
              </motion.a>
            </div>
          </motion.div>

          {/* Foto Profil Modern */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="md:w-2/5 flex justify-center"
          >
            <div className="relative group">
              {/* Outer Decorative Glow */}
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl blur-md opacity-25 group-hover:opacity-40 transition duration-500" />
              
              {/* Image Frame Card */}
              <div className="relative p-2 bg-white rounded-3xl border border-slate-200/80 shadow-2xl">
                <div className="relative w-52 h-64 md:w-60 md:h-72 rounded-2xl overflow-hidden">
                  <Image
                    src="/images/foto.jpeg"
                    alt="Foto Nadiya Zhafirah"
                    fill
                    priority
                    className="object-cover object-top hover:scale-105 transition duration-500"
                    sizes="(max-width: 768px) 208px, 240px"
                  />
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}