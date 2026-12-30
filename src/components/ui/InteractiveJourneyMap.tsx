"use client";

import { useState, useRef, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Milestone,
  GraduationCap,
  Briefcase,
  Award,
  Lightbulb,
  Calendar,
  MapPin,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { PATENT } from "@/constants/patent";

type JourneyCategory = "Education" | "Experience" | "Competition" | "Innovation";

interface JourneyMilestone {
  id: string;
  year: string;
  railYear: string;
  shortLabel: string;
  category: JourneyCategory;
  title: string;
  organization: string;
  location: string;
  description: string;
  highlight: { value: string; label: string };
  tags: string[];
  details?: { label: string; value: string }[];
  link?: { label: string; url: string };
}

const CATEGORY_META: Record<
  JourneyCategory,
  {
    color: string;
    softBg: string;
    border: string;
    text: string;
    glow: string;
    gradient: string;
    dot: string;
  }
> = {
  Education: {
    color: "#60A5FA",
    softBg: "bg-blue-500/10",
    border: "border-blue-400/30",
    text: "text-blue-400",
    glow: "rgba(96, 165, 250, 0.25)",
    gradient: "from-blue-400 via-sky-300 to-cyan-300",
    dot: "bg-blue-400",
  },
  Experience: {
    color: "#34D399",
    softBg: "bg-emerald-500/10",
    border: "border-emerald-400/30",
    text: "text-emerald-400",
    glow: "rgba(52, 211, 153, 0.25)",
    gradient: "from-emerald-400 via-teal-300 to-cyan-300",
    dot: "bg-emerald-400",
  },
  Innovation: {
    color: "#FFD700",
    softBg: "bg-[#FFD700]/10",
    border: "border-[#FFD700]/40",
    text: "text-[#FFD700]",
    glow: "rgba(255, 215, 0, 0.28)",
    gradient: "from-[#FFD700] via-amber-400 to-orange-300",
    dot: "bg-[#FFD700]",
  },
  Competition: {
    color: "#C084FC",
    softBg: "bg-purple-500/10",
    border: "border-purple-400/30",
    text: "text-purple-400",
    glow: "rgba(192, 132, 252, 0.25)",
    gradient: "from-purple-400 via-fuchsia-400 to-pink-300",
    dot: "bg-purple-400",
  },
};

const MILESTONES: JourneyMilestone[] = [
  {
    id: "school-x",
    year: "2011 – 2021",
    railYear: "2011",
    shortLabel: "Class X (CBSE)",
    category: "Education",
    title: "Secondary School (Class X, CBSE)",
    organization: "Amrita Vidyalayam",
    location: "Hyderabad, India",
    description:
      "Graduated with 89% aggregate under the CBSE curriculum with academic distinction.",
    highlight: { value: "89%", label: "Aggregate Score" },
    tags: ["89% Aggregate", "CBSE", "Distinction"],
  },
  {
    id: "junior-college",
    year: "2021 – 2023",
    railYear: "2021",
    shortLabel: "Class XII (MPC)",
    category: "Education",
    title: "Higher Secondary (Class XII, TGBIE)",
    organization: "Trividyaa Junior College",
    location: "Hyderabad, India",
    description:
      "Secured a CGPA of 9.48/10 in Mathematics, Physics, and Chemistry (MPC stream), placing in the state's top academic tier.",
    highlight: { value: "9.48/10", label: "CGPA • TGBIE" },
    tags: ["CGPA: 9.48/10", "TGBIE", "STEM Honors"],
  },
  {
    id: "btech-cse",
    year: "2023 – 2027",
    railYear: "2023",
    shortLabel: "B.Tech CSE",
    category: "Education",
    title: "B.Tech in Computer Science Engineering",
    organization: "Anurag University",
    location: "Hyderabad, India",
    description:
      "Achieved an academic record of 8.67/10 CGPA. Specialized in Data Structures & Algorithms, Distributed Computing, Spring Boot microservices, and AI workflows.",
    highlight: { value: "8.67/10", label: "CGPA • Anurag Univ" },
    tags: ["CGPA: 8.67/10", "Algorithms", "AI Systems", "CS Fundamentals"],
  },
  {
    id: "graphs-camp",
    year: "2025",
    railYear: "2025",
    shortLabel: "Graphs Camp",
    category: "Innovation",
    title: "Graphs Camp - Top 0.01% Selection",
    organization: "Codeforces Master Mentorship",
    location: "Competitive",
    description:
      "Selected among 80,000+ applicants in a competitive program led by a Codeforces Master.",
    highlight: { value: "Top 0.01%", label: "80k+ Applicants" },
    tags: ["80,000+ Applicants", "Graph Algorithms", "Competitive Programming"],
  },
  {
    id: "ideathon",
    year: "2025",
    railYear: "2025",
    shortLabel: "Ideathon",
    category: "Competition",
    title: "Ideathon Runner-Up (2nd Place)",
    organization: "Innovation Summit",
    location: "India",
    description:
      "Achieved 2nd place for presenting an innovative and scalable solution to a complex real-world challenge.",
    highlight: { value: "2nd", label: "Place • Runner-Up" },
    tags: ["2nd Place", "Ideathon", "Innovation"],
  },
  {
    id: "hackathon-finalist",
    year: "2025",
    railYear: "2025",
    shortLabel: "MS & Adobe",
    category: "Competition",
    title: "Hackathon Finalist (Microsoft & Adobe)",
    organization: "Microsoft x Reskill & Adobe India",
    location: "India",
    description:
      "Advanced to elite rounds in Microsoft x Reskill and Adobe India Hackathons, including Top 9 in a GenAI Hackathon.",
    highlight: { value: "Top 9", label: "GenAI Finalist" },
    tags: ["Top 9", "GenAI Hackathon", "Microsoft", "Adobe"],
  },
  {
    id: "national-hackathon",
    year: "2025",
    railYear: "2025",
    shortLabel: "Nat. Hackathon",
    category: "Competition",
    title: "1st Place Winner - National Hackathon",
    organization: "National Innovation Challenge",
    location: "India",
    description:
      "Won 1st prize among 300+ competitors by architecting an urban emissions tracking platform powered by real-time analytics and Qlik Cloud.",
    highlight: { value: "1st", label: "of 300+ Competitors" },
    tags: ["1st Place", "300+ Competitors", "National Winner", "Qlik Cloud"],
  },
  {
    id: "deloitte-sim",
    year: "June 2025",
    railYear: "Jun '25",
    shortLabel: "Deloitte Sim.",
    category: "Experience",
    title: "Data Analytics Virtual Simulation",
    organization: "Deloitte Australia (Forage)",
    location: "Virtual",
    description:
      "Conducted exploratory data analysis, dashboard creation on Tableau, and formulated business intelligence recommendations from enterprise datasets.",
    highlight: { value: "Tableau", label: "Data Analytics" },
    tags: ["Tableau", "Data Analytics", "BI Insights"],
  },
  {
    id: "ml-intern",
    year: "June – July 2025",
    railYear: "Jul '25",
    shortLabel: "ML Intern",
    category: "Experience",
    title: "Machine Learning Intern",
    organization: "Skillfied Mentor",
    location: "Hyderabad, India",
    description:
      "Built and optimized predictive ML models using Python, NumPy, Pandas, and Scikit-learn. Achieved model accuracy improvements of 12-18%.",
    highlight: { value: "12–18%", label: "Accuracy Gain" },
    tags: ["Python", "Scikit-Learn", "Model Optimization", "Feature Engineering"],
  },
  {
    id: "eduskills-mern",
    year: "8 Weeks",
    railYear: "8 Weeks",
    shortLabel: "EduSkills MERN",
    category: "Experience",
    title: "Full Stack Development Intern (MERN)",
    organization: "EduSkills Academy",
    location: "Virtual",
    description:
      "Developed full-stack e-commerce platform with authentication, state management via Redux Toolkit, and RESTful APIs.",
    highlight: { value: "MERN", label: "E-Commerce Platform" },
    tags: ["MERN", "Redux Toolkit", "REST APIs", "Tailwind CSS"],
  },
  {
    id: "webstack-intern",
    year: "Dec 2025 – Jan 2026",
    railYear: "Dec '25",
    shortLabel: "Webstack Intern",
    category: "Experience",
    title: "Full Stack Intern",
    organization: "Webstack Academy",
    location: "Hyderabad, India",
    description:
      "Engineered performant full-stack web architectures, REST APIs, and database schemas, improving system throughput and UX speed by 20-30%.",
    highlight: { value: "20–30%", label: "Throughput & UX Boost" },
    tags: ["MERN Stack", "React", "Node.js", "Express", "MongoDB"],
  },
  {
    id: "ai-patent",
    year: "2026",
    railYear: "2026",
    shortLabel: "AI Patent",
    category: "Innovation",
    title: "Patent Filed: AI Virtual Professor",
    organization: PATENT.office,
    location: "India",
    description:
      "Designed and patented an intelligent multi-agent framework delivering personalized real-time curriculum adaptation and generative pedagogy.",
    highlight: { value: "Patent", label: "Published 2 Jan 2026" },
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
];

const DEFAULT_ALL_INDEX = MILESTONES.findIndex((m) => m.id === "ai-patent");

export function InteractiveJourneyMap() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | JourneyCategory>("All");
  const [activeItem, setActiveItem] = useState<number>(
    DEFAULT_ALL_INDEX >= 0 ? DEFAULT_ALL_INDEX : 0
  );
  const railRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const categories: ("All" | JourneyCategory)[] = [
    "All",
    "Education",
    "Innovation",
    "Competition",
    "Experience",
  ];

  const filtered = useMemo(
    () =>
      selectedCategory === "All"
        ? MILESTONES
        : MILESTONES.filter((m) => m.category === selectedCategory),
    [selectedCategory]
  );

  const safeActiveIndex = Math.min(activeItem, Math.max(filtered.length - 1, 0));
  const current = filtered[safeActiveIndex];
  const currentMeta = CATEGORY_META[current.category];
  const progressPercent =
    filtered.length > 1 ? (safeActiveIndex / (filtered.length - 1)) * 100 : 100;

  const getCategoryIcon = (category: JourneyCategory, className = "w-4 h-4") => {
    switch (category) {
      case "Education":
        return <GraduationCap className={className} />;
      case "Experience":
        return <Briefcase className={className} />;
      case "Innovation":
        return <Lightbulb className={className} />;
      case "Competition":
        return <Award className={className} />;
    }
  };

  const centerNodeInRail = (idx: number, behavior: ScrollBehavior = "smooth") => {
    const rail = railRef.current;
    const node = nodeRefs.current[idx];
    if (!rail || !node) return;
    const targetLeft = node.offsetLeft - rail.clientWidth / 2 + node.clientWidth / 2;
    rail.scrollTo({ left: Math.max(0, targetLeft), behavior });
  };

  useEffect(() => {
    centerNodeInRail(DEFAULT_ALL_INDEX >= 0 ? DEFAULT_ALL_INDEX : 0, "auto");
  }, []);

  const selectIndex = (idx: number) => {
    const clamped = Math.max(0, Math.min(filtered.length - 1, idx));
    setActiveItem(clamped);
    centerNodeInRail(clamped);
  };

  const handleCategoryChange = (cat: "All" | JourneyCategory) => {
    setSelectedCategory(cat);
    const nextIdx = cat === "All" && DEFAULT_ALL_INDEX >= 0 ? DEFAULT_ALL_INDEX : 0;
    setActiveItem(nextIdx);
    requestAnimationFrame(() => centerNodeInRail(nextIdx));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      selectIndex(safeActiveIndex + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      selectIndex(safeActiveIndex - 1);
    }
  };

  const formattedIndex = String(safeActiveIndex + 1).padStart(2, "0");
  const formattedTotal = String(filtered.length).padStart(2, "0");

  return (
    <section
      id="journey"
      tabIndex={-1}
      onKeyDown={handleKeyDown}
      className="relative w-full py-28 md:py-32 bg-black border-t border-white/5 overflow-hidden focus:outline-none"
    >
      {/* Dynamic Ambient Aura */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div
          className="absolute top-[18%] left-1/2 -translate-x-1/2 h-[520px] w-[720px] rounded-full blur-[160px] opacity-[0.14] transition-colors duration-700"
          style={{ backgroundColor: currentMeta.color }}
        />
        <div className="absolute bottom-[10%] right-[8%] h-[400px] w-[400px] rounded-full bg-[#FFD700] opacity-[0.03] blur-[140px]" />
      </div>

      {/* Subtle Grid Texture */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        {/* Centered Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#FFD700]/25 bg-[#FFD700]/5 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#FFD700]" />
            <span className="text-[11px] font-mono text-[#FFD700] uppercase tracking-widest">
              Chronological Milestones
            </span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-white font-space mb-4 tracking-tight">
            Interactive{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFD700] via-[#F59E0B] to-white">
              Journey Map
            </span>
          </h2>
          <p className="text-gray-400 font-mono text-xs md:text-sm max-w-xl mx-auto leading-relaxed">
            Trace the progression from academic foundations to published AI research, national podiums, and engineering internships.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-[#FFD700] to-[#F59E0B] mx-auto mt-6 rounded-full" />

          {/* Summary Stat Strip */}
          <div className="flex flex-wrap items-center justify-center gap-3 mt-8">
            {[
              { value: `${MILESTONES.length}`, label: "Milestones" },
              { value: "1", label: "Published Patent" },
              { value: `${MILESTONES.filter((m) => m.category === "Competition").length}`, label: "Hackathon Honors" },
              { value: `${MILESTONES.filter((m) => m.category === "Experience").length}`, label: "Internships" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-white/10 font-mono text-xs"
              >
                <span className="text-[#FFD700] font-bold">{stat.value}</span>
                <span className="text-gray-400">{stat.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Category Filter Tabs */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex flex-wrap items-center justify-center gap-1.5 p-1.5 rounded-2xl sm:rounded-full bg-white/[0.03] border border-white/10 backdrop-blur-xl">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat;
              const count =
                cat === "All"
                  ? MILESTONES.length
                  : MILESTONES.filter((m) => m.category === cat).length;
              const dotClass = cat === "All" ? "bg-[#FFD700]" : CATEGORY_META[cat].dot;

              return (
                <button
                  key={cat}
                  onClick={() => handleCategoryChange(cat)}
                  className={`relative px-4 py-2 rounded-full text-xs font-mono transition-colors duration-200 flex items-center gap-2 cursor-pointer ${
                    isSelected ? "text-black font-bold" : "text-gray-400 hover:text-white"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="journeyFilterPill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-white shadow-[0_0_20px_rgba(255,255,255,0.2)]"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2">
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        isSelected ? "bg-black" : dotClass
                      }`}
                    />
                    <span>{cat}</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                        isSelected ? "bg-black/10 text-black" : "bg-white/5 text-gray-500"
                      }`}
                    >
                      {count}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Horizontal Timeline Rail */}
        <motion.div
          className="relative rounded-3xl border border-white/10 bg-[#0b0b0e]/80 backdrop-blur-xl mb-8 overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Subtle top sheen */}
          <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none" />

          {/* Edge fades for horizontal scroll hint */}
          <div className="pointer-events-none absolute top-0 bottom-0 left-0 w-8 bg-gradient-to-r from-[#0b0b0e] to-transparent z-20" />
          <div className="pointer-events-none absolute top-0 bottom-0 right-0 w-8 bg-gradient-to-l from-[#0b0b0e] to-transparent z-20" />

          <div
            ref={railRef}
            className="overflow-x-auto px-6 md:px-10 py-8 [scrollbar-width:thin] [scrollbar-color:rgba(255,255,255,0.12)_transparent]"
          >
            <div
              className="relative flex items-start justify-between"
              style={{ minWidth: filtered.length > 5 ? `${filtered.length * 108}px` : "100%" }}
            >
              {/* Connecting Spine Track (exact node-center to node-center) */}
              {filtered.length > 1 && (
                <>
                  <div
                    className="absolute top-[51px] -translate-y-1/2 h-[2px] bg-white/10 rounded-full pointer-events-none"
                    style={{
                      left: `${50 / filtered.length}%`,
                      right: `${50 / filtered.length}%`,
                    }}
                  />
                  <div
                    className="absolute top-[51px] -translate-y-1/2 h-[2px] pointer-events-none"
                    style={{
                      left: `${50 / filtered.length}%`,
                      right: `${50 / filtered.length}%`,
                    }}
                  >
                    <motion.div
                      className="h-full rounded-full"
                      initial={false}
                      animate={{
                        width: `${progressPercent}%`,
                        backgroundColor: currentMeta.color,
                        boxShadow: `0 0 14px ${currentMeta.glow}`,
                      }}
                      transition={{ type: "spring", stiffness: 220, damping: 28 }}
                    />
                  </div>
                </>
              )}

              {filtered.map((item, idx) => {
                const isSelected = idx === safeActiveIndex;
                const isPassed = idx < safeActiveIndex;
                const meta = CATEGORY_META[item.category];

                return (
                  <button
                    key={item.id}
                    ref={(el) => {
                      nodeRefs.current[idx] = el;
                    }}
                    onClick={() => selectIndex(idx)}
                    className="relative z-10 flex flex-col items-center text-center group flex-1 min-w-[96px] cursor-pointer focus:outline-none"
                    aria-current={isSelected ? "step" : undefined}
                  >
                    {/* Year Label */}
                    <span
                      className={`text-[10px] leading-[15px] font-mono mb-3 whitespace-nowrap transition-colors duration-200 ${
                        isSelected
                          ? "text-white font-semibold"
                          : "text-gray-500 group-hover:text-gray-300"
                      }`}
                    >
                      {item.railYear}
                    </span>

                    {/* Node Circle */}
                    <div className="relative flex items-center justify-center w-12 h-12 mb-3">
                      {isSelected && (
                        <motion.span
                          layoutId="journeyActiveHalo"
                          className="absolute inset-0 rounded-full blur-md opacity-60"
                          style={{ backgroundColor: meta.color }}
                          transition={{ type: "spring", stiffness: 320, damping: 26 }}
                        />
                      )}
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className={`relative w-11 h-11 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                          isSelected
                            ? "bg-[#111116] text-white scale-110"
                            : isPassed
                            ? "bg-[#111116] text-gray-200 border-white/30 group-hover:border-white/60"
                            : "bg-[#0d0d11] text-gray-500 border-white/10 group-hover:border-white/35 group-hover:text-gray-200"
                        }`}
                        style={
                          isSelected
                            ? {
                                borderColor: meta.color,
                                color: meta.color,
                                boxShadow: `0 0 22px ${meta.glow}`,
                              }
                            : undefined
                        }
                      >
                        {getCategoryIcon(item.category, "w-4 h-4")}
                      </motion.div>
                    </div>

                    {/* Short Label */}
                    <span
                      className={`text-[11px] font-space leading-tight max-w-[96px] transition-colors duration-200 ${
                        isSelected
                          ? "text-white font-bold"
                          : "text-gray-500 group-hover:text-gray-200"
                      }`}
                    >
                      {item.shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Flagship Spotlight Stage */}
        <div className="relative rounded-3xl p-[1px] bg-gradient-to-br from-white/15 via-white/5 to-white/10 shadow-[0_25px_70px_rgba(0,0,0,0.65)]">
          <div className="relative rounded-[23px] bg-gradient-to-br from-[#121217] via-[#0b0b0f] to-[#08080a] overflow-hidden">
            {/* Dynamic Top Border Beam */}
            <div
              className="absolute top-0 left-0 right-0 h-[2px] transition-all duration-500"
              style={{
                background: `linear-gradient(90deg, transparent, ${currentMeta.color}, transparent)`,
              }}
            />

            {/* Spotlight Ambient Corner Glow */}
            <div
              className="absolute -top-24 -right-24 w-80 h-80 rounded-full blur-[110px] opacity-25 pointer-events-none transition-colors duration-700"
              style={{ backgroundColor: currentMeta.color }}
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.32, ease: "easeOut" }}
                className="relative z-10 p-7 md:p-11"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                  {/* Left: Story & Details */}
                  <div className="lg:col-span-8">
                    {/* Metadata Pill Row */}
                    <div className="flex flex-wrap items-center gap-2.5 mb-5">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border font-mono text-[11px] font-bold uppercase tracking-wider ${currentMeta.softBg} ${currentMeta.border} ${currentMeta.text}`}
                      >
                        {getCategoryIcon(current.category, "w-3.5 h-3.5")}
                        {current.category}
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 font-mono text-[11px] text-gray-300">
                        <Calendar className="w-3 h-3 text-gray-400" />
                        {current.year}
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 font-mono text-[11px] text-gray-300">
                        <MapPin className="w-3 h-3 text-gray-400" />
                        {current.location}
                      </span>
                    </div>

                    {/* Organization + Title */}
                    <p
                      className={`text-xs font-mono uppercase tracking-[0.18em] mb-2 ${currentMeta.text}`}
                    >
                      {current.organization}
                    </p>
                    <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white font-space tracking-tight leading-tight mb-4">
                      {current.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm sm:text-base text-gray-300 leading-relaxed max-w-2xl mb-6">
                      {current.description}
                    </p>

                    {/* Optional Official Record Details (e.g. Patent) */}
                    {current.details && (
                      <dl className="mb-6 space-y-2 rounded-2xl bg-black/40 border border-white/10 p-4 md:p-5 font-mono text-xs">
                        {current.details.map((detail) => (
                          <div
                            key={detail.label}
                            className="flex flex-col sm:flex-row sm:gap-3"
                          >
                            <dt className="text-gray-500 shrink-0 sm:w-40">
                              {detail.label}
                            </dt>
                            <dd
                              className={
                                detail.label === "Application Number"
                                  ? "text-[#FFD700] font-semibold"
                                  : "text-gray-200"
                              }
                            >
                              {detail.value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    )}

                    {/* Optional External CTA Link */}
                    {current.link && (
                      <a
                        href={current.link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 mb-6 px-5 py-2.5 rounded-full bg-white/5 border border-[#FFD700]/35 text-[#FFD700] hover:bg-[#FFD700]/15 hover:border-[#FFD700]/60 transition-all duration-300 hover:scale-[1.03] active:scale-95 font-mono text-xs cursor-pointer shadow-[0_0_20px_rgba(255,215,0,0.08)]"
                      >
                        <span>{current.link.label}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}

                    {/* Competencies & Highlights Tags */}
                    <div>
                      <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-gray-500 mb-3">
                        Competencies & Highlights
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {current.tags.map((tag) => (
                          <span
                            key={tag}
                            className={`px-3 py-1 rounded-lg text-xs font-mono border ${currentMeta.softBg} ${currentMeta.border} ${currentMeta.text}`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right: Visual Highlight Medallion */}
                  <div className="lg:col-span-4 flex flex-col items-stretch justify-between gap-5">
                    <div className="relative rounded-2xl border border-white/10 bg-white/[0.02] p-6 md:p-8 flex flex-col items-center justify-center text-center overflow-hidden min-h-[230px]">
                      {/* Decorative concentric ring */}
                      <div
                        className="absolute w-44 h-44 rounded-full border border-dashed opacity-20 pointer-events-none"
                        style={{ borderColor: currentMeta.color }}
                      />
                      <div
                        className="absolute w-64 h-64 rounded-full border opacity-10 pointer-events-none"
                        style={{ borderColor: currentMeta.color }}
                      />

                      {/* Step Counter */}
                      <span className="font-mono text-[11px] text-gray-500 tracking-widest mb-4 relative z-10">
                        MILESTONE <span className="text-white font-bold">{formattedIndex}</span> /{" "}
                        {formattedTotal}
                      </span>

                      {/* Glowing Icon Medallion */}
                      <div
                        className={`relative z-10 w-16 h-16 rounded-2xl border flex items-center justify-center mb-5 ${currentMeta.softBg} ${currentMeta.border} ${currentMeta.text}`}
                        style={{ boxShadow: `0 0 32px ${currentMeta.glow}` }}
                      >
                        {getCategoryIcon(current.category, "w-7 h-7")}
                      </div>

                      {/* Key Highlight Stat */}
                      <p
                        className={`relative z-10 text-3xl md:text-4xl font-extrabold font-space bg-gradient-to-r ${currentMeta.gradient} bg-clip-text text-transparent leading-none`}
                      >
                        {current.highlight.value}
                      </p>
                      <p className="relative z-10 text-[11px] font-mono text-gray-400 uppercase tracking-wider mt-2">
                        {current.highlight.label}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Footer Navigation & Progress Bar */}
            <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-4 px-7 md:px-11 py-4 bg-black/40 border-t border-white/10">
              {/* Progress Indicator */}
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <div className="w-full sm:w-44 h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    initial={false}
                    animate={{
                      width: `${((safeActiveIndex + 1) / filtered.length) * 100}%`,
                      backgroundColor: currentMeta.color,
                    }}
                    transition={{ type: "spring", stiffness: 260, damping: 28 }}
                  />
                </div>
                <span className="font-mono text-[11px] text-gray-400 whitespace-nowrap">
                  {formattedIndex} / {formattedTotal}
                </span>
              </div>

              {/* Prev / Next Controls */}
              <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
                <span className="hidden md:inline-flex items-center gap-1.5 font-mono text-[10px] text-gray-500 mr-2">
                  <Milestone className="w-3 h-3" />
                  <span>Use ← → keys to step</span>
                </span>
                <div className="flex items-center gap-2 ml-auto sm:ml-0">
                  <button
                    onClick={() => selectIndex(safeActiveIndex - 1)}
                    disabled={safeActiveIndex === 0}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-gray-200 hover:bg-white/10 hover:border-white/25 transition-all cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-white/5 disabled:hover:border-white/10"
                    aria-label="Previous milestone"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Prev</span>
                  </button>
                  <button
                    onClick={() => selectIndex(safeActiveIndex + 1)}
                    disabled={safeActiveIndex === filtered.length - 1}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-xs font-mono text-white hover:bg-[#FFD700] hover:text-black hover:border-[#FFD700] transition-all cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-white/10 disabled:hover:text-white disabled:hover:border-white/20"
                    aria-label="Next milestone"
                  >
                    <span>Next</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
