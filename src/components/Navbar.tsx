"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { User, Briefcase, FolderGit2, GraduationCap, Code, Mail } from "lucide-react";

export default function Navbar() {
  const [hoveredPath, setHoveredPath] = useState<string | null>(null);

  const navItems = [
    { name: "Tentang", href: "#about", icon: User },
    { name: "Pengalaman", href: "#experience", icon: Briefcase },
    { name: "Proyek", href: "#projects", icon: FolderGit2 },
    { name: "Pendidikan", href: "#education", icon: GraduationCap },
    { name: "Keterampilan", href: "#skills", icon: Code },
    { name: "Kontak", href: "#contact", icon: Mail },
  ];

  return (
    <motion.header 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-200/80 shadow-sm"
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Brand / Logo */}
        <motion.a 
          href="#" 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="font-extrabold text-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent"
        >
          Nadiya.
        </motion.a>

        {/* Navigation Links dengan Hover Highlight */}
        <nav 
          onMouseLeave={() => setHoveredPath(null)}
          className="hidden md:flex items-center space-x-1 relative"
        >
          {navItems.map((item) => {
            const isHovered = hoveredPath === item.href;

            return (
              <a
                key={item.name}
                href={item.href}
                onMouseEnter={() => setHoveredPath(item.href)}
                className="relative px-3.5 py-2 text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors duration-200 flex items-center gap-1.5"
              >
                {/* Visual Highlight saat Mouse Hover */}
                {isHovered && (
                  <motion.div
                    layoutId="navbar-hover"
                    className="absolute inset-0 bg-blue-50/80 rounded-lg -z-10"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                {item.name}
              </a>
            );
          })}
        </nav>

        {/* Action Button */}
        <motion.a
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          href="#contact"
          className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg text-sm font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all shadow-sm shadow-blue-500/20"
        >
          Hubungi Saya
        </motion.a>
      </div>
    </motion.header>
  );
}