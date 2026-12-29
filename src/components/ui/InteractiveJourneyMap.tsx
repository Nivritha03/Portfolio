"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Milestone, GraduationCap, Briefcase, Award, Lightbulb, CheckCircle2, Calendar, MapPin, ExternalLink } from "lucide-react";
import { usePortfolioTheme } from "@/context/ThemeContext";
import { PATENT } from "@/constants/patent";

interface JourneyMilestone {
  year: string;
  category: "Education" | "Experience" | "Competition" | "Innovation";
  title: string;
  organization: string;
  location: string;
  description: string;
  tags: string[];
  details?: { label: string; value: string }[];
  link?: { label: string; url: string };
}

const MILESTONES: JourneyMilestone[] = [
  {
    year: "2023 – 2027",
    category: "Education",
    title: "B.Tech in Computer Science Engineering",
    organization: "Anurag University",
    location: "Hyderabad, India",
    description: "Achieved an academic record of 8.67/10 CGPA. Specialized in Data Structures & Algorithms, Distributed Computing, Spring Boot microservices, and AI workflows.",
    tags: ["CGPA: 8.67/10", "Algorithms", "AI Systems", "CS Fundamentals"],
  },
  {
    year: "2021 – 2023",
    category: "Education",
    title: "Higher Secondary (Class XII, TGBIE)",
    organization: "Trividyaa Junior College",
    location: "Hyderabad, India",
    description: "Secured a CGPA of 9.48/10 in Mathematics, Physics, and Chemistry (MPC stream), placing in the state's top academic tier.",
    tags: ["CGPA: 9.48/10", "TGBIE", "STEM Honors"],
  },
  {
    year: "2011 – 2021",
    category: "Education",
    title: "Secondary School (Class X, CBSE)",
    organization: "Amrita Vidyalayam",
    location: "Hyderabad, India",
    description: "Graduated with 89% aggregate under the CBSE curriculum with academic distinction.",
    tags: ["89% Aggregate", "CBSE", "Distinction"],
  },
  {
    year: "2024",
    category: "Innovation",
    title: "Patent Filed: AI Virtual Professor",
    organization: PATENT.office,
    location: "India",
    description: "Designed and patented an intelligent multi-agent framework delivering personalized real-time curriculum adaptation and generative pedagogy.",
    tags: ["Patent Filed", "GenAI", "Multi-Agent", "EdTech Innovation"],
    details: [
      { label: "Application Number", value: PATENT.applicationNumber },
      { label: "Official Title", value: PATENT.title },
      { label: "Publication Date", value: PATENT.publicationDate },
    ],
    link: {
      label: PATENT.searchLabel,
      url: PATENT.searchUrl,
    },
  },
  {
    year: "2025",
    category: "Competition",
    title: "1st Place Winner - National Hackathon",
    organization: "National Innovation Challenge",
    location: "India",
    description: "Won 1st prize among 300+ competitors by architecting an urban emissions tracking platform powered by real-time analytics and Qlik Cloud.",
    tags: ["1st Place", "300+ Competitors", "National Winner", "Qlik Cloud"],
  },
  {
    year: "2025",
    category: "Competition",
    title: "Ideathon Runner-Up (2nd Place)",
    organization: "Innovation Summit",
    location: "India",
    description: "Achieved 2nd place for presenting an innovative and scalable solution to a complex real-world challenge.",
    tags: ["2nd Place", "Ideathon", "Innovation"],
  },
  {
    year: "2025",
    category: "Competition",
    title: "Hackathon Finalist (Microsoft & Adobe)",
    organization: "Microsoft x Reskill & Adobe India",
    location: "India",
    description: "Advanced to elite rounds in Microsoft x Reskill and Adobe India Hackathons, including Top 9 in a GenAI Hackathon.",
    tags: ["Top 9", "GenAI Hackathon", "Microsoft", "Adobe"],
  },
  {
    year: "2025",
    category: "Innovation",
    title: "Graphs Camp - Top 0.01% Selection",
    organization: "Codeforces Master Mentorship",
    location: "Competitive",
    description: "Selected among 80,000+ applicants in a competitive program led by a Codeforces Master.",
    tags: ["80,000+ Applicants", "Graph Algorithms", "Competitive Programming"],
  },
  {
    year: "June - July 2025",
    category: "Experience",
    title: "Machine Learning Intern",
    organization: "Skillfied Mentor",
    location: "Hyderabad, India",
    description: "Built and optimized predictive ML models using Python, NumPy, Pandas, and Scikit-learn. Achieved model accuracy improvements of 12-18%.",
    tags: ["Python", "Scikit-Learn", "Model Optimization", "Feature Engineering"],
  },
  {
    year: "Dec 2025 - Jan 2026",
    category: "Experience",
    title: "Full Stack Intern",
    organization: "Webstack Academy",
    location: "Hyderabad, India",
    description: "Engineered performant full-stack web architectures, REST APIs, and database schemas, improving system throughput and UX speed by 20-30%.",
    tags: ["MERN Stack", "React", "Node.js", "Express", "MongoDB"],
  },
  {
    year: "8 Weeks",
    category: "Experience",
    title: "Full Stack Development Intern (MERN)",
    organization: "EduSkills Academy",
    location: "Virtual",
    description: "Developed full-stack e-commerce platform with authentication, state management via Redux Toolkit, and RESTful APIs.",
    tags: ["MERN", "Redux Toolkit", "REST APIs", "Tailwind CSS"],
  },
  {
    year: "June 2025",
    category: "Experience",
    title: "Data Analytics Virtual Simulation",
    organization: "Deloitte Australia (Forage)",
    location: "Virtual",
    description: "Conducted exploratory data analysis, dashboard creation on Tableau, and formulated business intelligence recommendations from enterprise datasets.",
    tags: ["Tableau", "Data Analytics", "BI Insights"],
  },
];

