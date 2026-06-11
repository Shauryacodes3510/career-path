import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, CheckCircle2, Sparkles } from "lucide-react";
import { AssessmentAnswers } from "../types";

interface AssessmentFlowProps {
  onSubmit: (answers: AssessmentAnswers) => void;
  onBackToLanding: () => void;
}

interface Question {
  id: keyof AssessmentAnswers;
  text: string;
  subtext?: string;
  type: "single" | "multi";
  options: { label: string; value: string; emoji?: string }[];
}

export default function AssessmentFlow({ onSubmit, onBackToLanding }: AssessmentFlowProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Partial<AssessmentAnswers>>({
    areasOfInterest: [],
  });

  const questions: Question[] = [
    {
      id: "currentClass",
      text: "What is your current education level?",
      subtext: "Helps us target roadmap milestones properly.",
      type: "single",
      options: [
        { label: "Class 8th", value: "8th", emoji: "🎒" },
        { label: "Class 9th", value: "9th", emoji: "📚" },
        { label: "Class 10th", value: "10th", emoji: "📝" },
        { label: "Class 11th", value: "11th", emoji: "🎯" },
        { label: "Class 12th", value: "12th", emoji: "🎓" },
        { label: "College / Uni", value: "College", emoji: "🏛️" },
      ],
    },
    {
      id: "stream",
      text: "Which academic stream matches you?",
      subtext: "Choose Science if you are in school and undecided.",
      type: "single",
      options: [
        { label: "Arts / Humanities", value: "Arts", emoji: "🎨" },
        { label: "Commerce / Business", value: "Commerce", emoji: "📊" },
        { label: "Science & Technology", value: "Science", emoji: "🔬" },
      ],
    },
    {
      id: "areasOfInterest",
      text: "Which areas excite you the most?",
      subtext: "Select all that apply to shape your Career DNA.",
      type: "multi",
      options: [
        { label: "Technology", value: "Technology", emoji: "💻" },
        { label: "Business & Finance", value: "Business", emoji: "💼" },
        { label: "Design & Arts", value: "Design", emoji: "🎨" },
        { label: "Teaching & Academia", value: "Teaching", emoji: "👩‍🏫" },
        { label: "Healthcare & Biotech", value: "Healthcare", emoji: "🏥" },
        { label: "Government / UPSC", value: "Government", emoji: "🏛️" },
        { label: "Media & Writing", value: "Media", emoji: "🎙️" },
        { label: "Entrepreneurship", value: "Entrepreneurship", emoji: "🚀" },
      ],
    },
    {
      id: "preferredLifestyle",
      text: "What is your ultimate lifestyle motivator?",
      subtext: "What drives you most in the long term?",
      type: "single",
      options: [
        { label: "High Income & Wealth", value: "High Income", emoji: "💰" },
        { label: "Freedom & Flexibility", value: "Freedom", emoji: "🍃" },
        { label: "Stability & Security", value: "Stability", emoji: "🛡️" },
        { label: "Social Impact & Purpose", value: "Impact", emoji: "🌍" },
        { label: "Creativity & Innovation", value: "Creativity", emoji: "💡" },
        { label: "Recognition & Fame", value: "Fame", emoji: "⭐" },
      ],
    },
    {
      id: "workPreference",
      text: "What is your preferred work layout?",
      subtext: "How do you perform your best tasks?",
      type: "single",
      options: [
        { label: "Work from Anywhere (Remote)", value: "Remote", emoji: "☕" },
        { label: "Collaborative Office Space", value: "Office", emoji: "🏢" },
        { label: "Hybrid (A mix of both)", value: "Hybrid", emoji: "🔄" },
      ],
    },
    {
      id: "personalityType",
      text: "How do you recharge your energy?",
      subtext: "Be honest! There is no wrong answer.",
      type: "single",
      options: [
        { label: "Introvert (Quiet reflection)", value: "Introvert", emoji: "💭" },
        { label: "Extrovert (Group interactions)", value: "Extrovert", emoji: "📢" },
        { label: "Ambivert (Balanced middle)", value: "Ambivert", emoji: "⚖️" },
      ],
    },
    {
      id: "riskAppetite",
      text: "What is your risk appetite?",
      subtext: "Higher risk often pairs with high scaling startups.",
      type: "single",
      options: [
        { label: "Low (Safe, structured paths)", value: "Low", emoji: "🛑" },
        { label: "Medium (Calculated steps)", value: "Medium", emoji: "📈" },
        { label: "High (Explore unpredictable ventures)", value: "High", emoji: "🚀" },
      ],
    },
    {
      id: "englishProficiency",
      text: "Rate your English communication confidence",
      subtext: "Helps tailor practical resource recommendations.",
      type: "single",
      options: [
        { label: "Beginner (Simple understanding)", value: "Beginner", emoji: "🌱" },
        { label: "Intermediate (Regular conversations)", value: "Intermediate", emoji: "🌿" },
        { label: "Advanced (Fluent discussions)", value: "Advanced", emoji: "🌳" },
      ],
    },
    {
      id: "favoriteActivity",
      text: "What is your favorite type of activity?",
      subtext: "What zone do you get lost in?",
      type: "single",
      options: [
        { label: "Creating original concepts", value: "Creating", emoji: "✨" },
        { label: "Solving puzzles or breakdowns", value: "Solving Problems", emoji: "🧩" },
        { label: "Selling ideas or products", value: "Selling", emoji: "💸" },
        { label: "Leading a crew or organizing", value: "Leading", emoji: "👑" },
        { label: "Helping people resolve issues", value: "Helping People", emoji: "❤️" },
        { label: "Building apps, websites, or models", value: "Building Things", emoji: "⚙️" },
      ],
    },
    {
      id: "futureGoal",
      text: "What is your primary career trajectory?",
      subtext: "Don't worry, you can always pivot later.",
      type: "single",
      options: [
        { label: "Getting a stellar corporate job", value: "Job", emoji: "👔" },
        { label: "Founding a startup / venture", value: "Startup", emoji: "🦄" },
        { label: "Freelancing & solopreneurship", value: "Freelancing", emoji: "🎒" },
        { label: "Pursuing higher studies (MBA, MS, PhD)", value: "Higher Studies", emoji: "📔" },
        { label: "I am undecided / want options", value: "Undecided", emoji: "🧭" },
      ],
    },
  ];

  const currentQuestion = questions[currentStep];

  const handleSelectOption = (value: string) => {
    if (currentQuestion.type === "single") {
      setAnswers((prev) => ({ ...prev, [currentQuestion.id]: value }));
      
      // Auto advance with simple timeout to let user see selection effect
      setTimeout(() => {
        if (currentStep < questions.length - 1) {
          setCurrentStep((prev) => prev + 1);
        }
      }, 250);
    } else {
      // It's multi-select (Areas of Interest)
      const currentSelections = (answers.areasOfInterest as string[]) || [];
      let nextSelections: string[] = [];

      if (currentSelections.includes(value)) {
        nextSelections = currentSelections.filter((item) => item !== value);
      } else {
        nextSelections = [...currentSelections, value];
      }

      setAnswers((prev) => ({ ...prev, [currentQuestion.id]: nextSelections }));
    }
  };

  const isOptionSelected = (value: string) => {
    if (currentQuestion.type === "single") {
      return answers[currentQuestion.id] === value;
    }
    return ((answers.areasOfInterest as string[]) || []).includes(value);
  };

  const handleNext = () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      // Validate complete formulation
      const isComplete = questions.every((q) => {
        if (q.type === "multi") {
          return ((answers[q.id] as string[]) || []).length > 0;
        }
        return !!answers[q.id];
      });

      if (isComplete) {
        onSubmit(answers as AssessmentAnswers);
      }
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    } else {
      onBackToLanding();
    }
  };

  // Determine whether the current question has a selection to enable NEXT
  const isCurrentSelectionValid = () => {
    if (currentQuestion.type === "single") {
      return !!answers[currentQuestion.id];
    }
    return ((answers[currentQuestion.id] as string[]) || []).length > 0;
  };

  const progressPercent = Math.round(((currentStep + 1) / questions.length) * 100);

  return (
    <div className="flex-1 flex flex-col justify-between w-full p-4 sm:p-6 relative select-none">
      {/* Top Meta Header & Back Action */}
      <div className="w-full">
        <div className="flex items-center justify-between mb-4">
          <button
            id="btn-nav-back"
            onClick={handleBack}
            className="p-2 rounded-xl glass-panel-light hover:bg-slate-800 text-gray-300 flex items-center justify-center transition-colors"
          >
            <ChevronLeft className="w-5 h-5 mr-1" />
            <span className="text-xs font-semibold">Back</span>
          </button>

          <div className="text-right">
            <span className="text-xs font-mono text-cyan-400 font-bold">
              STEP {currentStep + 1} / {questions.length}
            </span>
          </div>
        </div>

        {/* Custom Progress Bar */}
        <div className="w-full bg-slate-900/80 rounded-full h-1.5 overflow-hidden mb-6 border border-white/5">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.3 }}
            className="h-full bg-gradient-to-r from-purple-500 via-indigo-500 to-cyan-400 rounded-full"
          />
        </div>
      </div>

      {/* Center Question Viewport */}
      <div className="my-auto py-2 w-full flex-grow flex flex-col justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
            className="w-full"
          >
            <h2 className="text-xl sm:text-2xl font-display font-bold text-white mb-2 leading-snug">
              {currentQuestion.text}
            </h2>
            {currentQuestion.subtext && (
              <p className="text-xs text-gray-400 mb-6 font-sans">
                {currentQuestion.subtext}
              </p>
            )}

            {/* List of Option Cards */}
            <div className="space-y-2.5 max-h-[50vh] overflow-y-auto pr-1">
              {currentQuestion.options.map((option) => {
                const selected = isOptionSelected(option.value);
                return (
                  <button
                    key={option.value}
                    id={`option-${currentQuestion.id}-${option.value}`}
                    onClick={() => handleSelectOption(option.value)}
                    className={`w-full text-left p-4 rounded-xl flex items-center justify-between transition-all duration-200 active:scale-98 relative overflow-hidden ${
                      selected
                        ? "bg-purple-950/40 border-2 border-purple-500 text-white shadow-md shadow-purple-500/10"
                        : "bg-slate-900/70 border border-white/10 hover:border-slate-700 text-gray-300"
                    }`}
                    style={{ minHeight: "56px" }}
                  >
                    <div className="flex items-center gap-3">
                      {option.emoji && (
                        <span className="text-xl shrink-0 select-none">
                          {option.emoji}
                        </span>
                      )}
                      <span className="text-sm font-medium font-sans">
                        {option.label}
                      </span>
                    </div>

                    {selected && (
                      <motion.div
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ type: "spring", stiffness: 400, damping: 15 }}
                      >
                        <CheckCircle2 className="w-5 h-5 text-purple-400 shrink-0" />
                      </motion.div>
                    )}
                  </button>
                );
              })}
            </div>

            {currentQuestion.type === "multi" && (
              <p className="text-[11px] text-gray-500 mt-3 text-center">
                💡 Tip: Tap multiple options then tap "Next" to continue.
              </p>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Sticky CTA Layer */}
      <div className="w-full pt-4 bg-[#0b0f19] sticky bottom-0">
        <button
          id="btn-nav-next"
          disabled={!isCurrentSelectionValid()}
          onClick={handleNext}
          className={`w-full py-4 rounded-2xl font-semibold flex items-center justify-center gap-2 transition-all duration-300 ${
            isCurrentSelectionValid()
              ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white active:scale-95 shadow-md shadow-purple-500/10"
              : "bg-slate-900 border border-slate-800 text-slate-500 cursor-not-allowed"
          }`}
        >
          <span>{currentStep === questions.length - 1 ? "Generate Roadmap" : "Next Option"}</span>
          {currentStep === questions.length - 1 ? (
            <Sparkles className="w-5 h-5" />
          ) : (
            <ChevronRight className="w-5 h-5" />
          )}
        </button>
      </div>
    </div>
  );
}
