"use client";

import { motion } from "framer-motion";
import { Cpu, HeartHandshake, ShieldCheck } from "lucide-react";

export default function Skills() {
  const hardSkills = [
    "Microsoft Word", "Microsoft Excel (VLOOKUP, Pivot)", "Microsoft PowerPoint",
    "Database MySQL", "Basic PHP", "Basic Python", "Network Admin & Support"
  ];

  const softSkills = [
    "Komunikatif", "Jujur & Bertanggung Jawab", "Teliti & Cekatan",
    "Kerja Sama Tim", "Adaptif", "Kerja di Bawah Tekanan"
  ];

  const certifications = [
    { year: "2024", name: "AI Basics: Overview of AI" },
    { year: "2025", name: "Algorithm & Program Design" },
    { year: "2025", name: "Computer Network" },
    { year: "2025", name: "Data Communication & Network" },
    { year: "2025", name: "HCIP-Datacom Core Technology V1.0" },
    { year: "2025", name: "Python Programming Basics" }
  ];

  return (
    <section id="skills" className="scroll-mt-24 space-y-8">
      <motion.h2 
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="text-2xl font-bold text-slate-900 flex items-center gap-2"
      >
        <span className="w-2 h-6 bg-blue-600 rounded-full inline-block" />
        Keterampilan & Sertifikasi
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Hard Skills */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-4"
        >
          <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2 uppercase tracking-wider">
            <Cpu className="w-4 h-4 text-blue-600" /> Hard Skills
          </h3>
          <div className="flex flex-wrap gap-2">
            {hardSkills.map((skill, idx) => (
              <motion.span 
                key={idx}
                whileHover={{ scale: 1.08, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="bg-blue-50/80 text-blue-700 border border-blue-100 text-xs font-semibold px-3 py-1.5 rounded-xl cursor-default transition-colors hover:bg-blue-100"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* Soft Skills */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-4"
        >
          <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2 uppercase tracking-wider">
            <HeartHandshake className="w-4 h-4 text-emerald-600" /> Soft Skills
          </h3>
          <div className="flex flex-wrap gap-2">
            {softSkills.map((skill, idx) => (
              <motion.span 
                key={idx}
                whileHover={{ scale: 1.08, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="bg-emerald-50/80 text-emerald-700 border border-emerald-100 text-xs font-semibold px-3 py-1.5 rounded-xl cursor-default transition-colors hover:bg-emerald-100"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Sertifikasi */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-4"
      >
        <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2 uppercase tracking-wider">
          <ShieldCheck className="w-4 h-4 text-indigo-600" /> Sertifikasi Profesional
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {certifications.map((cert, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -4, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.05)" }}
              className="flex items-center gap-3 bg-slate-50/80 p-3 rounded-xl border border-slate-100 transition-all"
            >
              <span className="bg-blue-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-md shrink-0">
                {cert.year}
              </span>
              <span className="text-xs font-medium text-slate-700 leading-snug">{cert.name}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}