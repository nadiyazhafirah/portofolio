"use client";

import { motion } from "framer-motion";
import { Users } from "lucide-react";

export default function Organization() {
  const orgs = [
    {
      title: "English Club",
      role: "Sekretaris Umum",
      period: "Jan 2018 - Jan 2020",
      tasks: [
        "Mencatat poin-poin penting, keputusan, dan rencana aksi (action plans) dalam rapat.",
        "Membagikan catatan rapat kepada seluruh pengurus untuk menyamakan pemahaman.",
        "Mencatat kehadiran pengurus dan anggota dalam setiap pertemuan rutin.",
        "Berkolaborasi dengan Ketua Umum dan divisi acara untuk menyusun agenda dan kompetisi."
      ]
    },
    {
      title: "UKM Kesenian Xpressi",
      role: "Anggota",
      period: "Jan 2022 - Jul 2024",
      tasks: [
        "Mengikuti latihan dan kegiatan seni secara rutin.",
        "Terlibat aktif dalam produksi pentas seni dan pameran.",
        "Menjadi bagian dari kepanitiaan acara utama UKM.",
        "Berpartisipasi dalam proses regenerasi dan kaderisasi anggota baru."
      ]
    }
  ];

  return (
    <motion.section 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className="space-y-6"
    >
      <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
        <span className="w-2 h-6 bg-blue-600 rounded-full inline-block" />
        Pengalaman Organisasi
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {orgs.map((org, index) => (
          <div key={index} className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition">
            <div className="flex justify-between items-start mb-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center">
                  <Users className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">{org.title}</h3>
                  <p className="text-blue-600 text-xs font-semibold">{org.role}</p>
                </div>
              </div>
              <span className="text-[11px] font-medium bg-slate-100 text-slate-600 px-2.5 py-1 rounded-full">
                {org.period}
              </span>
            </div>
            <ul className="list-disc list-inside space-y-1.5 text-slate-600 text-xs leading-relaxed pl-1">
              {org.tasks.map((task, idx) => (
                <li key={idx}>{task}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </motion.section>
  );
}