export function InteractiveJourneyMap() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeItem, setActiveItem] = useState<number>(0);
  const { accentHex } = usePortfolioTheme();

  const categories = ["All", "Education", "Experience", "Innovation", "Competition"];

  const filtered = selectedCategory === "All"
    ? MILESTONES
    : MILESTONES.filter((m) => m.category === selectedCategory);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Education":
        return <GraduationCap className="w-4 h-4 text-blue-400" />;
      case "Experience":
        return <Briefcase className="w-4 h-4 text-emerald-400" />;
      case "Innovation":
        return <Lightbulb className="w-4 h-4 text-amber-400" />;
      case "Competition":
        return <Award className="w-4 h-4 text-purple-400" />;
      default:
        return <Milestone className="w-4 h-4 text-gray-400" />;
    }
  };

  return (
    <section id="journey" className="relative w-full py-28 bg-[#090a0f] border-t border-white/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[var(--accent-primary,#FFD700)] mb-3">
              <Milestone className="w-3.5 h-3.5" />
              <span>CHRONOLOGICAL MILESTONES</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-white font-space">
              Interactive Journey Map
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setSelectedCategory(cat);
                  setActiveItem(0);
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all duration-300 ${
                  selectedCategory === cat
                    ? "bg-white text-black font-bold shadow-lg"
                    : "bg-white/5 text-gray-400 border border-white/10 hover:border-white/30 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Timeline Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Milestone List Column (5 cols) */}
          <div className="lg:col-span-5 space-y-3">
            {filtered.map((item, idx) => {
              const isSelected = activeItem === idx;
              return (
                <motion.div
                  key={idx}
                  onClick={() => setActiveItem(idx)}
                  className={`p-4 md:p-5 rounded-2xl cursor-pointer border transition-all duration-300 flex items-start gap-4 ${
                    isSelected
                      ? "bg-white/10 border-white/40 shadow-[0_0_30px_rgba(255,255,255,0.08)] scale-[1.02]"
                      : "bg-white/[0.02] border-white/5 hover:border-white/20 hover:bg-white/[0.04]"
                  }`}
                  whileHover={{ x: 4 }}
                >
                  <div
                    className="p-2.5 rounded-xl border shrink-0 mt-0.5"
                    style={{
                      borderColor: isSelected ? accentHex : "rgba(255,255,255,0.1)",
                      backgroundColor: isSelected ? `${accentHex}20` : "rgba(255,255,255,0.03)",
                    }}
                  >
                    {getCategoryIcon(item.category)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-[11px] font-mono text-gray-400">{item.year}</span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-gray-300">
                        {item.category}
                      </span>
                    </div>
                    <h4 className="text-sm font-bold text-white truncate font-space">
                      {item.title}
                    </h4>
                    <p className="text-xs text-gray-400 truncate">
                      {item.organization}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Deep-Dive Milestone Viewer Column (7 cols) */}
          <div className="lg:col-span-7">
            {filtered[activeItem] && (
              <motion.div
                key={activeItem}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="p-8 md:p-10 rounded-3xl bg-white/[0.03] border border-white/15 relative overflow-hidden backdrop-blur-xl shadow-2xl"
              >
                {/* Glow accent */}
                <div
                  className="absolute top-0 right-0 w-64 h-64 rounded-full blur-[100px] pointer-events-none opacity-30"
                  style={{ backgroundColor: accentHex }}
                />

                <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                  <div className="flex items-center gap-2 font-mono text-xs text-gray-400">
                    <Calendar className="w-4 h-4" />
                    <span>{filtered[activeItem].year}</span>
                  </div>
                  <div className="flex items-center gap-2 font-mono text-xs text-gray-400">
                    <MapPin className="w-4 h-4" />
                    <span>{filtered[activeItem].location}</span>
                  </div>
                </div>

                <div className="mb-4">
                  <span className="text-xs font-mono uppercase tracking-widest text-gray-400">
                    {filtered[activeItem].organization}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-bold text-white font-space mt-1">
                    {filtered[activeItem].title}
                  </h3>
                </div>

                <p className="text-base text-gray-300 leading-relaxed mb-8">
                  {filtered[activeItem].description}
                </p>

                {filtered[activeItem].details && (
                  <dl className="mb-6 space-y-1.5 rounded-xl bg-white/[0.03] border border-white/10 p-4 font-mono text-xs">
                    {filtered[activeItem].details.map((detail) => (
                      <div key={detail.label} className="flex flex-col sm:flex-row sm:gap-2">
                        <dt className="text-gray-500 shrink-0">{detail.label}:</dt>
                        <dd className="text-gray-200">{detail.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}

                {filtered[activeItem].link && (
                  <a
                    href={filtered[activeItem].link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gray-300 hover:text-[#FFD700] hover:border-[#FFD700]/40 hover:bg-[#FFD700]/10 transition-all duration-300 hover:scale-105 active:scale-95 font-mono text-xs cursor-pointer"
                  >
                    <span>{filtered[activeItem].link.label}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}

                <div>
                  <h5 className="text-xs font-mono uppercase tracking-wider text-gray-500 mb-3">
                    Competencies & Highlights
                  </h5>
                  <div className="flex flex-wrap gap-2">
                    {filtered[activeItem].tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-3 py-1 rounded-lg text-xs font-mono border"
                        style={{
                          borderColor: `${accentHex}40`,
                          backgroundColor: `${accentHex}10`,
                          color: accentHex,
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
