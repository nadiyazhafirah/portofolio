"use client";

import { motion } from "framer-motion";
import { Building2, Calendar, MapPin, CheckCircle2 } from "lucide-react";

export default function Experience() {
  const points = [
    "Menyediakan suatu sistem informasi yang dibutuhkan oleh pihak Laboratorium.",
    "Menginput dan melakukan validasi data pasien yang masuk dari dokter atau bangsal ke dalam sistem.",
    "Mencocokkan data pemeriksaan fisik dengan data di komputer untuk memastikan tidak ada kesalahan input (human error).",
    "Membuat laporan data pemeriksaan pasien.",
    "Membantu staff lab jika terjadi kendala teknis pada sistem, seperti gagal cetak hasil dan sistem freeze atau error."
  ];

  return (
    <section id="experience" className="scroll-mt-24 space-y-6">
      <motion.h2 
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="text-2xl font-bold text-slate-900 flex items-center gap-2"
      >
        <span className="w-2 h-6 bg-blue-600 rounded-full inline-block" />
        Pengalaman Kerja / Magang
      </motion.h2>

      <div className="relative border-l-2 border-blue-200 ml-4 md:ml-6 space-y-8 pl-6">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative group"
        >
          {/* Timeline Dot Animasi */}
          <motion.span 
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 300, delay: 0.2 }}
            className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-blue-600 border-4 border-white shadow-md group-hover:scale-125 transition" 
          />
          
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition">
            <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2 mb-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-blue-600" />
                  (Laboratorium) RSUD DR. ACHMAD MOCHTAR BUKITTINGGI
                </h3>
                <p className="text-blue-600 font-medium text-sm flex items-center gap-1.5 mt-1">
                  <span>Penelitian / Praktek Kerja Lapangan</span>
                  <span>•</span>
                  <span className="text-slate-500 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" /> Kota Bukittinggi
                  </span>
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-semibold bg-slate-100 text-slate-600 px-3 py-1 rounded-full w-fit">
                <Calendar className="w-3 h-3" /> Des 2023 - Jan 2024
              </span>
            </div>

            <ul className="space-y-2 text-slate-600 text-sm">
              {points.map((point, idx) => (
                <motion.li 
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * idx }}
                  className="flex items-start gap-2.5"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{point}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}