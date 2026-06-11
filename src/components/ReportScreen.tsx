import React, { useState } from "react";
import { motion } from "motion/react";
import { 
  Award, Sparkles, TrendingUp, AlertTriangle, Users, BookOpen, 
  ChevronDown, CheckSquare, Download, PlayCircle, ExternalLink, Globe, 
  ArrowRight, Compass, ShieldAlert, DollarSign, ListTodo, Star, CloudLightning, Check, Loader2, Cloud
} from "lucide-react";
import { CareerReport, RoadmapStep } from "../types";
import { generateCareerBlueprintPDF } from "../utils/pdfGenerator";

interface ReportScreenProps {
  report: CareerReport;
  studentProfile: any;
  onNextToFeedback: () => void;
  session: any;
  onAuthClick: () => void;
  isSaving: boolean;
  onSaveToProfile: () => void;
  isSaved: boolean;
}

type TabType = "overview" | "careers" | "roadmap" | "actionPlan" | "resources";

export default function ReportScreen({ 
  report, 
  studentProfile, 
  onNextToFeedback, 
  session, 
  onAuthClick, 
  isSaving, 
  onSaveToProfile, 
  isSaved 
}: ReportScreenProps) {
  const [activeTab, setActiveTab] = useState<TabType>("overview");
  const [activeTimelineStep, setActiveTimelineStep] = useState<number>(0);
  const [completedTasks, setCompletedTasks] = useState<Record<string, boolean>>({});
  const [isDownloading, setIsDownloading] = useState(false);

  // Helper to handle PDF download
  const handleDownloadPDF = () => {
    setIsDownloading(true);
    try {
      generateCareerBlueprintPDF(report, studentProfile);
    } catch (e) {
      console.error(e);
    }
    setTimeout(() => {
      setIsDownloading(false);
      onNextToFeedback();
    }, 1500);
  };

  const getDnaEmoji = (dna: string) => {
    const dLower = (dna || "").toLowerCase();
    if (dLower.includes("build")) return "🛠️";
    if (dLower.includes("creat")) return "✨";
    if (dLower.includes("lead")) return "👑";
    if (dLower.includes("strateg")) return "🧠";
    return "🚀";
  };

  // Build timeline step list dynamically
  const timelineSteps = [
    { key: "currentStage", data: report.roadmap.currentStage, icon: "📍" },
    { key: "skillDevelopment", data: report.roadmap.skillDevelopment, icon: "🧠" },
    { key: "projects", data: report.roadmap.projects, icon: "📁" },
    { key: "internships", data: report.roadmap.internships, icon: "💼" },
    { key: "educationPath", data: report.roadmap.educationPath, icon: "🎓" },
    { key: "professionalGrowth", data: report.roadmap.professionalGrowth, icon: "👔" },
    { key: "advancedOpportunities", data: report.roadmap.advancedOpportunities, icon: "🚀" }
  ];

  const handleToggleTask = (taskKey: string) => {
    setCompletedTasks(prev => ({
      ...prev,
      [taskKey]: !prev[taskKey]
    }));
  };

  const demandColors: Record<string, string> = {
    "Very High": "text-emerald-400 bg-emerald-950/40 border-emerald-800/30",
    "High": "text-teal-400 bg-teal-950/40 border-teal-800/30",
    "Medium": "text-yellow-400 bg-yellow-950/40 border-yellow-800/30",
    "Low": "text-rose-400 bg-rose-950/40 border-rose-800/30"
  };

  return (
    <div className="flex-1 flex flex-col w-full text-gray-100 relative pb-32">
      {/* Dynamic Header */}
      <div className="p-4 bg-slate-950/80 sticky top-0 z-20 backdrop-blur-md border-b border-white/5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-purple-600 to-indigo-500 flex items-center justify-center">
            <Compass className="w-4 h-4 text-white" />
          </div>
          <div>
            <h1 className="text-sm font-display font-bold leading-none">Career GPS AI</h1>
            <span className="text-[9px] font-mono text-cyan-400">YOUR REPORT IS READY</span>
          </div>
        </div>

        <button
          id="btn-download-top"
          onClick={handleDownloadPDF}
          disabled={isDownloading}
          className="text-[10px] bg-purple-600 hover:bg-purple-500 text-white font-semibold py-1.5 px-2.5 rounded-full flex items-center gap-1 transition-all"
        >
          <Download className="w-3.5 h-3.5" />
          <span>{isDownloading ? "Downloading..." : "PDF"}</span>
        </button>
      </div>

      {/* Main Container */}
      <div className="p-4 space-y-5">
        
        {/* Supabase Save Status Bar */}
        <div className="w-full">
          {session ? (
            <div className="p-3 bg-slate-900/60 border border-white/5 rounded-xl flex items-center justify-between text-xs font-sans">
              <div className="flex items-center gap-2 text-gray-300">
                <Cloud className="w-4 h-4 text-purple-400" />
                <span>
                  {isSaved ? "Saved to your Supabase profile!" : "Cloud synchronization ready"}
                </span>
              </div>
              {!isSaved && (
                <button
                  id="btn-save-roadmap-manual"
                  onClick={onSaveToProfile}
                  disabled={isSaving}
                  className="px-3 py-1 bg-purple-600 hover:bg-purple-500 text-white font-semibold text-[10px] rounded-lg flex items-center gap-1.5 transition-colors disabled:opacity-50"
                >
                  {isSaving ? (
                    <Loader2 className="w-3 h-3 animate-spin text-white" />
                  ) : (
                    <>
                      <CloudLightning className="w-3 h-3" />
                      <span>Save Now</span>
                    </>
                  )}
                </button>
              )}
            </div>
          ) : (
            <button
              id="btn-register-save-prompt"
              onClick={onAuthClick}
              className="w-full p-3 bg-gradient-to-r from-purple-950/40 via-indigo-950/30 to-slate-900/40 border border-purple-500/10 hover:border-purple-500/30 rounded-xl text-left flex items-center justify-between gap-2 cursor-pointer transition-colors"
            >
              <div className="flex items-center gap-2">
                <CloudLightning className="w-4 h-4 text-cyan-400 animate-pulse shrink-0" />
                <div className="font-sans leading-tight">
                  <span className="block text-[11px] font-bold text-white">Save Blueprint to Cloud Profile</span>
                  <span className="block text-[9px] text-gray-400">Lock in your timeline progress & previous results</span>
                </div>
              </div>
              <div className="px-2.5 py-1 bg-cyan-950 text-cyan-400 hover:text-white border border-cyan-800/30 rounded-lg text-[9px] font-mono font-bold uppercase shrink-0">
                Register
              </div>
            </button>
          )}
        </div>

        {/* HERO CARD: Career DNA */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel p-5 rounded-2xl relative overflow-hidden border border-purple-500/10 glow-primary"
        >
          <div className="absolute top-0 right-0 w-36 h-36 bg-purple-500/10 rounded-full blur-3xl -z-10" />
          
          <div className="flex items-center justify-between mb-3">
            <span className="text-[10px] font-mono uppercase bg-purple-950/55 text-purple-300 border border-purple-800/20 px-2.5 py-1 rounded-full font-bold">
              🧬 Core Career DNA
            </span>
            <span className="text-2xl select-none">{getDnaEmoji(report.careerDNA)}</span>
          </div>

          <h2 className="text-3xl font-display font-extrabold text-white tracking-tight mb-2">
            The {report.careerDNA || "Builder"}
          </h2>
          <p className="text-sm text-purple-200/90 leading-relaxed font-sans font-light">
            {report.dnaDescription}
          </p>
        </motion.div>

        {/* STATS OVERVIEW HEADER - India specific metadata */}
        <div className="grid grid-cols-2 gap-3">
          <div className="glass-panel p-3 rounded-xl border border-white/5 flex flex-col justify-between">
            <span className="text-[10px] font-mono text-gray-400 uppercase">Aggregation Demand</span>
            <div className="flex items-center gap-1.5 mt-1">
              <span className={`text-xs font-bold font-sans px-2 py-0.5 rounded border ${demandColors[report.futureDemand?.level || "Very High"]}`}>
                {report.futureDemand?.level || "Very High"}
              </span>
            </div>
          </div>

          <div className="glass-panel p-3 rounded-xl border border-white/5 flex flex-col justify-between">
            <span className="text-[10px] font-mono text-gray-400 uppercase">Age 30 CTC Projection</span>
            <span className="text-xs font-mono font-bold text-emerald-400 mt-1">
              {report.salaryProjection?.age30 || "₹35L - ₹50L PA"}
            </span>
          </div>
        </div>

        {/* TABS SELECTOR */}
        <div className="flex items-center justify-between bg-slate-900/60 p-1 rounded-xl border border-white/5 overflow-x-auto gap-0.5 select-none scrollbar-none">
          {(["overview", "careers", "roadmap", "actionPlan", "resources"] as TabType[]).map((tab) => (
            <button
              key={tab}
              id={`tab-${tab}`}
              onClick={() => setActiveTab(tab)}
              className={`text-xs capitalize font-semibold py-2 px-3 rounded-lg shrink-0 transition-all ${
                activeTab === tab
                  ? "bg-purple-600 text-white shadow-md shadow-purple-500/15"
                  : "text-gray-400 hover:text-gray-200"
              }`}
            >
              {tab === "actionPlan" ? "30-Day Plan" : tab}
            </button>
          ))}
        </div>

        {/* TAB CONTENTS CONTAINER */}
        <div className="min-h-[40vh]">

          {/* TAB 1: OVERVIEW */}
          {activeTab === "overview" && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-4"
            >
              {/* Strengths & Weaknesses Accordion Panel */}
              <div className="glass-panel p-4 rounded-xl border border-white/5 space-y-4">
                <h3 className="text-sm font-display font-bold text-white uppercase tracking-wider border-b border-white/5 pb-2 flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-purple-400" /> Intellectual Strengths
                </h3>
                <div className="grid grid-cols-1 gap-2">
                  {report.personalityInsights?.strengths?.map((strength, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs">
                      <span className="text-purple-400 font-bold font-mono mt-0.5">0{idx+1}.</span>
                      <span className="text-gray-300 leading-relaxed font-sans">{strength}</span>
                    </div>
                  ))}
                </div>

                <h3 className="text-sm font-display font-bold text-white uppercase tracking-wider border-b border-white/5 pt-2 pb-2 flex items-center gap-1.5">
                  <ShieldAlert className="w-4 h-4 text-pink-400" /> Areas of Development
                </h3>
                <div className="grid grid-cols-1 gap-2">
                  {report.personalityInsights?.weaknesses?.map((weakness, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs">
                      <span className="text-pink-400 font-bold font-mono mt-0.5">0{idx+1}.</span>
                      <span className="text-gray-300 leading-relaxed font-sans">{weakness}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Operating Vibe / Personality styles */}
              <div className="glass-panel p-4 rounded-xl border border-white/5 space-y-3 font-sans">
                <h3 className="text-sm font-display font-medium text-white uppercase tracking-wider mb-2">
                  Operating Style Blueprint
                </h3>
                
                <div className="space-y-2.5 text-xs">
                  <div className="flex justify-between items-start gap-4">
                    <span className="text-gray-400">Learning Method:</span>
                    <span className="text-right text-gray-200 font-semibold">{report.personalityInsights?.learningStyle}</span>
                  </div>
                  <div className="flex justify-between items-start gap-4">
                    <span className="text-gray-400">Workspace Vibe:</span>
                    <span className="text-right text-gray-200 font-semibold">{report.personalityInsights?.workStyle}</span>
                  </div>
                  <div className="flex justify-between items-start gap-4">
                    <span className="text-gray-400">Communication Mode:</span>
                    <span className="text-right text-gray-200 font-semibold">{report.personalityInsights?.communicationStyle}</span>
                  </div>
                </div>
              </div>

              {/* Aggregated Future Demand */}
              <div className="glass-panel p-4 rounded-xl border border-white/5 text-xs space-y-2 font-sans">
                <h3 className="text-sm font-display font-semibold text-white uppercase flex items-center gap-1.5">
                  <TrendingUp className="w-4 h-4 text-emerald-400" /> Sector Outlook Analysis
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  {report.futureDemand?.explanation}
                </p>
              </div>
            </motion.div>
          )}

          {/* TAB 2: CAREERS RECOMMENDATIONS */}
          {activeTab === "careers" && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-4"
            >
              {/* CAREERS LOOP */}
              {report.careers?.map((career, idx) => (
                <div 
                  key={idx} 
                  className="glass-panel p-4 rounded-xl border border-white/5 relative overflow-hidden flex flex-col justify-between"
                >
                  <div className="flex justify-between items-start gap-3 mb-2">
                    <div>
                      <span className="text-[9px] font-mono text-cyan-400 tracking-widest uppercase block font-semibold mb-1">
                        RECOMMENDATION #0{idx+1}
                      </span>
                      <h4 className="text-base font-display font-bold text-white mb-1">
                        {career.name}
                      </h4>
                    </div>

                    {/* Match Circle */}
                    <div className="w-10 h-10 rounded-full bg-slate-900 border border-purple-500/20 flex flex-col items-center justify-center relative shrink-0">
                      <span className="text-[10px] font-mono font-bold text-purple-400 leading-none">
                        {career.matchPercentage}%
                      </span>
                      <span className="text-[6px] font-mono uppercase text-gray-400 mt-0.5 leading-none">
                        FIT
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-gray-300 leading-relaxed font-sans mb-3.5">
                    {career.whyItFits}
                  </p>

                  {/* Career tags row */}
                  <div className="grid grid-cols-3 gap-2 text-[9px] font-sans">
                    <div className="bg-slate-900 px-2 py-1.5 rounded border border-white/5">
                      <span className="block text-gray-400 mb-0.5">Sector Demand</span>
                      <span className="font-bold text-teal-400 block">{career.futureDemand}</span>
                    </div>

                    <div className="bg-slate-900 px-2 py-1.5 rounded border border-white/5">
                      <span className="block text-gray-400 mb-0.5">Automation Risk</span>
                      <span className="font-bold text-pink-400 block">{career.aiAutomationRisk}</span>
                    </div>

                    <div className="bg-slate-900 px-2 py-1.5 rounded border border-white/5 overflow-hidden">
                      <span className="block text-gray-400 mb-0.5">Growth Scope</span>
                      <span className="font-bold text-purple-400 block truncate">{career.growthPotential}</span>
                    </div>
                  </div>
                </div>
              ))}

              {/* Salary Projection Block visual */}
              <div className="glass-panel p-4 rounded-xl border border-white/10 space-y-4">
                <h3 className="text-sm font-display font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                  <DollarSign className="w-4 h-4 text-emerald-400" /> Career CTC Growth Trajectory (LPA)
                </h3>
                
                {/* Custom Graph Progress representation */}
                <div className="space-y-4 pt-2 font-sans">
                  <div>
                    <div className="flex justify-between text-xs text-gray-400 mb-1">
                      <span>Age 21 (Fresh Out of College)</span>
                      <span className="font-bold font-mono text-white">{report.salaryProjection?.age21}</span>
                    </div>
                    <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden">
                      <div className="h-full bg-indigo-500 rounded-full w-[25%]" />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs text-gray-400 mb-1">
                      <span>Age 25 (Early Professional Growth)</span>
                      <span className="font-bold font-mono text-white">{report.salaryProjection?.age25}</span>
                    </div>
                    <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden">
                      <div className="h-full bg-purple-500 rounded-full w-[55%]" />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs text-gray-400 mb-1">
                      <span>Age 30 (Senior Leadership / Scaled Venturing)</span>
                      <span className="font-bold font-mono text-emerald-400">{report.salaryProjection?.age30}</span>
                    </div>
                    <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-purple-500 to-emerald-400 rounded-full w-[95%]" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 3: CAREER ROADMAP VERTICAL INTERACTIVE TIMELINE */}
          {activeTab === "roadmap" && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-4 pt-2"
            >
              <p className="text-xs text-purple-300 font-sans text-center mb-2">
                👇 Tap any milestone to expand critical advice & target highlights!
              </p>

              <div className="relative pl-6 space-y-4 border-l-2 border-purple-500/20 ml-3">
                {timelineSteps.map((step, idx) => {
                  if (!step.data) return null;
                  const isExpanded = activeTimelineStep === idx;
                  
                  return (
                    <div key={idx} className="relative select-none text-left">
                      {/* Interactive dot */}
                      <button
                        id={`timeline-dot-${idx}`}
                        onClick={() => setActiveTimelineStep(idx)}
                        className={`absolute -left-[30px] top-1 w-6 h-6 rounded-full border flex items-center justify-center text-xs transition-all ${
                          isExpanded 
                            ? "bg-purple-600 border-purple-400 ring-4 ring-purple-500/20 text-white scale-110" 
                            : "bg-slate-900 border-white/10 text-gray-300 hover:border-slate-700"
                        }`}
                      >
                        {step.icon}
                      </button>

                      {/* Header Box */}
                      <button
                        id={`timeline-header-${idx}`}
                        onClick={() => setActiveTimelineStep(idx)}
                        className="w-full text-left focus:outline-none"
                      >
                        <span className="text-[9px] font-mono text-cyan-400 tracking-wider uppercase block select-none">
                          {step.data.stage}
                        </span>
                        <h4 className={`text-sm font-display font-bold transition-colors ${isExpanded ? "text-purple-300" : "text-white"}`}>
                          {step.data.title}
                        </h4>
                      </button>

                      {/* Expandable Body */}
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          transition={{ duration: 0.2 }}
                          className="mt-2 text-xs bg-slate-950/70 p-3 rounded-lg border border-white/5 space-y-2 font-sans"
                        >
                          <p className="text-gray-300 leading-relaxed font-light">
                            {step.data.description}
                          </p>

                          <div className="pt-2 border-t border-white/5">
                            <span className="text-[10px] uppercase font-mono font-bold text-gray-400 block mb-1.5 text-purple-400">
                              🏆 Target Milestones
                            </span>
                            <ul className="space-y-1">
                              {step.data.milestones?.map((milestone, mIdx) => (
                                <li key={mIdx} className="flex gap-2 items-start text-xs text-gray-300">
                                  <span className="text-purple-400 font-bold font-mono">✓</span>
                                  <span>{milestone}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </motion.div>
                      )}
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* TAB 4: 30-DAY PLAN CHECKLIST */}
          {activeTab === "actionPlan" && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-4"
            >
              {/* Checklist Cards with functional triggers */}
              <div className="glass-panel p-4 rounded-xl border border-white/5 space-y-4">
                <h3 className="text-sm font-display font-bold text-white uppercase tracking-wider flex items-center gap-1.5 border-b border-white/5 pb-2">
                  <ListTodo className="w-4 h-4 text-pink-400" /> Immediate Checklist (First 5 Days)
                </h3>
                
                <div className="space-y-2.5 font-sans">
                  {report.actionPlan?.immediateActions?.map((action, mIdx) => {
                    const key = `immediate-${mIdx}`;
                    const done = !!completedTasks[key];
                    return (
                      <button
                        key={mIdx}
                        id={`task-btn-${key}`}
                        onClick={() => handleToggleTask(key)}
                        className={`w-full text-left p-2.5 rounded-lg border flex items-start gap-2.5 text-xs transition-colors ${
                          done 
                            ? "bg-slate-950/40 border-emerald-500/30 text-gray-400 line-through" 
                            : "bg-slate-900/40 border-white/5 hover:border-slate-800 text-gray-200"
                        }`}
                      >
                        <CheckSquare className={`w-4.5 h-4.5 shrink-0 mt-0.5 ${done ? "text-emerald-400" : "text-gray-500"}`} />
                        <span className="leading-relaxed">{action}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Skill Target Lists, Learning recommendations */}
              <div className="glass-panel p-4 rounded-xl border border-white/5 space-y-3 font-sans">
                <h3 className="text-xs uppercase font-mono font-bold text-cyan-400 tracking-wider">
                  📖 Recommended Skill-building targets
                </h3>
                <ul className="space-y-2 text-xs">
                  {report.actionPlan?.skillBuildingActivities?.map((item, idx) => (
                    <li key={idx} className="flex gap-2 items-start">
                      <span className="text-cyan-400 font-bold">•</span>
                      <span className="text-gray-300 leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>

                <h3 className="text-xs uppercase font-mono font-bold text-purple-400 tracking-wider pt-2">
                  💡 High-Yield Interactive Exercises
                </h3>
                <ul className="space-y-2 text-xs">
                  {report.actionPlan?.practicalTasks?.map((item, idx) => (
                    <li key={idx} className="flex gap-2 items-start">
                      <span className="text-purple-400 font-bold">•</span>
                      <span className="text-gray-300 leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}

          {/* TAB 5: RESOURCES LINK DIRECTORY */}
          {activeTab === "resources" && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-4"
            >
              {[
                { title: "📚 Recommended Reading & Books", data: report.resources?.books },
                { title: "🎥 Highly Useful YouTube Hubs", data: report.resources?.youtube },
                { title: "🌐 Primary Websites & Directories", data: report.resources?.websites },
                { title: "🛠️ Practical Productivity & Coding Tools", data: report.resources?.tools },
                { title: "🤝 Communities & Network Platforms", data: report.resources?.communities }
              ].map((group, idx) => {
                if (!group.data || group.data.length === 0) return null;
                return (
                  <div key={idx} className="glass-panel p-4 rounded-xl border border-white/5 space-y-3 font-sans">
                    <h3 className="text-xs uppercase font-mono font-bold text-purple-400 tracking-wider">
                      {group.title}
                    </h3>
                    
                    <div className="space-y-3">
                      {group.data.slice(0, 2).map((item, itemIdx) => (
                        <div 
                          key={itemIdx} 
                          className="bg-slate-950/60 p-2.5 rounded-lg border border-white/5 flex flex-col justify-between"
                        >
                          <div className="flex items-center gap-1.5 mb-1 text-xs font-semibold text-white">
                            <BookOpen className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                            <span>{item.name}</span>
                          </div>
                          <p className="text-[11px] text-gray-400 leading-normal">
                            {item.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </motion.div>
          )}

        </div>

      </div>

      {/* Floating Action Button Bar at bottom of screen */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-[#0b0f19] border-t border-white/5 max-w-md mx-auto z-30 flex items-center gap-3">
        <button
          id="btn-download-blueprint"
          onClick={handleDownloadPDF}
          disabled={isDownloading}
          className="flex-grow py-4 px-3 rounded-2xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white font-bold flex items-center justify-center gap-2 transition-all shadow-lg active:scale-95 text-sm shrink-0"
        >
          <Download className="w-5 h-5 shrink-0" />
          <span>{isDownloading ? "Generating PDF..." : "Download Career Blueprint"}</span>
        </button>

        <button
          id="btn-submit-report-step"
          onClick={onNextToFeedback}
          className="p-4 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-gray-300 hover:text-white flex items-center justify-center transition-colors active:scale-95 shrink-0"
          title="Continue to feedback"
        >
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
