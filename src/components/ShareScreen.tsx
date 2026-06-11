import React, { useState } from "react";
import { Copy, Share2, ArrowRight, MessageSquare, Sparkles, Check, CheckCircle2, RotateCcw } from "lucide-react";

interface ShareScreenProps {
  onRestart: () => void;
}

export default function ShareScreen({ onRestart }: ShareScreenProps) {
  const [copied, setCopied] = useState(false);
  const [nativeShareError, setNativeShareError] = useState("");

  const shareText = "Hey! Check out Career GPS AI. It analyzes your strengths, personality, and favorite activities to generate a personalized career report, CTC guidance, and timeline roadmap. Try it out in 3 minutes!";
  const shareUrl = window.location.origin;

  const handleCopy = () => {
    navigator.clipboard.writeText(`${shareText}\nGet yours here: ${shareUrl}`)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      })
      .catch((err) => {
        console.error("Clipboard copy failed", err);
      });
  };

  const handleWhatsApp = () => {
    const encodedText = encodeURIComponent(`${shareText}\n${shareUrl}`);
    window.open(`https://api.whatsapp.com/send?text=${encodedText}`, "_blank");
  };

  const handleNativeShare = () => {
    if (navigator.share) {
      navigator.share({
        title: "Career GPS AI Blueprint",
        text: shareText,
        url: shareUrl,
      })
        .then(() => console.log("Successful native share"))
        .catch((error) => {
          console.log("Error sharing natively:", error);
        });
    } else {
      setNativeShareError("System share tray is not supported in this browser context. Try WhatsApp or Copy Link instead.");
      setTimeout(() => setNativeShareError(""), 4000);
    }
  };

  return (
    <div className="flex-1 flex flex-col justify-between w-full p-4 sm:p-6 text-center relative select-none">
      
      {/* Top Meta header */}
      <div className="w-full pt-4">
        <span className="text-[10px] font-mono tracking-widest text-cyan-400 font-semibold uppercase bg-cyan-950/40 border border-cyan-800/30 px-3 py-1 rounded-full">
          Spread the Word
        </span>
      </div>

      {/* Main pitch block */}
      <div className="my-auto py-6 space-y-6 flex-grow flex flex-col justify-center">
        <div className="flex flex-col items-center">
          <div className="relative inline-flex items-center justify-center p-3.5 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-500 shadow-lg shadow-purple-500/25 mb-4 glow-primary">
            <Share2 className="w-8 h-8 text-white" />
            <span className="absolute -top-1 -right-1 bg-yellow-400 p-0.5 rounded-full">
              <Sparkles className="w-3 h-3 text-slate-900" />
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-white mb-2 leading-tight">
            Share with a Friend!
          </h1>
          <p className="text-xs text-gray-400 font-sans max-w-xs leading-relaxed">
            Know a classmate or junior exploring their future academic stream? Give them the gift of personalized guidance.
          </p>
        </div>

        {/* Action Button layout */}
        <div className="space-y-3 pt-4">
          
          {/* WhatsApp share trigger */}
          <button
            id="btn-share-whatsapp"
            onClick={handleWhatsApp}
            className="w-full py-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold flex items-center justify-center gap-3 active:scale-98 transition-colors shadow-lg shadow-emerald-500/10 text-sm"
          >
            <span className="text-lg">💬</span>
            <span>WhatsApp Share</span>
          </button>

          {/* Copy link trigger */}
          <button
            id="btn-share-copy"
            onClick={handleCopy}
            className="w-full py-4 rounded-xl bg-slate-900 hover:bg-slate-800 border border-white/10 text-gray-200 hover:text-white font-semibold flex items-center justify-center gap-3 active:scale-98 transition-all text-sm"
          >
            {copied ? (
              <>
                <Check className="w-5 h-5 text-emerald-400 shrink-0" />
                <span className="text-emerald-400 text-xs font-mono">Copied link to clipboard!</span>
              </>
            ) : (
              <>
                <Copy className="w-5 h-5 text-purple-400 shrink-0" />
                <span>Copy Link URL</span>
              </>
            )}
          </button>

          {/* Native sharing tray trigger */}
          <button
            id="btn-share-native"
            onClick={handleNativeShare}
            className="w-full py-4 rounded-xl bg-slate-950 hover:bg-slate-900 border border-slate-800/60 text-gray-300 hover:text-white font-semibold flex items-center justify-center gap-3 active:scale-98 transition-all text-sm"
          >
            <Share2 className="w-5 h-5 text-cyan-400 shrink-0" />
            <span>Open System Share</span>
          </button>

          {nativeShareError && (
            <p className="text-[10px] text-pink-400 font-sans max-w-xs mx-auto animate-fade-in">
              ⚠️ {nativeShareError}
            </p>
          )}

        </div>
      </div>

      {/* Restart/Try Another flow closing step */}
      <div className="w-full pb-8">
        <button
          id="btn-share-new-assess"
          onClick={onRestart}
          className="w-full py-4 rounded-2xl bg-gradient-to-r from-purple-900/60 to-indigo-900/60 border border-purple-500/20 hover:border-purple-500/40 text-purple-200 hover:text-white font-bold flex items-center justify-center gap-2 transform active:scale-95 transition-all text-sm"
        >
          <RotateCcw className="w-4 h-4 shrink-0" />
          <span>Plan Another Career Path</span>
        </button>

        <p className="text-[10px] text-gray-500 mt-3 font-mono">
          Made in India • Student MVP
        </p>
      </div>

    </div>
  );
}
