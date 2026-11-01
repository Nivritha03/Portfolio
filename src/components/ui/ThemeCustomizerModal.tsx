"use client";

import { motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { usePortfolioTheme } from "@/context/ThemeContext";

export function ThemeCustomizerModal() {
  const { theme, toggleTheme } = usePortfolioTheme();

  return (
    <motion.button
      onClick={toggleTheme}
      className="fixed bottom-6 left-6 z-40 p-3 rounded-full bg-[#111218]/90 border border-white/20 text-white shadow-[0_0_25px_rgba(0,0,0,0.8)] hover:scale-110 active:scale-95 transition-all flex items-center gap-2 group cursor-pointer backdrop-blur-md"
      title={`Switch to ${theme === "dark" ? "Light" : "Dark"} Mode`}
      data-cursor={theme === "dark" ? "Light" : "Dark"}
      whileHover={{ borderColor: "#FFD700" }}
    >
      <div className="relative w-5 h-5 flex items-center justify-center">
        {theme === "dark" ? (
          <Sun className="w-4 h-4 text-amber-400 group-hover:rotate-45 transition-transform" />
        ) : (
          <Moon className="w-4 h-4 text-cyan-400 group-hover:-rotate-12 transition-transform" />
        )}
      </div>
      <span className="text-xs font-mono font-bold pr-1 text-gray-300 group-hover:text-white hidden sm:inline capitalize">
        {theme === "dark" ? "Light" : "Dark"}
      </span>
    </motion.button>
  );
}
