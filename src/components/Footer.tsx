"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";

// SVG Ikon LinkedIn & GitHub Kustom
function LinkedinIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function GithubIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
      <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer id="contact" className="">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Banner Kontak Utama */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-8 sm:p-12 text-white text-center shadow-xl shadow-blue-500/10 space-y-8"
        >
          {/* Judul & Deskripsi */}
          <div className="space-y-3 max-w-xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Mari Bekerja Sama!
            </h2>
            <p className="text-blue-100 text-sm sm:text-base leading-relaxed opacity-90">
              Saya terbuka untuk posisi full-time, proyek lepas, atau kolaborasi di bidang IT Support, Data Analytics, dan Sistem Informasi.
            </p>
          </div>

          {/* Tombol Kontak Utama */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <a
              href="mailto:nadiyazhafirah02@gmail.com"
              className="w-full sm:w-auto px-6 py-3.5 bg-white text-slate-900 font-semibold text-sm rounded-xl hover:bg-blue-50 transition-all duration-200 shadow-md flex items-center justify-center gap-2.5 group"
            >
              <Mail className="w-4 h-4 text-blue-600 group-hover:scale-110 transition-transform" />
              <span>nadiyazhafirah02@gmail.com</span>
            </a>

            <a
              href="https://www.linkedin.com/in/nadiya-zhafirah-737283227/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-3.5 bg-white text-slate-900 font-semibold text-sm rounded-xl hover:bg-blue-50 transition-all duration-200 shadow-md flex items-center justify-center gap-2.5 group"
            >
              <LinkedinIcon className="w-4 h-4 text-blue-600 group-hover:scale-110 transition-transform" />
              <span>LinkedIn Profile</span>
            </a>
          </div>

          {/* Detail Kontak Tambahan */}
          <div className="pt-6 border-t border-white/15 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs sm:text-sm text-blue-100/90 font-medium">
            <a
              href="https://wa.me/6283185503914"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-white transition-colors"
            >
              <Phone className="w-4 h-4 text-blue-200" />
              <span>+62 831-8550-3914</span>
            </a>

            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-blue-200" />
              <span>Bukittinggi, Sumatera Barat</span>
            </div>

            <a
              href="https://github.com/nadiyazhafirah"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-white transition-colors"
            >
              <GithubIcon className="w-4 h-4 text-blue-200" />
              <span>GitHub</span>
            </a>
          </div>
        </motion.div>

        {/* Hak Cipta / Copyright Footer */}
        <p className="text-center text-xs text-slate-400 font-medium pt-4">
          © {new Date().getFullYear()} Nadiya Zhafirah. All rights reserved.
        </p>
      </div>
    </footer>
  );
}