import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Cpu, Sparkles, Database, Code, Compass, Fingerprint } from "lucide-react";

export default function ProcessingScreen() {
  const [msgIndex, setMsgIndex] = useState(0);
  const [progress, setProgress] = useState(5);

  const messages = [
    "Analyzing your strengths...",
    "Finding suitable career paths...",
    "Building your personalized roadmap...",
    "Generating career insights...",
    "Preparing your future blueprint...",
  ];

  // Rotate messages every 2.8 seconds
  useEffect(() => {
    const msgInterval = setInterval(() => {
      setMsgIndex((prev) => (prev + 1) % messages.length);
    }, 2800);

    return () => clearInterval(msgInterval);
  }, []);

  // Increment progress bar smoothly upwards
  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev < 32) return prev + Math.floor(Math.random() * 4) + 2;
        if (prev < 70) return prev + Math.floor(Math.random() * 3) + 1;
        if (prev < 95) return prev + 0.8; // Slow down closer to 100%
        return prev;
      });
    }, 180);

    return () => clearInterval(progressInterval);
  }, []);

  // Map progress values to current status tasks
  const getSubtask = () => {
    if (progress < 25) return "Extracting parameters & computing matching matrix...";
    if (progress < 50) return "Validating educational stream constraints against Indian standards...";
    if (progress < 75) return "Querying server-side model parameters for timeline structure...";
    return "Consolidating 30-day targets and compiling recommended resources...";
  };

  return (
    <div className="flex-1 flex flex-col justify-between w-full p-6 text-center relative overflow-hidden select-none">
      {/* Background visual accents */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-purple-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-1/3 w-32 h-32 bg-cyan-500/10 rounded-full blur-3xl" />

      {/* Top Header */}
      <div className="w-full pt-4">
        <span className="text-[10px] font-mono tracking-widest text-cyan-400 font-semibold uppercase bg-cyan-950/50 border border-cyan-800/20 px-3 py-1 rounded-full">
          AI Engine Booting
        </span>
      </div>

      {/* Glow Center Spinner */}
      <div className="my-auto relative flex flex-col items-center">
        {/* Radar concentric pulsing waves */}
        <div className="relative w-36 h-36 flex items-center justify-center mb-8">
          <motion.div 
            animate={{ scale: [1, 1.4, 1], opacity: [0.3, 0, 0.3] }}
            transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
            className="absolute inset-0 rounded-full border-2 border-purple-500/30"
          />
          <motion.div 
            animate={{ scale: [1.1, 1.6, 1.1], opacity: [0.2, 0, 0.2] }}
            transition={{ repeat: Infinity, duration: 3, ease: "easeInOut", delay: 1 }}
            className="absolute inset-0 rounded-full border border-cyan-400/20"
          />

          <div className="w-24 h-24 rounded-full bg-slate-900 border border-white/5 flex items-center justify-center relative glow-primary">
            {/* Inner rotating ring */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 6, ease: "linear" }}
              className="absolute inset-1.5 rounded-full border-y-2 border-r-2 border-purple-500 border-l-transparent"
            />
            
            <Cpu className="w-10 h-10 text-cyan-400" />
            
            <div className="absolute bottom-1 text-[9px] font-mono text-purple-400 font-bold bg-slate-950 px-1.5 rounded border border-purple-900/40">
              {Math.round(progress)}%
            </div>
          </div>
        </div>

        {/* Dynamic primary messages */}
        <div className="h-14 flex items-center justify-center px-4">
          <AnimatePresence mode="wait">
            <motion.p
              key={msgIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
              className="text-lg font-display font-semibold text-white tracking-tight"
            >
              {messages[msgIndex]}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Dynamic minor system logs */}
        <p className="text-[11px] text-gray-500 font-mono tracking-normal w-64 h-8 mt-2 transition-all">
          {getSubtask()}
        </p>
      </div>

      {/* Bottom Progress details */}
      <div className="w-full pb-8">
        <div className="w-full bg-slate-900 border border-white/5 rounded-full h-1 overflow-hidden sm:mb-4">
          <div
            className="h-full bg-gradient-to-r from-purple-500 via-indigo-500 to-cyan-400 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
        
        <p className="text-[10px] text-gray-500 mt-2 flex items-center justify-center gap-1 font-sans">
          <Sparkles className="w-3 h-3 text-cyan-400" /> Allocating parameters from the deep learning core
        </p>
      </div>
    </div>
  );
}
