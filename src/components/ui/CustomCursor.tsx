"use client";

import { useEffect, useState } from "react";
import { motion, useSpring } from "framer-motion";
import { usePortfolioTheme } from "@/context/ThemeContext";

export function CustomCursor() {
  const [mounted, setMounted] = useState(false);
  const [cursorText, setCursorText] = useState("");
  const [isHovered, setIsHovered] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const { accentHex } = usePortfolioTheme();

  // Smooth springs for cursor follow
  const cursorX = useSpring(-100, { stiffness: 600, damping: 40 });
  const cursorY = useSpring(-100, { stiffness: 600, damping: 40 });

  const trailingX = useSpring(-100, { stiffness: 220, damping: 25 });
  const trailingY = useSpring(-100, { stiffness: 220, damping: 25 });

  useEffect(() => {
    // Only enable on non-touch devices
    if (typeof window === "undefined" || window.matchMedia("(pointer: coarse)").matches) {
      return;
    }

    setMounted(true);

    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      trailingX.set(e.clientX);
      trailingY.set(e.clientY);
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const interactive = target.closest("a, button, [role='button'], input, textarea, [data-cursor]");
      if (interactive) {
        setIsHovered(true);
        const customText = interactive.getAttribute("data-cursor") || "";
        setCursorText(customText);
      } else {
        setIsHovered(false);
        setCursorText("");
      }
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);
    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [cursorX, cursorY, trailingX, trailingY, isVisible]);

  if (!mounted || !isVisible) return null;

  return (
    <>
      {/* Precision Core Dot */}
      <motion.div
        className="pointer-events-none fixed z-[9999] rounded-full mix-blend-difference"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
          backgroundColor: accentHex,
        }}
        animate={{
          width: isClicking ? 6 : isHovered ? 12 : 8,
          height: isClicking ? 6 : isHovered ? 12 : 8,
          scale: isClicking ? 0.7 : 1,
        }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
      />

      {/* Fluid Interactive Trailing Ring */}
      <motion.div
        className="pointer-events-none fixed z-[9998] rounded-full flex items-center justify-center font-mono font-bold text-[10px] uppercase tracking-wider backdrop-blur-[1px]"
        style={{
          x: trailingX,
          y: trailingY,
          translateX: "-50%",
          translateY: "-50%",
          borderColor: accentHex,
        }}
        animate={{
          width: cursorText ? 80 : isHovered ? 48 : 28,
          height: cursorText ? 80 : isHovered ? 48 : 28,
          scale: isClicking ? 0.85 : 1,
          borderWidth: cursorText ? 1.5 : 1.2,
          backgroundColor: cursorText ? "rgba(0,0,0,0.75)" : isHovered ? "rgba(255,255,255,0.06)" : "transparent",
          color: accentHex,
          boxShadow: isHovered
            ? `0 0 25px ${accentHex}40, inset 0 0 10px ${accentHex}20`
            : "none",
        }}
        transition={{ type: "spring", stiffness: 350, damping: 25 }}
      >
        {cursorText && (
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="select-none text-center px-1"
          >
            {cursorText}
          </motion.span>
        )}
      </motion.div>
    </>
  );
}
