import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { supabase } from "../lib/supabase";
import { 
  Compass, Sparkles, LogIn, UserPlus, Mail, Lock, 
  Check, AlertCircle, Loader2, ShieldCheck, Milestone, Landmark
} from "lucide-react";

interface AuthGateProps {
  onAuthSuccess: (session: any) => void;
}

export default function AuthGate({ onAuthSuccess }: AuthGateProps) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(false);
    setLoading(true);
    setMessage(null);

    try {
      if (isSignUp) {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: fullName || email.split("@")[0],
            }
          }
        });

        if (error) throw error;

        if (data?.session) {
          setMessage({
            type: "success",
            text: "Student account created! Welcome to Career GPS.",
          });
          setTimeout(() => {
            onAuthSuccess(data.session);
          }, 1200);
        } else {
          setMessage({
            type: "success",
            text: "Registration initiated! Please verify your email or sign in below if permitted.",
          });
          setIsSignUp(false);
        }
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) throw error;

        setMessage({
          type: "success",
          text: "Authenticated! Initializing your dashboard...",
        });

        setTimeout(() => {
          onAuthSuccess(data.session);
        }, 1000);
      }
    } catch (err: any) {
      console.error("Auth Gate error:", err);
      setMessage({
        type: "error",
        text: err.message || "Authentication rejected. Please check your credentials.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col justify-center items-center w-full p-6 text-center relative relative-gp z-10">
      
      {/* Top Brand Hero */}
      <div className="mb-8 space-y-3.5">
        <center>
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-cyan-500 p-0.5 flex items-center justify-center shadow-lg shadow-purple-500/20">
            <div className="w-full h-full bg-[#0b0f19] rounded-[14px] flex items-center justify-center">
              <Compass className="w-7 h-7 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 animate-pulse" />
            </div>
          </div>
        </center>

        <div className="space-y-1">
          <h1 className="text-2xl font-display font-extrabold tracking-tight text-white">
            Career GPS AI
          </h1>
          <p className="text-xs text-gray-400 leading-relaxed font-sans px-4">
            A premium career mapping & roadmap execution suite powered by Gemini AI
          </p>
        </div>
      </div>

      {/* Main Authentication Card */}
      <motion.div
        layout
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full bg-[#0e1424]/90 border border-white/5 rounded-2xl p-5 shadow-xl relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-500 via-indigo-500 to-cyan-500" />

        <div className="mb-5">
          <span className="text-[9px] font-mono tracking-widest text-cyan-400 uppercase bg-cyan-950/40 border border-cyan-800/30 px-2.5 py-1 rounded-full inline-block font-bold mb-2">
            🔑 Security Verification Gateway
          </span>
          <h2 className="text-base font-display font-bold text-gray-100">
            {isSignUp ? "Register Your Student ID" : "Verify Your Identity"}
          </h2>
          <p className="text-[10px] text-gray-400 mt-1">
            {isSignUp 
              ? "Gain secure access to high CTC roadmap pathways & persistence" 
              : "Access your previously stored roadmaps, bookmarks & metrics"}
          </p>
        </div>

        {/* Message notification */}
        <AnimatePresence mode="wait">
          {message && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className={`p-3 rounded-xl mb-4 text-[11px] text-left flex gap-2 items-start overflow-hidden ${
                message.type === "success" 
                  ? "bg-emerald-950/55 border border-emerald-500/20 text-emerald-300" 
                  : "bg-rose-950/55 border border-rose-500/20 text-rose-300"
              }`}
            >
              {message.type === "success" ? (
                <Check className="w-4 h-4 shrink-0 text-emerald-400" />
              ) : (
                <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
              )}
              <span>{message.text}</span>
            </motion.div>
          )}
        </AnimatePresence>

        <form onSubmit={handleSubmit} className="space-y-3.5 text-left">
          {isSignUp && (
            <motion.div 
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-1.5"
            >
              <label className="text-[10px] font-mono text-gray-400 font-bold uppercase tracking-wider">Full Name</label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Aarav Sharma"
                  className="w-full px-3.5 py-2.5 bg-slate-900/80 border border-white/5 rounded-xl text-xs text-gray-200 placeholder-gray-600 focus:outline-none focus:border-purple-500/60 transition-all font-sans"
                />
              </div>
            </motion.div>
          )}

          <div className="space-y-1.5">
            <label className="text-[10px] font-mono text-gray-400 font-bold uppercase tracking-wider">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-500" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="student@college.edu.in"
                className="w-full pl-9 pr-4 py-2.5 bg-slate-900/80 border border-white/5 rounded-xl text-xs text-gray-200 placeholder-gray-600 focus:outline-none focus:border-purple-500/60 transition-all font-sans"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-mono text-gray-400 font-bold uppercase tracking-wider">Security Password</label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-500" />
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 6 characters"
                className="w-full pl-9 pr-4 py-2.5 bg-slate-900/80 border border-white/5 rounded-xl text-xs text-gray-200 placeholder-gray-600 focus:outline-none focus:border-purple-500/60 transition-all font-sans"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 mt-2 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white font-bold text-xs flex items-center justify-center gap-2 active:scale-95 transition-all shadow-md shadow-purple-500/10 disabled:opacity-50"
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin text-white" />
            ) : isSignUp ? (
              <>
                <UserPlus className="w-4 h-4" />
                <span>Initialize Student Account</span>
              </>
            ) : (
              <>
                <LogIn className="w-4 h-4" />
                <span>Verify & Proceed to Dashboard</span>
              </>
            )}
          </button>
        </form>

        <div className="mt-5 pt-4 border-t border-white/5 text-center">
          <p className="text-[11px] text-gray-400">
            {isSignUp ? "Already have a verified ID?" : "New to Career GPS?"}
          </p>
          <button
            onClick={() => {
              setIsSignUp(!isSignUp);
              setMessage(null);
            }}
            className="text-cyan-400 hover:text-cyan-300 font-bold text-xs mt-1 transition-colors underline"
          >
            {isSignUp ? "Sign in to existing profile" : "Create immediate profile"}
          </button>
        </div>
      </motion.div>

      {/* Trust & Verification Badging */}
      <div className="mt-8 flex gap-4 text-gray-500 select-none">
        <div className="flex items-center gap-1.5 text-[10px]">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
          <span>Active Supabase Auth Secure</span>
        </div>
      </div>
    </div>
  );
}
