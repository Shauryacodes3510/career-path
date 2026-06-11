import React, { useState, useEffect } from "react";
import LandingPage from "./components/LandingPage";
import AssessmentFlow from "./components/AssessmentFlow";
import ProcessingScreen from "./components/ProcessingScreen";
import ReportScreen from "./components/ReportScreen";
import FeedbackScreen from "./components/FeedbackScreen";
import ShareScreen from "./components/ShareScreen";
import AuthModal from "./components/AuthModal";
import AuthGate from "./components/AuthGate";
import { supabase } from "./lib/supabase";
import { AssessmentAnswers, CareerReport } from "./types";
import { Compass, AlertCircle, RefreshCw, Smartphone, Loader2 } from "lucide-react";

type AppState = "landing" | "assessment" | "loading" | "report" | "feedback" | "share";

export default function App() {
  const [appState, setAppState] = useState<AppState>("landing");
  const [profile, setProfile] = useState<AssessmentAnswers | null>(null);
  const [report, setReport] = useState<CareerReport | null>(null);
  const [errorMsg, setErrorMsg] = useState<string>("");

  // Supabase states
  const [session, setSession] = useState<any>(null);
  const [loadingAuth, setLoadingAuth] = useState<boolean>(true);
  const [savedRoadmaps, setSavedRoadmaps] = useState<any[]>([]);
  const [loadingHistory, setLoadingHistory] = useState<boolean>(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [isCurrentReportSaved, setIsCurrentReportSaved] = useState<boolean>(false);
  const [isSavingCurrentReport, setIsSavingCurrentReport] = useState<boolean>(false);

  // Load active auth session & register listener
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session) {
        fetchSavedRoadmaps(session);
      }
      setLoadingAuth(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (session) {
        fetchSavedRoadmaps(session);
      } else {
        setSavedRoadmaps([]);
      }
      setLoadingAuth(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  // Sync / fetch previous roadmaps from DB
  const fetchSavedRoadmaps = async (activeSession: any) => {
    if (!activeSession?.user) return;
    setLoadingHistory(true);
    try {
      const { data, error } = await supabase
        .from("roadmaps")
        .select("*")
        .eq("user_id", activeSession.user.id)
        .order("created_at", { ascending: false });

      if (error) {
        console.warn("Could not retrieve saved roadmaps (table might not exist yet):", error.message);
      } else if (data) {
        setSavedRoadmaps(data);
      }
    } catch (err) {
      console.warn("Error fetching roadmaps from Supabase:", err);
    } finally {
      setLoadingHistory(false);
    }
  };

  // Safe save handler to upload active report to profile
  const saveRoadmapToProfile = async (activeSession = session, activeReport = report, activeProfile = profile) => {
    if (!activeSession?.user || !activeReport || !activeProfile) return;
    setIsSavingCurrentReport(true);
    try {
      const { data, error } = await supabase.from("roadmaps").insert([
        {
          user_id: activeSession.user.id,
          profile: activeProfile,
          report: activeReport,
          created_at: new Date().toISOString(),
        }
      ]).select();

      if (error) {
        console.warn("Failed to write to roadmaps table in Supabase:", error.message);
      } else {
        console.log("Roadmap successfully saved to Supabase!");
        setIsCurrentReportSaved(true);
        // Refresh histories
        fetchSavedRoadmaps(activeSession);
      }
    } catch (dbErr) {
      console.error("Database save exception raised:", dbErr);
    } finally {
      setIsSavingCurrentReport(false);
    }
  };

  // Triggers when user logs in successfully in AuthModal
  const handleAuthSuccess = (newSession: any) => {
    setSession(newSession);
    fetchSavedRoadmaps(newSession);
    
    // Auto sync current generated report if they just logged in from the report page
    if (appState === "report" && report && profile && !isCurrentReportSaved) {
      saveRoadmapToProfile(newSession, report, profile);
    }
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    setSession(null);
    setSavedRoadmaps([]);
    setIsCurrentReportSaved(false);
  };

  const handleSelectSavedRoadmap = (savedItem: any) => {
    setProfile(savedItem.profile);
    setReport(savedItem.report);
    setIsCurrentReportSaved(true);
    setAppState("report");
  };

  // Start journey
  const handleStartAssessment = () => {
    setErrorMsg("");
    setIsCurrentReportSaved(false);
    setAppState("assessment");
  };

  // Submits assessment answers to server API
  const handleAssessmentSubmit = async (answers: AssessmentAnswers) => {
    setProfile(answers);
    setAppState("loading");
    setErrorMsg("");

    try {
      console.log("Submitting career questions to the server...", answers);
      
      const response = await fetch("/api/generate-roadmap", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(answers),
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || errData.details || "AI Server responded with an error");
      }

      const generatedReport = await response.json();
      console.log("AI blueprint successfully received:", generatedReport);
      
      setReport(generatedReport);
      setAppState("report");

      // Auto-save blueprint to database if student is logged in
      if (session) {
        saveRoadmapToProfile(session, generatedReport, answers);
      }
    } catch (err: any) {
      console.error("Failed to generate career report:", err);
      setErrorMsg(err.message || "Something went wrong. Please ensure your internet is active and try again.");
      setAppState("landing");
    }
  };

  const handleNextToFeedback = () => {
    setAppState("feedback");
  };

  const handleFeedbackComplete = () => {
    setAppState("share");
  };

  const handleRestart = () => {
    setProfile(null);
    setReport(null);
    setErrorMsg("");
    setIsCurrentReportSaved(false);
    setAppState("landing");
  };

  return (
    <div className="min-h-screen bg-[#080b11] text-gray-100 flex flex-col justify-center items-center font-sans antialiased relative selection:bg-purple-600/30">
      
      {/* Absolute background visual gradient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-lg h-[40vh] bg-gradient-to-b from-purple-900/15 via-indigo-900/5 to-transparent pointer-events-none -z-10" />

      {/* Main Core Shell wrapper: constraints to mobile layout viewport on desktop */}
      <main className="w-full max-w-md bg-[#0b0f19] min-h-screen flex flex-col justify-between shadow-2xl relative sm:border-x sm:border-slate-800 overflow-x-hidden">
        
        {loadingAuth ? (
          <div className="flex-1 flex flex-col items-center justify-center p-6 space-y-4">
            <Loader2 className="w-8 h-8 text-purple-500 animate-spin" />
            <p className="text-xs text-gray-400 font-mono tracking-wider animate-pulse">VERIFYING STUDENT CREDENTIALS...</p>
          </div>
        ) : !session ? (
          <AuthGate onAuthSuccess={handleAuthSuccess} />
        ) : (
          <>
            {/* Error Notification Toast frame if backend fail happens */}
            {errorMsg && (
              <div className="absolute top-4 left-4 right-4 z-50 p-4 bg-rose-950/90 border border-rose-500/30 rounded-xl text-xs space-y-2 text-rose-200 animate-fade-in shadow-xl">
                <div className="flex items-center gap-2 font-bold font-display uppercase tracking-wider text-rose-400">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>Generation Refused</span>
                </div>
                <p className="font-sans leading-relaxed">
                  {errorMsg}
                </p>
                <div className="flex justify-end pt-1">
                  <button
                    id="btn-error-retry"
                    onClick={handleRestart}
                    className="px-3 py-1.5 rounded bg-rose-500 hover:bg-rose-600 text-white font-semibold flex items-center gap-1 transition-colors active:scale-95 text-[10px]"
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span>Reset & Try Again</span>
                  </button>
                </div>
              </div>
            )}

            {/* Global state container selector */}
            {appState === "landing" && (
              <LandingPage 
                onStart={handleStartAssessment} 
                session={session}
                onAuthClick={() => setIsAuthModalOpen(true)}
                onSignOut={handleSignOut}
                savedRoadmaps={savedRoadmaps}
                onSelectSavedRoadmap={handleSelectSavedRoadmap}
                loadingHistory={loadingHistory}
              />
            )}

            {appState === "assessment" && (
              <AssessmentFlow 
                onSubmit={handleAssessmentSubmit} 
                onBackToLanding={handleRestart} 
              />
            )}

            {appState === "loading" && (
              <ProcessingScreen />
            )}

            {appState === "report" && report && (
              <ReportScreen 
                report={report} 
                studentProfile={profile}
                onNextToFeedback={handleNextToFeedback} 
                session={session}
                onAuthClick={() => setIsAuthModalOpen(true)}
                isSaving={isSavingCurrentReport}
                onSaveToProfile={() => saveRoadmapToProfile(session, report, profile)}
                isSaved={isCurrentReportSaved}
              />
            )}

            {appState === "feedback" && (
              <FeedbackScreen 
                onComplete={handleFeedbackComplete} 
                session={session}
              />
            )}

            {appState === "share" && (
              <ShareScreen onRestart={handleRestart} />
            )}
          </>
        )}

      </main>

      {/* Global Supabase Passport Auth Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onAuthSuccess={handleAuthSuccess}
      />

      {/* Ambient Desktop Hints (Hidden on mobile) */}
      <footer className="hidden md:flex flex-col items-center gap-1.5 text-[10px] text-gray-500 absolute bottom-4 select-none">
        <Smartphone className="w-4.5 h-4.5 text-gray-600" />
        <span className="font-mono">Career GPS is fully optimized for Mobile interfaces.</span>
      </footer>
    </div>
  );
}
