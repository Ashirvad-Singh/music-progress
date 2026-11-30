import React, { useState, useEffect, useRef } from "react";
import { OfficialLogo } from "../brand/OfficialLogo";
import { ElectricGuitarAnimation } from "./ElectricGuitarAnimation";
import { guitarSynth } from "../../utils/guitarAudio";
import { Volume2, VolumeX, FastForward, Zap, Activity, Radio, Sparkles } from "lucide-react";

interface LoadingScreenProps {
  onComplete: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [soundPlayed, setSoundPlayed] = useState(false);
  const [isFadingOut, setIsFadingOut] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const hasTriggeredCompleteRef = useRef(false);

  // Check reduced motion preference
  useEffect(() => {
    if (typeof window !== "undefined") {
      const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
      setPrefersReducedMotion(mediaQuery.matches);
      const listener = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
      mediaQuery.addEventListener("change", listener);
      return () => mediaQuery.removeEventListener("change", listener);
    }
  }, []);

  // 0 - 100% Counting Loop with realistic easing
  useEffect(() => {
    let animFrameId: number;
    const startTime = performance.now();
    // Duration: 2.3 seconds standard, 0.9s for reduced motion
    const totalDuration = prefersReducedMotion ? 900 : 2300;

    const tick = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const rawProgress = Math.min(elapsed / totalDuration, 1);

      // Smooth custom audio-curve easing: fast initial connection, steady sweep, peak at 100%
      const easedProgress = Math.floor(
        rawProgress < 0.5
          ? 2 * rawProgress * rawProgress * 100
          : (1 - Math.pow(-2 * rawProgress + 2, 2) / 2) * 100
      );

      const currentVal = Math.min(100, Math.max(0, easedProgress));
      setProgress(currentVal);

      // Trigger electric guitar power chord when hitting high-voltage threshold (~78%)
      if (currentVal >= 78 && !soundPlayed && !isMuted) {
        setSoundPlayed(true);
        guitarSynth.playElectricStrum({ volume: 0.38, gainDrive: 30 }).catch(() => {
          // Silent fallback if autoplay blocked
        });
      }

      if (rawProgress < 1) {
        animFrameId = requestAnimationFrame(tick);
      } else {
        setProgress(100);
        setTimeout(() => {
          setIsFadingOut(true);
          setTimeout(() => {
            if (!hasTriggeredCompleteRef.current) {
              hasTriggeredCompleteRef.current = true;
              onComplete();
            }
          }, 450);
        }, 350);
      }
    };

    animFrameId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animFrameId);
    };
  }, [onComplete, prefersReducedMotion, isMuted, soundPlayed]);

  const handleSkip = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (hasTriggeredCompleteRef.current) return;
    setProgress(100);
    setIsFadingOut(true);
    setTimeout(() => {
      hasTriggeredCompleteRef.current = true;
      onComplete();
    }, 200);
  };

  const toggleSound = (e: React.MouseEvent) => {
    e.stopPropagation();
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    guitarSynth.setMuted(nextMuted);
    if (!nextMuted && !soundPlayed) {
      guitarSynth.playElectricStrum({ volume: 0.38, gainDrive: 30 });
      setSoundPlayed(true);
    }
  };

  // Real-time stage/studio audio equipment status readout
  const getStageStatus = (p: number) => {
    if (p < 20) return "CONNECTING 1/4\" GOLD-PLATED JACK • INPUT ACTIVE";
    if (p < 40) return "WARMING TUBE PREAMP • 12AX7 VACUUM TUBES PRIMED";
    if (p < 65) return "TUNING 6 STRINGS • E A D G B E LOCKED (440 Hz)";
    if (p < 85) return "ENGAGING BRIDGE HUMBUCKER • POWER CHORD STRUCK";
    if (p < 100) return "RESONANCE PEAK • CALIBRATING STEREO REVERB";
    return "STAGE READY • WELCOME TO MUSIC PROWESS";
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Loading Music Prowess Website"
      onClick={() => handleSkip()}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-between bg-[#0B0C0E] text-white select-none cursor-pointer p-3 sm:p-6 transition-opacity duration-500 overflow-hidden ${
        isFadingOut ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Background Stage Spotlight & Ambient Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(197,168,89,0.14),transparent_65%)] pointer-events-none" />
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] sm:w-[700px] h-[350px] sm:h-[450px] bg-[#C5A859]/6 rounded-full blur-3xl pointer-events-none transition-all duration-300"
        style={{ transform: `translate(-50%, -50%) scale(${0.85 + (progress / 100) * 0.35})` }}
      />

      {/* TOP HEADER: Brand Logo & Interactive Controls */}
      <div className="w-full max-w-4xl flex items-center justify-between z-20 pt-1 sm:pt-2">
        {/* Official Royal Crown Logo */}
        <div className="flex items-center gap-2 sm:gap-3">
          <OfficialLogo size="md" variant="emblem" theme="dark" showTagline={false} hideText={true} priority />
          <span className="hidden md:inline-block h-3.5 w-px bg-[#2F333E]" />
          <span className="hidden md:inline-block text-[11px] uppercase tracking-[0.2em] text-[#C5A859] font-medium">
            Sector 77, Noida
          </span>
        </div>

        {/* Audio Toggle & Skip Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={toggleSound}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#181A20] hover:bg-[#22252E] text-xs font-medium text-[#D1D5DB] border border-[#2B2E38] transition-colors focus:outline-none focus:ring-2 focus:ring-[#C5A859]"
            title={isMuted ? "Unmute electric guitar chord" : "Mute audio"}
            aria-label={isMuted ? "Enable sound" : "Disable sound"}
          >
            {isMuted ? (
              <>
                <VolumeX className="w-3.5 h-3.5 text-[#7E8592]" />
                <span className="hidden sm:inline text-[#7E8592]">Muted</span>
              </>
            ) : (
              <>
                <Volume2 className="w-3.5 h-3.5 text-[#C5A859] animate-pulse" />
                <span className="hidden sm:inline text-[#DFCA88]">Amp On</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleSkip}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#C5A859]/15 hover:bg-[#C5A859]/25 text-xs font-semibold text-[#DFCA88] border border-[#C5A859]/35 transition-colors focus:outline-none focus:ring-2 focus:ring-[#C5A859]"
            title="Skip directly to website"
          >
            <span>Skip</span>
            <FastForward className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* CENTER STAGE: VERTICAL FULL-BODY GUITAR + PROMINENT 0-100% DISPLAY */}
      <div className="relative z-10 flex flex-col md:flex-row items-center justify-center gap-4 sm:gap-8 max-w-3xl w-full my-auto px-2">
        {/* LEFT / CENTER: VERTICAL FULL BODY ELECTRIC GUITAR */}
        <div className="flex-shrink-0 flex items-center justify-center relative">
          {/* Subtle Golden Spotlight Beam from Ceiling */}
          <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-32 h-64 bg-gradient-to-b from-[#C5A859]/20 via-[#C5A859]/5 to-transparent pointer-events-none rounded-t-full blur-xl" />
          
          <ElectricGuitarAnimation
            progress={progress}
            isStrumming={progress >= 75 && progress <= 95}
            prefersReducedMotion={prefersReducedMotion}
          />
        </div>

        {/* RIGHT / CENTER: 0-100% DIGITAL TELEMETRY & AMPLIFIER CONTROLS */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left max-w-sm w-full">
          {/* Stage Rig Pill */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#181A20] border border-[#2B2E39] mb-2 shadow-xs">
            <Radio className="w-3 h-3 text-[#C5A859] animate-pulse" />
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-[#DFCA88] font-bold">
              Tube Stage Rig • 440 Hz
            </span>
          </div>

          {/* LARGE 0-100% NUMERIC COUNTER */}
          <div className="flex items-baseline justify-center md:justify-start gap-1 my-0.5">
            <span className="font-mono font-black text-6xl sm:text-7xl md:text-8xl tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-[#FFFFFF] via-[#FFF3D6] to-[#C5A859] drop-shadow-[0_4px_20px_rgba(197,168,89,0.4)]">
              {progress}
            </span>
            <span className="font-mono font-bold text-2xl sm:text-3xl text-[#C5A859]">
              %
            </span>
          </div>

          {/* Dynamic Audio Equipment Status Readout */}
          <div className="h-6 flex items-center justify-center md:justify-start gap-2 mb-3">
            <Activity className="w-3.5 h-3.5 text-[#C5A859] flex-shrink-0 animate-pulse" />
            <p className="text-[10px] sm:text-xs font-mono uppercase tracking-[0.14em] text-[#9EA6B4] truncate max-w-xs sm:max-w-sm">
              {getStageStatus(progress)}
            </p>
          </div>

          {/* BACKLIT AMPLIFIER PROGRESS BAR */}
          <div className="w-full max-w-xs sm:max-w-sm">
            <div className="relative h-2.5 bg-[#14151A] rounded-full overflow-hidden border border-[#2B2F3B] shadow-inner">
              {/* Glowing progress fill with animated gold gradient */}
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#8E6D2B] via-[#DFCA88] to-[#FFF4D0] transition-all duration-75 shadow-[0_0_14px_rgba(223,202,136,0.8)]"
                style={{ width: `${progress}%` }}
              />
            </div>

            {/* Scale Markers: 0 - 25 - 50 - 75 - 100 */}
            <div className="flex justify-between items-center px-1 mt-1.5 text-[10px] font-mono text-[#6A7280]">
              <span>0%</span>
              <span>25%</span>
              <span>50%</span>
              <span>75%</span>
              <span className="text-[#DFCA88] font-bold">100%</span>
            </div>
          </div>

          {/* Studio Badges */}
          <div className="mt-4 hidden sm:flex items-center gap-3 text-[11px] text-[#7E8694]">
            <span className="flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-[#C5A859]" />
              <span>Full-Body Electric</span>
            </span>
            <span>&bull;</span>
            <span className="flex items-center gap-1">
              <Zap className="w-3 h-3 text-[#C5A859]" />
              <span>Overdrive Resonance</span>
            </span>
          </div>
        </div>
      </div>

      {/* FOOTER NOTE: Skip hint */}
      <div className="w-full text-center pb-2 z-10">
        <p className="text-[11px] text-[#58606D] tracking-wider">
          Tap anywhere or click <span className="text-[#C5A859] font-medium">Skip</span> to jump straight to the site
        </p>
      </div>
    </div>
  );
};
