"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, FileText, ExternalLink, Check, Briefcase, GraduationCap, Award, Lightbulb, Code2 } from "lucide-react";
import { usePortfolioTheme } from "@/context/ThemeContext";
import { openEmailDraft } from "@/utils/email";
import { PATENT } from "@/constants/patent";

export function DynamicResumeSection() {
  const [activeTab, setActiveTab] = useState<"summary" | "education" | "experience" | "achievements" | "patents">("summary");
  const [downloading, setDownloading] = useState(false);
  const { accentHex } = usePortfolioTheme();

  const handleDownload = () => {
    setDownloading(true);
    const link = document.createElement("a");
    link.href = "/Nivritha_Resume.pdf";
    link.download = "Nivritha_Polaboina_Resume.pdf";
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => {
      setDownloading(false);
    }, 600);
  };

  return (
    <section id="resume" className="relative w-full py-28 bg-[#0a0a0e] border-t border-white/10 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[var(--accent-primary,#FFD700)] mb-3">
              <FileText className="w-3.5 h-3.5" />
              <span>DYNAMIC CURRICULUM VITAE</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-white font-space">
              Interactive Resume
            </h2>
            <p className="text-gray-400 font-mono text-xs md:text-sm mt-2">
              Explore an interactive overview or generate a print-ready PDF document.
            </p>
          </div>

          <button
            onClick={handleDownload}
            disabled={downloading}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-black font-bold font-space text-xs transition-all hover:scale-105 active:scale-95 shadow-[0_0_25px_rgba(255,215,0,0.3)] self-start md:self-auto cursor-pointer"
            style={{ backgroundColor: accentHex }}
            data-cursor="Download"
          >
            <Download className="w-4 h-4" />
            <span>{downloading ? "Preparing PDF..." : "Download PDF Resume"}</span>
          </button>
        </div>

        {/* Tab Controls */}
        <div className="flex flex-wrap gap-2 mb-8 p-1.5 rounded-2xl bg-white/5 border border-white/10 w-fit">
          {[
            { id: "summary", label: "Executive Summary", icon: FileText },
            { id: "education", label: "Education (All Levels)", icon: GraduationCap },
            { id: "experience", label: "Internships (4 Roles)", icon: Briefcase },
            { id: "achievements", label: "Achievements & Leadership", icon: Award },
            { id: "patents", label: "Patent & Research", icon: Lightbulb },
          ].map((tab) => {
            const Icon = tab.icon;
            const isCurrent = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono transition-all ${
                  isCurrent
                    ? "bg-white text-black font-bold shadow-md"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Resume Content Sheet */}
        <div className="p-8 md:p-12 rounded-3xl bg-white/[0.02] border border-white/15 backdrop-blur-xl relative">
          <AnimatePresence mode="wait">
            {activeTab === "summary" && (
              <motion.div
                key="summary"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-8"
              >
                <div>
                  <h3 className="text-2xl font-bold text-white font-space">Nivritha Polaboina</h3>
                  <p className="text-xs font-mono text-gray-400 mt-1">
                    Full-Stack Developer & AI Systems Engineer • Patent Inventor
                  </p>
                  <p className="text-xs font-mono text-gray-400 mt-1">
                    <a 
                      href="mailto:nivritha.pola@gmail.com" 
                      onClick={(e) => {
                        e.preventDefault();
                        openEmailDraft();
                      }}
                      className="text-gray-300 underline hover:text-[#FFD700] transition-colors cursor-pointer"
                    >nivritha.pola@gmail.com</a> • +91 9550564952 • github.com/Nivritha03 • Hyderabad, India
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                  <h4 className="text-sm font-space font-bold text-white mb-2">Summary</h4>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    Computer Science undergraduate (2027) focused on full-stack development and AI-enabled applications. Experienced in building web applications with React.js, Next.js, TypeScript, Node.js, Express.js, Java, and Spring Boot; developing REST APIs; integrating databases; and working with WebSockets. Also experienced with Python-based machine learning, LLM workflows, and AI agents. Strong foundation in Data Structures and Algorithms, OOP, DBMS, Operating Systems, and Computer Networks.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5">
                    <span className="text-xs font-mono text-gray-400">Core Stack</span>
                    <p className="text-sm font-bold text-white mt-1">React, Next.js, TypeScript, Node.js, Java, Spring Boot</p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5">
                    <span className="text-xs font-mono text-gray-400">AI / Machine Learning</span>
                    <p className="text-sm font-bold text-white mt-1">Python, PyTorch, Scikit-learn, LLMs, AI Agents, SHAP/LIME</p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5">
                    <span className="text-xs font-mono text-gray-400">Education & Honors</span>
                    <p className="text-sm font-bold text-white mt-1">Anurag Univ (8.67 CGPA), 1st Place National Hackathon Winner</p>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "education" && (
              <motion.div
                key="education"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="text-lg font-bold text-white font-space">Anurag University</h4>
                      <p className="text-xs font-mono text-emerald-400 mt-0.5">B.Tech in Computer Science Engineering</p>
                    </div>
                    <div className="text-right">
                      <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono text-xs font-bold block mb-1">
                        CGPA: 8.67 / 10
                      </span>
                      <span className="text-xs font-mono text-gray-400">2023 – 2027 • Hyderabad, India</span>
                    </div>
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="text-lg font-bold text-white font-space">Trividyaa Junior College</h4>
                      <p className="text-xs font-mono text-[#FFD700] mt-0.5">Higher Secondary / Class XII, TGBIE</p>
                    </div>
                    <div className="text-right">
                      <span className="px-3 py-1 rounded-full bg-[#FFD700]/10 border border-[#FFD700]/30 text-[#FFD700] font-mono text-xs font-bold block mb-1">
                        CGPA: 9.48 / 10
                      </span>
                      <span className="text-xs font-mono text-gray-400">2021 – 2023 • Hyderabad, India</span>
                    </div>
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="text-lg font-bold text-white font-space">Amrita Vidyalayam</h4>
                      <p className="text-xs font-mono text-purple-300 mt-0.5">Secondary School / Class X, CBSE</p>
                    </div>
                    <div className="text-right">
                      <span className="px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 font-mono text-xs font-bold block mb-1">
                        89% Aggregate
                      </span>
                      <span className="text-xs font-mono text-gray-400">2011 – 2021 • Hyderabad, India</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "experience" && (
              <motion.div
                key="experience"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <div className="border-l-2 border-white/10 pl-6 space-y-8">
                  <div>
                    <div className="flex justify-between items-start">
                      <h4 className="text-lg font-bold text-white font-space">Full Stack Development Intern (MERN)</h4>
                      <span className="text-xs font-mono text-gray-400">8 Weeks</span>
                    </div>
                    <p className="text-xs font-mono text-blue-400">EduSkills Academy • Virtual</p>
                    <ul className="list-disc list-inside text-xs text-gray-300 mt-2 space-y-1">
                      <li>Developed full-stack applications using React.js, Node.js, Express.js, MongoDB, and RESTful APIs.</li>
                      <li>Built an e-commerce platform with user authentication, product management, and responsive UI using Redux Toolkit and Tailwind CSS.</li>
                    </ul>
                  </div>

                  <div>
                    <div className="flex justify-between items-start">
                      <h4 className="text-lg font-bold text-white font-space">Full Stack Intern</h4>
                      <span className="text-xs font-mono text-gray-400">Dec 2025 – Jan 2026</span>
                    </div>
                    <p className="text-xs font-mono text-cyan-400">Webstack Academy • Hyderabad, India</p>
                    <ul className="list-disc list-inside text-xs text-gray-300 mt-2 space-y-1">
                      <li>Built full-stack applications using React.js, Node.js, Express.js, and MongoDB with RESTful APIs.</li>
                      <li>Worked on frontend performance and user experience through component-level improvements and backend integration.</li>
                      <li>Developed full-stack web applications using the MERN stack and improved application performance and user experience by 20–30%.</li>
                    </ul>
                  </div>

                  <div>
                    <div className="flex justify-between items-start">
                      <h4 className="text-lg font-bold text-white font-space">Machine Learning Intern</h4>
                      <span className="text-xs font-mono text-gray-400">June – July 2025</span>
                    </div>
                    <p className="text-xs font-mono text-amber-400">Skillfied Mentor • Hyderabad, India</p>
                    <ul className="list-disc list-inside text-xs text-gray-300 mt-2 space-y-1">
                      <li>Developed Python and Scikit-learn solutions on real-world datasets using feature engineering and model evaluation.</li>
                      <li>Evaluated model performance and experimented with hyperparameter tuning to improve predictive results; achieved reported prediction-accuracy improvements of 12–18% through optimization.</li>
                    </ul>
                  </div>

                  <div>
                    <div className="flex justify-between items-start">
                      <h4 className="text-lg font-bold text-white font-space">Data Analytics Virtual Experience</h4>
                      <span className="text-xs font-mono text-gray-400">June 2025</span>
                    </div>
                    <p className="text-xs font-mono text-emerald-400">Deloitte Australia (Forage) • Virtual</p>
                    <ul className="list-disc list-inside text-xs text-gray-300 mt-2 space-y-1">
                      <li>Completed a job simulation focused on data cleaning, visualization, and business insights.</li>
                      <li>Created Tableau dashboards from Excel data and delivered 3+ actionable insights.</li>
                    </ul>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "achievements" && (
              <motion.div
                key="achievements"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-4"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10">
                    <span className="text-xs font-mono text-yellow-400 font-bold">1st Place Champion</span>
                    <h5 className="text-sm font-bold text-white mt-1">National-Level Hackathon Winner</h5>
                    <p className="text-xs text-gray-400 mt-1">Secured 1st place among 300+ participants for Qlik Cloud dashboards analyzing urban vehicle emissions.</p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10">
                    <span className="text-xs font-mono text-cyan-400 font-bold">2nd Place</span>
                    <h5 className="text-sm font-bold text-white mt-1">Ideathon Runner-Up</h5>
                    <p className="text-xs text-gray-400 mt-1">Achieved 2nd place for presenting an innovative and scalable solution to a real-world problem.</p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10">
                    <span className="text-xs font-mono text-purple-400 font-bold">Advanced Placement</span>
                    <h5 className="text-sm font-bold text-white mt-1">Hackathon Finalist (Microsoft & Adobe)</h5>
                    <p className="text-xs text-gray-400 mt-1">Reached advanced rounds in Microsoft x Reskill and Adobe India Hackathons, including Top 9 in a GenAI Hackathon.</p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10">
                    <span className="text-xs font-mono text-emerald-400 font-bold">State Level Honor</span>
                    <h5 className="text-sm font-bold text-white mt-1">OpenAI Academy x NxtWave Buildathon</h5>
                    <p className="text-xs text-gray-400 mt-1">Selected at state level for innovation and technical problem-solving.</p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10">
                    <span className="text-xs font-mono text-pink-400 font-bold">Competitive Selection</span>
                    <h5 className="text-sm font-bold text-white mt-1">Graphs Camp Selection</h5>
                    <p className="text-xs text-gray-400 mt-1">Selected among 80,000+ applicants in a competitive program led by a Codeforces Master.</p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10">
                    <span className="text-xs font-mono text-blue-400 font-bold">Leadership</span>
                    <h5 className="text-sm font-bold text-white mt-1">MALAI (VP of Public Relations)</h5>
                    <p className="text-xs text-gray-400 mt-1">Led publicity and outreach for 6+ technical events (hackathons, workshops), scaling participation to 200+ students.</p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10">
                    <span className="text-xs font-mono text-indigo-400 font-bold">Leadership</span>
                    <h5 className="text-sm font-bold text-white mt-1">ACM Student Chapter</h5>
                    <p className="text-xs text-gray-400 mt-1">Technical team member; helped organize technical events, coding sessions, and panel discussions.</p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10">
                    <span className="text-xs font-mono text-emerald-400 font-bold">Certified Score: 53%</span>
                    <h5 className="text-sm font-bold text-white mt-1">NPTEL – Machine Learning</h5>
                    <p className="text-xs text-gray-400 mt-1">Completed comprehensive Machine Learning certification curriculum.</p>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "patents" && (
              <motion.div
                key="patents"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                  <div className="flex justify-between items-start mb-2">
                    <span className="px-3 py-1 rounded-full bg-[#FFD700]/20 text-[#FFD700] border border-[#FFD700]/40 text-xs font-mono font-bold">
                      PATENT FILED
                    </span>
                    <span className="text-xs font-mono text-gray-400">{PATENT.office}</span>
                  </div>
                  <h4 className="text-xl font-bold text-white font-space mt-2">
                    AI Virtual Professor: Adaptive Teaching & Personalized Learning System
                  </h4>
                  <p className="text-xs text-gray-300 mt-3 leading-relaxed">
                    AI-powered adaptive teaching and personalized learning system engineered to dynamically analyze student comprehension bottlenecks and synthesize real-time personalized instructional curricula.
                  </p>
                  <dl className="mt-4 space-y-1.5 rounded-xl bg-white/[0.03] border border-white/10 p-4 font-mono text-xs">
                    <div className="flex flex-col sm:flex-row sm:gap-2">
                      <dt className="text-gray-500 shrink-0">Application Number:</dt>
                      <dd className="text-[#FFD700] font-semibold">{PATENT.applicationNumber}</dd>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:gap-2">
                      <dt className="text-gray-500 shrink-0">Official Title:</dt>
                      <dd className="text-gray-200">{PATENT.title}</dd>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:gap-2">
                      <dt className="text-gray-500 shrink-0">Publication Date:</dt>
                      <dd className="text-gray-200">{PATENT.publicationDate}</dd>
                    </div>
                  </dl>
                  <a
                    href={PATENT.searchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 mt-4 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gray-300 hover:text-[#FFD700] hover:border-[#FFD700]/40 hover:bg-[#FFD700]/10 transition-all duration-300 hover:scale-105 active:scale-95 font-mono text-xs cursor-pointer"
                  >
                    <span>{PATENT.searchLabel}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
