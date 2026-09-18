"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award, BookOpen } from "lucide-react";

export default function Education() {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      id="education" 
      className="scroll-mt-24 space-y-6"
    >
      <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
        <span className="w-2 h-6 bg-blue-600 rounded-full inline-block" />
        Jenjang Pendidikan
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Perguruan Tinggi */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition flex flex-col justify-between">
          <div className="space-y-3">
            <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center font-bold">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">Universitas Putra Indonesia YPTK Padang</h3>
              <p className="text-blue-600 font-semibold text-sm">Sarjana Sistem Informasi</p>
              <p className="text-xs text-slate-400 mt-0.5">Padang, Sumatera Barat (Okt 2020 - Mei 2025)</p>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-700 rounded-lg text-xs font-semibold">
              <Award className="w-3.5 h-3.5" />
              <span>IPK: 3.51 / 4.00</span>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-slate-100 text-xs text-slate-600 space-y-1">
            <span className="font-semibold text-slate-800 flex items-center gap-1">
              <BookOpen className="w-3.5 h-3.5 text-blue-600" /> Skripsi:
            </span>
            <p className="italic text-slate-500">
              "Perancangan Sistem Informasi Laboratorium di RSUD Dr. Achmad Mochtar Bukittinggi Berbasis Web dengan Menggunakan Bahasa Pemrograman PHP dan Database MySQL."
            </p>
          </div>
        </div>

        {/* SMA */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition flex flex-col justify-between">
          <div className="space-y-3">
            <div className="w-10 h-10 bg-slate-100 text-slate-600 rounded-xl flex items-center justify-center font-bold">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">SMA Negeri 5 Bukittinggi</h3>
              <p className="text-slate-600 font-medium text-sm">Jurusan IPA / Umum</p>
              <p className="text-xs text-slate-400 mt-0.5">Bukittinggi, Sumatera Barat (Jul 2017 - Mei 2020)</p>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}