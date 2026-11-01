"use client";

import { motion } from "framer-motion";
import { FEATURED_TECH_STACK, SKILLS } from "@/constants/skills";
import { InteractiveSkillConstellation } from "@/components/ui/InteractiveSkillConstellation";

export function Skills() {
  return (
    <section id="skills" className="relative w-full py-32 bg-black overflow-hidden border-t border-white/5">
      {/* Background Particles/Grid */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]">
        <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-[#FFD700] opacity-10 blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4">
        
        <motion.div 
          className="mb-20 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6 font-space">Technical Arsenal</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#FFD700] to-[#F59E0B] mx-auto rounded-full" />
        </motion.div>

        {/* Featured Tech Stack Infinite Marquee */}
        <div className="relative flex overflow-x-hidden w-full mb-16 group">
          <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-black to-transparent z-10" />
          <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-black to-transparent z-10" />
          
          <motion.div 
            className="flex gap-8 whitespace-nowrap py-4"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ ease: "linear", duration: 30, repeat: Infinity }}
          >
            {[...FEATURED_TECH_STACK, ...FEATURED_TECH_STACK].map((tech, i) => (
              <div 
                key={i} 
                className="flex items-center justify-center px-8 py-4 rounded-xl border border-white/10 bg-[#111111] text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-gray-500 hover:from-[#FFD700] hover:to-[#F59E0B] transition-colors duration-500 cursor-default shadow-[0_0_20px_rgba(255,215,0,0.05)]"
              >
                {tech}
              </div>
            ))}
          </motion.div>
        </div>

        {/* Interactive Neural Constellation Graph */}
        <div className="mb-20">
          <InteractiveSkillConstellation />
        </div>

        {/* True Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 auto-rows-[250px]">
          
          {/* Main AI & Agents Tile - Spans 2x2 on desktop */}
          <motion.div 
            className="col-span-1 md:col-span-2 lg:col-span-2 md:row-span-2 relative p-6 md:p-8 rounded-3xl border border-white/10 bg-[#111111] hover:border-[#FFD700]/50 transition-all duration-500 overflow-hidden group flex flex-col justify-between"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-gradient-to-bl from-[#FFD700]/20 to-transparent rounded-full blur-3xl group-hover:scale-110 transition-transform duration-700" />
            
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FFD700] animate-pulse" />
                <span className="text-xs font-mono uppercase tracking-widest text-amber-400">Core Specialty</span>
              </div>
              <h3 className="relative z-10 text-3xl font-bold text-white mb-2 font-space">AI, Multi-Agent & LLMs</h3>
              <p className="text-gray-400 mb-6 max-w-sm text-sm">Autonomous agents, Gemini multimodal APIs, RAG, and fine-tuned predictive pipelines.</p>
            </div>
            
            <div className="relative z-10 flex flex-wrap gap-2.5">
              {SKILLS.find(s => s.category.includes("AI, GenAI"))?.items.map((item, i) => (
                <span key={i} className="px-3 py-1.5 bg-black/60 border border-white/10 rounded-lg text-xs md:text-sm text-[#FFD700] backdrop-blur-md hover:border-[#FFD700]/40 transition-colors">
                  {item}
                </span>
              ))}
            </div>

            {/* Decorative background grid/animation */}
            <div className="absolute bottom-[-10%] right-[-10%] w-[80%] h-[60%] opacity-30 group-hover:opacity-60 transition-opacity duration-500 pointer-events-none">
                <svg className="w-full h-full text-[#FFD700]" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.5">
                  <motion.path 
                    d="M 0,50 Q 25,20 50,50 T 100,50" 
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  />
                  <motion.path 
                    d="M 0,60 Q 30,10 60,60 T 100,60" 
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
                    strokeDasharray="4 4"
                  />
                </svg>
            </div>
          </motion.div>

          {/* Languages Tile */}
          <motion.div 
            className="col-span-1 md:col-span-1 lg:col-span-2 row-span-1 relative p-8 rounded-3xl border border-white/10 bg-gradient-to-br from-[#111111] to-black hover:border-white/30 transition-all duration-500 overflow-hidden group flex flex-col justify-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h3 className="text-xl font-bold text-white mb-4 font-space flex items-center gap-2">
              <span className="text-[#F59E0B]">&lt;/&gt;</span> Programming Languages
            </h3>
            <div className="flex flex-wrap gap-2">
              {SKILLS.find(s => s.category === "Languages")?.items.map((item, i) => (
                <span key={i} className="px-3 py-1.5 bg-white/5 rounded-md text-xs font-mono text-gray-200 border border-white/5 group-hover:border-white/20 transition-colors">
                  {item}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Machine Learning & Deep Learning Tile */}
          <motion.div 
            className="col-span-1 md:col-span-2 lg:col-span-1 row-span-1 relative p-8 rounded-3xl border border-white/10 bg-[#111111] hover:border-[#FFD700]/30 transition-all duration-500 overflow-hidden group flex flex-col justify-between"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="text-xl font-bold text-white mb-2 font-space">ML & Deep Learning</h3>
            <div className="flex flex-wrap gap-1.5">
              {SKILLS.find(s => s.category.includes("Machine Learning"))?.items.slice(0, 7).map((item, i) => (
                <span key={i} className="px-2.5 py-1 bg-white/5 rounded text-[11px] font-mono text-amber-300 border border-white/5">
                  {item}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Full Stack & Distributed Systems Tile */}
          <motion.div 
            className="col-span-1 md:col-span-1 lg:col-span-1 row-span-1 relative p-8 rounded-3xl border border-white/10 bg-[#111111] hover:border-[#F59E0B]/30 transition-all duration-500 overflow-hidden group flex flex-col justify-between"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h3 className="text-xl font-bold text-white mb-2 font-space">Full Stack Systems</h3>
            <div className="flex flex-wrap gap-1.5">
              {SKILLS.find(s => s.category.includes("Full Stack"))?.items.slice(0, 7).map((item, i) => (
                <span key={i} className="px-2.5 py-1 bg-white/5 rounded text-[11px] font-mono text-cyan-300 border border-white/5">
                  {item}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Cloud, DevOps & Automation Tile */}
          <motion.div 
            className="col-span-1 md:col-span-3 lg:col-span-2 row-span-1 relative p-8 rounded-3xl border border-white/10 bg-[#111111] hover:border-[#FFD700]/30 transition-all duration-500 overflow-hidden group flex flex-col justify-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <h3 className="text-xl font-bold text-white mb-3 font-space">Cloud, DevOps & Automation</h3>
            <div className="flex flex-wrap gap-2">
              {SKILLS.find(s => s.category.includes("Cloud, DevOps"))?.items.map((item, i) => (
                <span key={i} className="px-3 py-1 bg-white/5 border border-white/10 rounded-md text-xs text-[#F59E0B] font-mono group-hover:border-[#F59E0B]/30 transition-colors">
                  {item}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Data Engineering & Databases Tile */}
          <motion.div 
            className="col-span-1 md:col-span-3 lg:col-span-2 row-span-1 relative p-8 rounded-3xl border border-white/10 bg-gradient-to-tr from-black to-[#111111] hover:border-white/30 transition-all duration-500 overflow-hidden group flex flex-col justify-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
          >
            <h3 className="text-xl font-bold text-white mb-3 font-space">Data Engineering & Analytics</h3>
            <div className="flex flex-wrap gap-2">
              {SKILLS.find(s => s.category.includes("Data Engineering"))?.items.map((item, i) => (
                <span key={i} className="px-3 py-1 bg-white/10 rounded-full text-xs text-gray-200 font-mono border border-white/5 group-hover:border-white/20 transition-colors">
                  {item}
                </span>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
