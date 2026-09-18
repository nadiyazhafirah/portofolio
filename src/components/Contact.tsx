"use client";

import { motion } from "framer-motion";
import { Mail, Phone } from "lucide-react";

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
  const contacts = [
    {
      title: "Email",
      value: "nadiyazhafirah02@gmail.com",
      href: "mailto:nadiyazhafirah02@gmail.com",
      icon: Mail,
    },
    {
      title: "GitHub",
      value: "github.com/nadiyazhafirah",
      href: "https://github.com/nadiyazhafirah",
      icon: GithubIcon,
      external: true,
    },
    {
      title: "LinkedIn",
      value: "linkedin.com/in/nadiya-zhafirah",
      href: "https://www.linkedin.com/in/nadiya-zhafirah-737283227/",
      icon: LinkedinIcon,
      external: true,
    },
    {
      title: "WhatsApp",
      value: "083185503914",
      href: "https://wa.me/6283185503914",
      icon: Phone,
      external: true,
    },
  ];

  return (
    <footer id="contact" className="py-16 px-4 bg-slate-50/50">
      <div className="max-w-4xl mx-auto space-y-10">
        {/* Header Kontak */}
        <div className="text-center space-y-3">
          <p className="text-xs font-bold tracking-widest text-blue-600 uppercase">
            CONTACT
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            Mari Terhubung
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Jika ingin berdiskusi, berkolaborasi, atau mengetahui lebih lanjut tentang saya dan project yang saya kerjakan, silakan hubungi saya.
          </p>
        </div>

        {/* Grid Kontak 2x2 */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          {contacts.map((contact, index) => {
            const Icon = contact.icon;
            return (
              <a
                key={index}
                href={contact.href}
                target={contact.external ? "_blank" : undefined}
                rel={contact.external ? "noopener noreferrer" : undefined}
                className="flex items-center gap-4 p-5 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-blue-200 transition-all duration-200 group"
              >
                <div className="p-3 bg-blue-50 text-blue-600 rounded-xl group-hover:bg-blue-600 group-hover:text-white transition-colors duration-200">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="overflow-hidden">
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    {contact.title}
                  </p>
                  <p className="text-sm sm:text-base font-semibold text-slate-800 group-hover:text-blue-600 transition-colors duration-200 truncate">
                    {contact.value}
                  </p>
                </div>
              </a>
            );
          })}
        </motion.div>
      </div>
    </footer>
  );
}