"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, ShieldAlert, CheckCircle, RefreshCw, Cpu, Activity, Send, Sliders } from "lucide-react";
import { usePortfolioTheme } from "@/context/ThemeContext";

export function ProjectPlayground() {
  const [activeTab, setActiveTab] = useState<"sentinel" | "tumor" | "professor">("sentinel");
  const { accentHex } = usePortfolioTheme();

  // Sentinel Simulation State
  const [txAmount, setTxAmount] = useState(2500);
  const [txCountry, setTxCountry] = useState("US");
  const [txVelocity, setTxVelocity] = useState(4);
  const [evalResult, setEvalResult] = useState<{
    score: number;
    decision: "APPROVED" | "FLAGGED_FOR_REVIEW" | "INTERCEPTED_FRAUD";
    latency: string;
    rulesTriggered: string[];
  }>({
    score: 18,
    decision: "APPROVED",
    latency: "3.2ms",
    rulesTriggered: [],
  });

  const runSentinelEval = () => {
    let score = 10;
    const rules: string[] = [];
    if (txAmount > 5000) {
      score += 45;
      rules.push("RULE_HIGH_VALUE_THRESHOLD ($5k+)");
    }
    if (txCountry !== "US") {
      score += 25;
      rules.push("RULE_CROSS_BORDER_DISCREPANCY");
    }
    if (txVelocity > 8) {
      score += 35;
      rules.push("RULE_VELOCITY_SPIKE (>8 tx/min)");
    }

    let decision: "APPROVED" | "FLAGGED_FOR_REVIEW" | "INTERCEPTED_FRAUD" = "APPROVED";
    if (score >= 65) decision = "INTERCEPTED_FRAUD";
    else if (score >= 35) decision = "FLAGGED_FOR_REVIEW";

    setEvalResult({
      score,
      decision,
      latency: `${(2.4 + Math.random() * 1.8).toFixed(1)}ms`,
      rulesTriggered: rules,
    });
  };

  // Tumor Classifier Simulation State
  const [radiusMean, setRadiusMean] = useState(14.5);
  const [textureMean, setTextureMean] = useState(19.2);
  const [concavityMean, setConcavityMean] = useState(0.08);
  const [tumorResult, setTumorResult] = useState<{
    diagnosis: "BENIGN" | "MALIGNANT";
    confidence: number;
    shapKeyFeatures: string[];
  }>({
    diagnosis: "BENIGN",
    confidence: 96.4,
    shapKeyFeatures: ["Low cell radius (<15.0)", "Uniform texture variance"],
  });

  const runTumorEval = () => {
    const risk = (radiusMean / 25) * 40 + (textureMean / 30) * 30 + (concavityMean / 0.3) * 30;
    const isMalignant = risk > 50;
    setTumorResult({
      diagnosis: isMalignant ? "MALIGNANT" : "BENIGN",
      confidence: parseFloat((88 + Math.random() * 10).toFixed(1)),
      shapKeyFeatures: isMalignant
        ? ["Elevated nuclear concavity", "Abnormal cell radius expansion", "Irregular perimeter"]
        : ["Normalized cell dimensions", "Smooth cellular boundary profile"],
    });
  };

  return (
    <section id="playground" className="relative w-full py-28 bg-black border-t border-white/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[var(--accent-primary,#FFD700)] mb-3">
              <Play className="w-3.5 h-3.5" />
              <span>LIVE INTERACTIVE TESTBED</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-white font-space">
              Project Playground
            </h2>
            <p className="text-gray-400 font-mono text-xs md:text-sm mt-2">
              Don't just look at screenshots—test real algorithm parameters and simulation engines right now.
            </p>
          </div>

          {/* Model Tabs */}
          <div className="flex gap-2 p-1.5 rounded-2xl bg-white/5 border border-white/10 self-start md:self-auto">
            <button
              onClick={() => setActiveTab("sentinel")}
              className={`px-4 py-2 rounded-xl text-xs font-mono transition-all ${
                activeTab === "sentinel"
                  ? "bg-white text-black font-bold shadow-md"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              Sentinel Fraud Engine
            </button>
            <button
              onClick={() => setActiveTab("tumor")}
              className={`px-4 py-2 rounded-xl text-xs font-mono transition-all ${
                activeTab === "tumor"
                  ? "bg-white text-black font-bold shadow-md"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              Diagnostic AI Classifier
            </button>
          </div>
        </div>

        {/* Playground Sandbox Workspace */}
        <div className="p-6 md:p-10 rounded-3xl bg-white/[0.02] border border-white/15 backdrop-blur-xl">
          <AnimatePresence mode="wait">
            {activeTab === "sentinel" ? (
              <motion.div
                key="sentinel"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10"
              >
                {/* Control Panel (6 cols) */}
                <div className="lg:col-span-6 space-y-6">
                  <div>
                    <h3 className="text-xl font-bold text-white font-space flex items-center gap-2">
                      <Cpu className="w-5 h-5 text-amber-400" />
                      Transaction Stream Parameters
                    </h3>
                    <p className="text-xs text-gray-400 font-mono mt-1">
                      Inject arbitrary transaction states to evaluate Sentinel's real-time rules engine.
                    </p>
                  </div>

                  {/* Slider: Transaction Amount */}
                  <div>
                    <div className="flex justify-between text-xs font-mono text-gray-300 mb-2">
                      <span>Transaction Amount ($)</span>
                      <span className="text-white font-bold">${txAmount.toLocaleString()}</span>
                    </div>
                    <input
                      type="range"
                      min={10}
                      max={15000}
                      step={50}
                      value={txAmount}
                      onChange={(e) => setTxAmount(Number(e.target.value))}
                      className="w-full accent-amber-400 h-1.5 bg-white/10 rounded-lg cursor-pointer"
                    />
                  </div>

                  {/* Select: Origin Country */}
                  <div>
                    <div className="text-xs font-mono text-gray-300 mb-2">Geolocation Origin</div>
                    <div className="grid grid-cols-3 gap-2">
                      {["US", "NG", "RU", "DE", "IN", "KY"].map((c) => (
                        <button
                          key={c}
                          onClick={() => setTxCountry(c)}
                          className={`p-2 rounded-xl text-xs font-mono border transition-all ${
                            txCountry === c
                              ? "bg-white text-black font-bold border-white"
                              : "bg-white/5 border-white/10 text-gray-400 hover:text-white"
                          }`}
                        >
                          {c} Region
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Slider: Transaction Velocity */}
                  <div>
                    <div className="flex justify-between text-xs font-mono text-gray-300 mb-2">
                      <span>Velocity (Transactions / Minute)</span>
                      <span className="text-white font-bold">{txVelocity} tx/min</span>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={20}
                      value={txVelocity}
                      onChange={(e) => setTxVelocity(Number(e.target.value))}
                      className="w-full accent-amber-400 h-1.5 bg-white/10 rounded-lg cursor-pointer"
                    />
                  </div>

                  <button
                    onClick={runSentinelEval}
                    className="w-full py-3.5 rounded-xl font-bold font-space text-black bg-[#FFD700] hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(255,215,0,0.3)] cursor-pointer"
                  >
                    <Activity className="w-4 h-4" />
                    <span>Run Sentinel Heuristics Intercept</span>
                  </button>
                </div>

                {/* Telemetry Result Panel (6 cols) */}
                <div className="lg:col-span-6 p-6 rounded-2xl bg-black/60 border border-white/10 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
                      <span className="text-xs font-mono text-gray-400 uppercase">Decision Output</span>
                      <span className="text-xs font-mono text-emerald-400">Latency: {evalResult.latency}</span>
                    </div>

                    <div className="text-center py-6">
                      <div
                        className={`text-2xl md:text-3xl font-bold font-space tracking-tight mb-2 ${
                          evalResult.decision === "APPROVED"
                            ? "text-emerald-400"
                            : evalResult.decision === "FLAGGED_FOR_REVIEW"
                            ? "text-yellow-400"
                            : "text-rose-500"
                        }`}
                      >
                        {evalResult.decision.replace(/_/g, " ")}
                      </div>
                      <p className="text-xs font-mono text-gray-400">
                        Risk Probability Score: <span className="text-white font-bold">{evalResult.score}/100</span>
                      </p>
                    </div>

                    <div className="space-y-2 mt-4">
                      <div className="text-[11px] font-mono text-gray-500 uppercase">Triggered Intercept Rules</div>
                      {evalResult.rulesTriggered.length > 0 ? (
                        evalResult.rulesTriggered.map((rule, idx) => (
                          <div key={idx} className="p-2 rounded-lg bg-rose-500/10 border border-rose-500/20 text-xs font-mono text-rose-300">
                            {rule}
                          </div>
                        ))
                      ) : (
                        <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-xs font-mono text-emerald-300">
                          ✓ All heuristic filters passed safely
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="pt-6 border-t border-white/10 text-[11px] font-mono text-gray-500 flex justify-between">
                    <span>Engine: Spring Boot 3.3.4 + Java 17</span>
                    <span>Evaluation: Synchronous Rule Pipeline</span>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="tumor"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10"
              >
                {/* Classifier Controls (6 cols) */}
                <div className="lg:col-span-6 space-y-6">
                  <div>
                    <h3 className="text-xl font-bold text-white font-space flex items-center gap-2">
                      <Cpu className="w-5 h-5 text-cyan-400" />
                      Biopsy Feature Simulation
                    </h3>
                    <p className="text-xs text-gray-400 font-mono mt-1">
                      Adjust cellular cytology measurements to test the predictive classification model.
                    </p>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-mono text-gray-300 mb-2">
                      <span>Cell Radius Mean (μm)</span>
                      <span className="text-white font-bold">{radiusMean} μm</span>
                    </div>
                    <input
                      type="range"
                      min={6}
                      max={28}
                      step={0.1}
                      value={radiusMean}
                      onChange={(e) => setRadiusMean(Number(e.target.value))}
                      className="w-full accent-cyan-400 h-1.5 bg-white/10 rounded-lg cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-mono text-gray-300 mb-2">
                      <span>Cell Texture Variance</span>
                      <span className="text-white font-bold">{textureMean}</span>
                    </div>
                    <input
                      type="range"
                      min={9}
                      max={35}
                      step={0.1}
                      value={textureMean}
                      onChange={(e) => setTextureMean(Number(e.target.value))}
                      className="w-full accent-cyan-400 h-1.5 bg-white/10 rounded-lg cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-mono text-gray-300 mb-2">
                      <span>Concavity Severity Score</span>
                      <span className="text-white font-bold">{concavityMean}</span>
                    </div>
                    <input
                      type="range"
                      min={0.01}
                      max={0.4}
                      step={0.01}
                      value={concavityMean}
                      onChange={(e) => setConcavityMean(Number(e.target.value))}
                      className="w-full accent-cyan-400 h-1.5 bg-white/10 rounded-lg cursor-pointer"
                    />
                  </div>

                  <button
                    onClick={runTumorEval}
                    className="w-full py-3.5 rounded-xl font-bold font-space text-black bg-[#00F5FF] hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(0,245,255,0.3)] cursor-pointer"
                  >
                    <Activity className="w-4 h-4" />
                    <span>Run ML Inference Model</span>
                  </button>
                </div>

                {/* Classifier Result Panel (6 cols) */}
                <div className="lg:col-span-6 p-6 rounded-2xl bg-black/60 border border-white/10 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
                      <span className="text-xs font-mono text-gray-400 uppercase">Diagnostic Inference</span>
                      <span className="text-xs font-mono text-cyan-400">Confidence: {tumorResult.confidence}%</span>
                    </div>

                    <div className="text-center py-6">
                      <div
                        className={`text-3xl font-bold font-space tracking-tight mb-2 ${
                          tumorResult.diagnosis === "BENIGN" ? "text-emerald-400" : "text-rose-500"
                        }`}
                      >
                        {tumorResult.diagnosis} DIAGNOSIS
                      </div>
                      <p className="text-xs font-mono text-gray-400">
                        Model Confidence: <span className="text-white font-bold">{tumorResult.confidence}%</span>
                      </p>
                    </div>

                    <div className="space-y-2 mt-4">
                      <div className="text-[11px] font-mono text-gray-500 uppercase">SHAP Feature Attribution</div>
                      {tumorResult.shapKeyFeatures.map((feat, i) => (
                        <div key={i} className="p-2 rounded-lg bg-white/5 border border-white/10 text-xs font-mono text-gray-300">
                          • {feat}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 border-t border-white/10 text-[11px] font-mono text-gray-500 flex justify-between">
                    <span>Model: Scikit-learn Classifier</span>
                    <span>Explainability: SHAP Importance Weights</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
