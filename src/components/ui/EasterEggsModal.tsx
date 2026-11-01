"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Trophy, X } from "lucide-react";
import { usePortfolioTheme } from "@/context/ThemeContext";

const KONAMI_CODE = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

export function EasterEggsModal() {
  const [konamiProgress, setKonamiProgress] = useState<string[]>([]);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [activeEgg, setActiveEgg] = useState<string | null>(null);
  const { accentHex, toggleTheme } = usePortfolioTheme();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Secret key 'd' for developer theme toggle
      if (e.ctrlKey && e.key === "d") {
        e.preventDefault();
        toggleTheme();
        setActiveEgg("Quick Theme Inversion Protocol (Ctrl+D)");
        setIsUnlocked(true);
        return;
      }

      // Konami code tracker
      setKonamiProgress((prev) => {
        const next = [...prev, e.key];
        const lastSlice = next.slice(-KONAMI_CODE.length);
        const matches = lastSlice.every((key, idx) => key.toLowerCase() === KONAMI_CODE[idx].toLowerCase());

        if (matches) {
          setIsUnlocked(true);
          setActiveEgg("Konami Code Master: God Mode Unlocked!");
          return [];
        }
        return next.slice(-KONAMI_CODE.length);
      });
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [toggleTheme]);

  return (
    <AnimatePresence>
      {isUnlocked && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xl flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            className="w-full max-w-lg p-8 rounded-3xl bg-[#111218] border-2 border-[var(--accent-primary,#FFD700)] shadow-[0_0_80px_rgba(255,215,0,0.3)] relative text-center"
          >
            <button
              onClick={() => setIsUnlocked(false)}
              className="absolute top-4 right-4 p-2 rounded-full bg-white/10 text-gray-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-16 h-16 rounded-2xl bg-amber-400/20 border border-amber-400/50 text-amber-400 mx-auto flex items-center justify-center mb-6">
              <Trophy className="w-8 h-8 animate-bounce" />
            </div>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-xs font-mono text-amber-300 mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>CLASSIFIED EASTER EGG DISCOVERED</span>
            </div>

            <h3 className="text-3xl font-bold text-white font-space mb-2">
              {activeEgg || "Easter Egg Level 1"}
            </h3>

            <p className="text-sm text-gray-300 leading-relaxed mb-6 font-mono">
              Congratulations! You discovered one of Nivritha's hidden developer easter eggs.
            </p>

            <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-left text-xs font-mono mb-6">
              <span className="text-amber-400 font-bold block mb-1">Ctrl + D</span>
              <span className="text-gray-400">Instantly toggles between Dark and Light mode from anywhere.</span>
            </div>

            <button
              onClick={() => setIsUnlocked(false)}
              className="w-full py-3 rounded-xl text-black font-bold font-space text-sm transition-all hover:scale-[1.02] cursor-pointer"
              style={{ backgroundColor: accentHex }}
            >
              Resume Exploration
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
