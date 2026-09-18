"use client";

import { motion } from "framer-motion";
import { FolderGit2, ExternalLink, Code2, Database, Layout } from "lucide-react";

export default function Projects() {
  const projects = [
    {
      title: "Sistem Informasi Laboratorium RSUD Dr. Achmad Mochtar",
      category: "Sistem Informasi / Web App",
      description:
        "Pengembangan dan pengujian sistem pengelolaan data pasien, validasi hasil tes laboratorium dari bangsal, serta otomatisasi cetak laporan hasil pemeriksaan fisik pasien secara real-time.",
      tech: ["PHP", "MySQL", "Bootstrap", "JavaScript"],
      icon: Database,
      featured: true,
    },
    {
      title: "Analisis Data Operasional & Pelaporan Kesehatan",
      category: "Data Analytics & Reporting",
      description:
        "Proyek pengolahan dan validasi data pemeriksaan medis pasien untuk meminimalisir kesalahan manusia (human error) dan menghasilkan laporan visualisai data bulanan.",
      tech: ["Microsoft Excel (Pivot/VLOOKUP)", "Python (Pandas)", "MySQL"],
      icon: Layout,
      featured: false,
    },
    {
      title: "Sistem Manajemen Datacom & Jaringan Komputer",
      category: "Network & IT Support",
      description:
        "Perancangan dan konfigurasi skema jaringan lokal (VLAN, OSPF, DHCP) serta pemeliharaan infrastruktur jaringan sesuai standar HCIP-Datacom.",
      tech: ["Network Admin", "DHCP/VLAN", "Routing OSPF", "Wireshark"],
      icon: Code2,
      featured: false,
    },
  ];

  return (
    <section id="projects" className="scroll-mt-24 space-y-8">
      {/* Title */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="space-y-1"
      >
        <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
          <span className="w-2 h-6 bg-blue-600 rounded-full inline-block" />
          Proyek Terkait
        </h2>
        <p className="text-sm text-slate-500 pl-4">
          Beberapa proyek sistem informasi, analisis data, dan jaringan yang telah dikerjakan.
        </p>
      </motion.div>

      {/* Grid Proyek */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {projects.map((project, idx) => {
          const IconComponent = project.icon;
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              whileHover={{ y: -6 }}
              className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-blue-200 transition-all duration-300 flex flex-col justify-between group relative"
            >
              <div className="space-y-4">
                {/* Header Card */}
                <div className="flex items-center justify-between">
                  <div className="p-3 bg-blue-50 text-blue-600 rounded-xl group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  {project.featured && (
                    <span className="text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200/80 px-2.5 py-1 rounded-full">
                      Praktek Kerja / PKL
                    </span>
                  )}
                </div>

                {/* Info Proyek */}
                <div>
                  <span className="text-xs font-medium text-blue-600 uppercase tracking-wider">
                    {project.category}
                  </span>
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors mt-1">
                    {project.title}
                  </h3>
                  <p className="text-slate-600 text-xs leading-relaxed mt-2.5">
                    {project.description}
                  </p>
                </div>
              </div>

              {/* Tech Stack Badges */}
              <div className="pt-6 mt-4 border-t border-slate-100 flex flex-wrap gap-1.5">
                {project.tech.map((t, tIdx) => (
                  <span
                    key={tIdx}
                    className="bg-slate-100 text-slate-600 text-[11px] font-semibold px-2.5 py-1 rounded-md"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}