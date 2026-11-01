import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Syne, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { FloatingSocials } from "@/components/ui/FloatingSocials";
import { CommandBar } from "@/components/ui/CommandBar";
import { AIPortfolioAssistant } from "@/components/ui/AIPortfolioAssistant";
import { EasterEggsModal } from "@/components/ui/EasterEggsModal";

const plusJakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-sans" });
const syne = Syne({ subsets: ["latin"], variable: "--font-space" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "Nivritha Polaboina | AI Systems Engineer & Full Stack Developer",
  description: "Portfolio of Nivritha Polaboina: AI Systems Engineer, Patent Inventor (AI Virtual Professor), and Full Stack Developer.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark antialiased">
      <body
        className={`${plusJakarta.variable} ${syne.variable} ${jetbrains.variable} font-sans min-h-screen flex flex-col bg-black text-white overflow-x-hidden relative`}
      >
        <ThemeProvider>
          <div className="bg-noise absolute inset-0 w-full h-full position-fixed pointer-events-none" style={{ position: "fixed" }} />
          <CustomCursor />
          <CommandBar />
          <FloatingSocials />
          <AIPortfolioAssistant />
          <EasterEggsModal />
          <SmoothScroll>
            {children}
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
