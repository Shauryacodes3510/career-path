import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { Compass, Sparkles, ArrowRight, GraduationCap, TrendingUp, Cpu, LogIn, LogOut, User, Link, Calendar, FileText, Lock } from "lucide-react";

interface LandingPageProps {
  onStart: () => void;
  session: any;
  onAuthClick: () => void;
  onSignOut: () => void;
  savedRoadmaps: any[];
  onSelectSavedRoadmap: (roadmap: any) => void;
  loadingHistory: boolean;
}

export default function LandingPage({
  onStart,
  session,
  onAuthClick,
  onSignOut,
  savedRoadmaps,
  onSelectSavedRoadmap,
  loadingHistory,
}: LandingPageProps) {
  return (
    <div className="flex-1 flex flex-col justify-between w-full p-4 sm:p-6 text-center relative">
      
      {/* Top Header / Account Profile Status Bar */}
      <div className="w-full pt-2 flex items-center justify-between gap-4 z-10">
        <div className="flex items-center gap-1.5 text-left">
          <Compass className="w-5 h-5 text-purple-400" />
          <span className="text-[11px] font-mono tracking-wider font-extrabold text-white">
            CAREER GPS
          </span>
        </div>

        <AnimatePresence mode="wait">
          {session ? (
            <motion.div 
              key="logged-in"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              className="flex items-center gap-2 bg-slate-900/60 border border-purple-500/10 px-2.5 py-1.5 rounded-xl text-left"
            >
              <div className="max-w-[100px] sm:max-w-[140px] truncate">
                <span className="block text-[8px] font-mono text-gray-400 leading-none">Logged In</span>
                <span className="text-[10px] text-purple-300 font-semibold truncate block leading-tight">
                  {session.user?.email}
                </span>
              </div>
              <button 
                id="btn-profile-signout"
                onClick={onSignOut}
                title="Log Out"
                className="p-1.5 rounded-lg hover:bg-rose-950/40 text-rose-400 hover:text-rose-300 transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          ) : (
            <motion.button
              key="sign-in-btn"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              id="btn-nav-auth"
              onClick={onAuthClick}
              className="flex items-center gap-1.5 bg-purple-950/40 border border-purple-800/30 hover:border-purple-500/50 hover:bg-purple-900/40 px-3 py-1.5 rounded-xl transition-all font-mono text-[9px] text-cyan-400 font-semibold uppercase active:scale-95"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Auth Portal</span>
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Main Pitch */}
      <div className="my-auto py-6 w-full">
        <motion.div 
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center mb-4"
        >
          <span className="text-[10px] font-mono font-bold tracking-widest text-cyan-400 uppercase bg-cyan-950/40 px-3.5 py-1.5 rounded-full border border-cyan-800/30 mb-4 inline-block">
            🇮🇳 India's Smartest Student Planner
          </span>

          <h1 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight text-white mb-3 leading-tight">
            Discover Your <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">Career Path</span> in 3 Minutes
          </h1>

          <p className="text-gray-300 text-xs sm:text-sm leading-relaxed max-w-sm mx-auto">
            Answer a few quick questions and get a personalized AI career blueprint, detailed roadmap timeline, and actionable weekly target checklists.
          </p>
        </motion.div>

        {/* Dynamic DB Saved Roadmaps List when logged in */}
        {session && (
          <div className="mb-6 w-full text-left font-sans animate-fade-in">
            <div className="flex items-center justify-between mb-3 border-b border-slate-800 pb-1.5">
              <span className="text-[10px] font-mono font-bold tracking-wider text-purple-400 uppercase flex items-center gap-1">
                <FileText className="w-3.5 h-3.5" />
                Previous Roadmaps ({savedRoadmaps.length})
              </span>
              {loadingHistory && <span className="text-[9px] font-mono text-gray-500 animate-pulse">Syncing...</span>}
            </div>

            {loadingHistory ? (
              <div className="space-y-2">
                {[1, 2].map((i) => (
                  <div key={i} className="h-14 bg-slate-900/40 border border-white/5 rounded-xl animate-pulse" />
                ))}
              </div>
            ) : savedRoadmaps.length > 0 ? (
              <div className="space-y-2 max-h-[160px] overflow-y-auto pr-1 select-none">
                {savedRoadmaps.map((map) => {
                  const title = map.report?.profileSummary?.primaryCareerPath || "AI Career Guide";
                  const stream = map.profile?.academicStream || "General Stream";
                  const date = map.created_at ? new Date(map.created_at).toLocaleDateString("en-IN", {
                    day: "2-digit",
                    month: "short",
                  }) : "Today";
                  return (
                    <button
                      key={map.id}
                      onClick={() => onSelectSavedRoadmap(map)}
                      className="w-full p-2.5 rounded-xl bg-slate-900/60 hover:bg-slate-900 border border-white/5 hover:border-purple-500/20 text-left flex items-center justify-between gap-2 group transition-all"
                    >
                      <div className="truncate">
                        <span className="block text-[11px] font-bold text-gray-100 group-hover:text-purple-300 truncate leading-snug">
                          {title}
                        </span>
                        <span className="block text-[9px] text-gray-400">
                          {stream} • {date}
                        </span>
                      </div>
                      <div className="p-1 rounded-lg bg-purple-950/40 border border-purple-800/30 text-purple-400 group-hover:text-white transition-colors shrink-0">
                        <ArrowRight className="w-3.5 h-3.5" />
                      </div>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="p-4 bg-slate-950/20 border border-dashed border-white/5 rounded-xl text-center">
                <p className="text-[10px] text-gray-500 font-mono">
                  No blueprints generated on this account yet. Complete your first journey below!
                </p>
              </div>
            )}
          </div>
        )}

        {/* Benefits Grid (Student-Friendly) - Styled Compactly to Avoid Scroll */}
        {!session && (
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-2 gap-2.5 mb-6 text-left"
          >
            <div className="glass-panel p-2.5 rounded-xl border border-white/5">
              <GraduationCap className="w-4.5 h-4.5 text-purple-400 mb-1" />
              <span className="block text-[11px] font-semibold text-white">Culturally Tailored</span>
              <span className="text-[9px] text-gray-400 leading-tight block">Indian streams & examinations (JEE, UPSC, IAS, CUET...)</span>
            </div>

            <div className="glass-panel p-2.5 rounded-xl border border-white/5">
              <TrendingUp className="w-4.5 h-4.5 text-pink-400 mb-1" />
              <span className="block text-[11px] font-semibold text-white">LPA Salary Guides</span>
              <span className="text-[9px] text-gray-400 leading-tight block">Tracks progression ages 21 to 30 with average CTC benchmarks</span>
            </div>

            <div className="glass-panel p-2.5 rounded-xl border border-white/5 col-span-2 flex items-center gap-2.5">
              <Cpu className="w-4.5 h-4.5 text-cyan-400 shrink-0" />
              <div>
                <span className="block text-[11px] font-semibold text-white">Supabase Cloud Sync</span>
                <span className="text-[9px] text-gray-400 leading-tight block">Secure credentials safeguard your generated timelines and reports.</span>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Primary CTA */}
      <div className="w-full pb-4">
        <button 
          id="btn-start-journey"
          onClick={onStart}
          className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-300 transform active:scale-95 shadow-lg shadow-purple-500/20"
        >
          <span>{session ? "Plan New Career Path" : "Get Your Roadmap Now"}</span>
          <ArrowRight className="w-4.5 h-4.5" />
        </button>

        {!session && (
          <p className="text-[10px] text-gray-400 mt-2.5 flex items-center justify-center gap-1">
            <Lock className="w-3 h-3 text-cyan-400" /> Save & update blueprints in Supabase after generation.
          </p>
        )}
      </div>
    </div>
  );
}
