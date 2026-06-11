import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { supabase } from "../lib/supabase";
import { LogIn, UserPlus, X, Lock, Mail, Check, AlertCircle, Loader2 } from "lucide-react";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAuthSuccess: (session: any) => void;
}

export default function AuthModal({ isOpen, onClose, onAuthSuccess }: AuthModalProps) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      if (isSignUp) {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
        });

        if (error) throw error;
        
        // Sometimes Supabase requires email verification
        if (data?.session) {
          setMessage({
            type: "success",
            text: "Account created and logged in successfully!",
          });
          setTimeout(() => {
            onAuthSuccess(data.session);
            onClose();
          }, 1500);
        } else {
          setMessage({
            type: "success",
            text: "Registration successful! Please check your email inbox for the verification link if required.",
          });
        }
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) throw error;

        setMessage({
          type: "success",
          text: "Logged in successfully!",
        });
        
        setTimeout(() => {
          onAuthSuccess(data.session);
          onClose();
        }, 1200);
      }
    } catch (err: any) {
      console.error("Authentication error:", err);
      setMessage({
        type: "error",
        text: err.message || "Authentication failed. Please verify your details.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Dark overlay backdrop with progressive blur */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-slate-950/75 backdrop-blur-md"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        className="relative w-full max-w-sm bg-[#0e1424] border border-white/10 rounded-2xl p-6 shadow-2xl overflow-hidden z-10"
      >
        {/* Futuristic layout accent bar */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-indigo-500 to-cyan-500" />

        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-white/5 text-gray-400 hover:text-white transition-all focus:outline-none"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="text-center mb-6">
          <span className="text-[9px] font-mono tracking-widest text-cyan-400 uppercase bg-cyan-950/50 border border-cyan-800/30 px-2.5 py-1 rounded-full mb-2.5 inline-block">
            Career GPS Passport
          </span>
          <h2 className="text-xl font-display font-extrabold text-white">
            {isSignUp ? "Create Student Account" : "Access Your Roadmaps"}
          </h2>
          <p className="text-[11px] text-gray-400 mt-1">
            {isSignUp 
              ? "Join Career GPS to save your AI blueprints & progress history" 
              : "Sign in to retrieve your Indian career assessments & ratings"}
          </p>
        </div>

        {/* Message notification */}
        <AnimatePresence mode="wait">
          {message && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className={`p-3 rounded-xl mb-4 text-xs flex gap-2 items-start ${
                message.type === "success" 
                  ? "bg-emerald-950/50 border border-emerald-500/30 text-emerald-300" 
                  : "bg-rose-950/50 border border-rose-500/30 text-rose-300"
              }`}
            >
              {message.type === "success" ? (
                <Check className="w-4 h-4 shrink-0 text-emerald-400 mt-0.5" />
              ) : (
                <AlertCircle className="w-4 h-4 shrink-0 text-rose-400 mt-0.5" />
              )}
              <span>{message.text}</span>
            </motion.div>
          )}
        </AnimatePresence>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-[11px] font-mono text-gray-400">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="student@school.edu.in"
                className="w-full pl-10 pr-4 py-3 bg-slate-900 border border-white/5 rounded-xl text-xs text-gray-200 placeholder-gray-600 focus:outline-none focus:border-purple-500 transition-all font-sans"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[11px] font-mono text-gray-400">Security Password</label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Min. 6 alphanumeric characters"
                className="w-full pl-10 pr-4 py-3 bg-slate-900 border border-white/5 rounded-xl text-xs text-gray-200 placeholder-gray-600 focus:outline-none focus:border-purple-500 transition-all font-sans"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 mt-2 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white font-semibold text-xs flex items-center justify-center gap-1.5 active:scale-95 transition-all shadow-md shadow-purple-500/10 disabled:opacity-50"
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin text-white" />
            ) : isSignUp ? (
              <>
                <UserPlus className="w-4 h-4 shrink-0" />
                <span>Register Account</span>
              </>
            ) : (
              <>
                <LogIn className="w-4 h-4 shrink-0" />
                <span>Secure Log In</span>
              </>
            )}
          </button>
        </form>

        <div className="mt-5 pt-4 border-t border-white/5 text-center">
          <p className="text-xs text-gray-400">
            {isSignUp ? "Already registered?" : "Don't have an online profile yet?"}
          </p>
          <button
            onClick={() => {
              setIsSignUp(!isSignUp);
              setMessage(null);
            }}
            className="text-cyan-400 hover:text-cyan-300 font-semibold text-xs mt-1 underline transition-colors"
          >
            {isSignUp ? "Log In to existing profile" : "Create immediate profile"}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
