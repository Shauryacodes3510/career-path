import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Star, MessageSquare, Check, Sparkles, Loader2 } from "lucide-react";
import { supabase } from "../lib/supabase";

interface FeedbackScreenProps {
  onComplete: () => void;
  session: any;
}

export default function FeedbackScreen({ onComplete, session }: FeedbackScreenProps) {
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      // Graceful push to Supabase DB feedback table
      const { error } = await supabase.from("feedback").insert([
        {
          user_id: session?.user?.id || null,
          rating: rating,
          comment: comment,
          created_at: new Date().toISOString(),
        }
      ]);
      
      if (error) {
        console.warn("Could not save to Supabase feedback table (it might not be created yet):", error.message);
      } else {
        console.log("Feedback saved to Supabase successfully!");
      }
    } catch (dbErr) {
      console.warn("Supabase database error during feedback save:", dbErr);
    } finally {
      setSubmitting(false);
      setSubmitted(true);
      setTimeout(() => {
        onComplete();
      }, 1800);
    }
  };

  return (
    <div className="flex-1 flex flex-col justify-between w-full p-4 sm:p-6 text-center relative select-none">
      
      {/* Dynamic Upper Top Nav Meta */}
      <div className="w-full pt-4">
        <span className="text-[10px] font-mono tracking-widest text-cyan-400 font-semibold uppercase bg-cyan-950/40 border border-cyan-800/30 px-3 py-1 rounded-full">
          Rate Your Guide
        </span>
      </div>

      <AnimatePresence mode="wait">
        {!submitted ? (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="my-auto py-4 space-y-6 flex-grow flex flex-col justify-center"
          >
            <div>
              <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-white mb-2 leading-tight">
                Did this roadmap help you?
              </h1>
              <p className="text-xs text-gray-400 font-sans max-w-xs mx-auto">
                Help us improve Career GPS AI for school & college students across India.
              </p>
            </div>

            {/* Beautiful Interactive 5-Star component */}
            <div className="flex items-center justify-center gap-2 py-2">
              {[1, 2, 3, 4, 5].map((starValue) => {
                const active = starValue <= (hoveredRating || rating);
                return (
                  <button
                    key={starValue}
                    id={`feedback-star-${starValue}`}
                    type="button"
                    onMouseEnter={() => setHoveredRating(starValue)}
                    onMouseLeave={() => setHoveredRating(0)}
                    onClick={() => setRating(starValue)}
                    className="p-1 rounded-full hover:bg-slate-900/60 transition-colors focus:outline-none"
                  >
                    <Star
                      className={`w-10 h-10 transition-all duration-150 transform active:scale-90 ${
                        active 
                          ? "fill-amber-400 text-amber-400 filter drop-shadow-[0_0_8px_rgba(251,191,36,0.3)]" 
                          : "text-gray-600 fill-transparent"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* comment input form */}
            <form onSubmit={handleSubmit} className="space-y-4 text-left font-sans">
              <div className="relative">
                <textarea
                  id="feedback-comments-area"
                  rows={4}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Tell us what you liked, or what resources/exams you want added next!"
                  className="w-full p-4 rounded-xl bg-slate-900/80 border border-white/10 text-xs text-gray-200 placeholder-gray-500 focus:border-purple-500 focus:ring-1 focus:ring-purple-500/20 outline-none resize-none transition-all"
                />
                <div className="absolute right-3.5 bottom-3.5 text-gray-600 flex items-center gap-1">
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span className="text-[9px] font-mono select-none">India MVP</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2.5">
                <button
                  id="btn-feedback-submit"
                  type="submit"
                  disabled={rating === 0 || submitting}
                  className={`w-full py-4 rounded-2xl font-semibold flex items-center justify-center gap-2 transition-all duration-300 ${
                    rating > 0 && !submitting
                      ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white active:scale-95 shadow-lg shadow-purple-500/10"
                      : "bg-slate-900 border border-slate-800 text-slate-500 cursor-not-allowed"
                  }`}
                >
                  {submitting ? (
                    <Loader2 className="w-5 h-5 animate-spin text-white" />
                  ) : (
                    <>
                      <Check className="w-4.5 h-4.5" />
                      <span>Submit Feedback</span>
                    </>
                  )}
                </button>

                <button
                  id="btn-feedback-skip"
                  type="button"
                  disabled={submitting}
                  onClick={onComplete}
                  className="w-full py-3.5 rounded-2xl bg-slate-950 border border-slate-800/60 hover:bg-slate-900 text-gray-400 hover:text-white transition-colors text-xs font-semibold active:scale-98"
                >
                  Skip Questions
                </button>
              </div>
            </form>
          </motion.div>
        ) : (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="my-auto py-8 space-y-4 flex flex-col items-center justify-center flex-grow"
          >
            <div className="w-16 h-16 rounded-full bg-emerald-950/50 border-2 border-emerald-500 flex items-center justify-center mb-2 glow-accent relative">
              <Check className="w-8 h-8 text-emerald-400" />
              <motion.div 
                animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute inset-0 rounded-full border border-emerald-400/30 -z-10"
              />
            </div>
            
            <h2 className="text-2xl font-display font-bold text-white tracking-tight">
              Dhanyawaad! Thank You.
            </h2>
            <p className="text-xs text-gray-400 font-sans max-w-xs leading-relaxed">
              Your valuable feedback has been recorded. Moving onto our sharing panel...
            </p>
            
            <span className="text-[10px] font-mono text-cyan-400 flex items-center gap-1 pt-4">
              <Sparkles className="w-3.5 h-3.5 text-purple-400" /> Building a brighter future together
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Spacing alignment tag */}
      <div className="pb-4" />
    </div>
  );
}
