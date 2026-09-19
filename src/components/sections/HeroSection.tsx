import React, { useState, useRef } from "react";
import { SITE_CONFIG } from "../../config/siteConfig";
import { Volume2, VolumeX, ArrowRight, MessageCircle } from "lucide-react";

interface HeroSectionProps {
  onOpenDemoModal: (programName?: string) => void;
  onOpenVisitingCard?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenDemoModal }) => {
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-[88vh] sm:min-h-[92vh] flex items-center pt-24 sm:pt-28 md:pt-32 pb-16 sm:pb-20 bg-[#141518] overflow-hidden border-b border-[#252830]"
    >
      {/* Background Video with Bright Daylight Illumination and Balanced Overlay */}
      <div className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          src="/assets/videos/electric-guitar-bright.mp4"
          poster="/assets/electric-guitar-bright-thumb.jpg"
          autoPlay
          loop
          muted={isMuted}
          playsInline
          className="w-full h-full object-cover object-center brightness-105 contrast-105"
        >
          <source src="/assets/videos/electric-guitar-bright.mp4" type="video/mp4" />
          <source src="https://assets.mixkit.co/videos/50297/50297-1080.mp4" type="video/mp4" />
          <source src="https://assets.mixkit.co/videos/50297/50297-720.mp4" type="video/mp4" />
        </video>
        {/* Balanced Translucent Daylight Overlay for High Readability while Keeping the Scene Bright */}
        <div className="absolute inset-0 bg-black/35 bg-gradient-to-b from-black/50 via-black/25 to-[#141518]/85" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12 sm:py-16">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
          {/* Core H1: Music Prowess */}
          <h1 className="font-brand font-bold text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] text-white tracking-tight leading-[1.08] text-center drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)]">
            Music Prowess
          </h1>

          {/* Short Supporting Text */}
          <p className="text-base sm:text-lg md:text-xl text-[#CBD3E1] mt-5 sm:mt-6 leading-relaxed max-w-xl font-sans text-center drop-shadow-[0_2px_12px_rgba(0,0,0,0.7)]">
            A professional music school and studio in Sector 77, Noida.
          </p>

          {/* Only Two CTA Buttons */}
          <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full sm:w-auto">
            {/* Primary CTA */}
            <button
              onClick={() => onOpenDemoModal()}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl text-sm font-semibold text-[#141518] bg-white hover:bg-[#EAE4D9] active:scale-[0.98] transition-all shadow-xs cursor-pointer"
            >
              <span>Book a Demo Class</span>
              <ArrowRight className="w-4 h-4 text-[#141518]/80" />
            </button>

            {/* Secondary CTA */}
            <a
              href={SITE_CONFIG.whatsappLinks.generalEnquiry}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/25 active:scale-[0.98] backdrop-blur-xs transition-all shadow-2xs"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" />
              <span>WhatsApp Us</span>
            </a>
          </div>

          {/* Subtle Studio Note */}
          <div className="mt-8 pt-6 border-t border-white/15 flex flex-wrap items-center justify-center gap-3 text-xs text-[#9DA6B5]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#B39040]" />
            <span>Vocals • Guitar • Keyboard • Tabla • Cajon • Studio Sessions</span>
          </div>
        </div>
      </div>

      {/* Subtle Audio Toggle Control */}
      <div className="absolute bottom-5 right-5 sm:bottom-6 sm:right-8 z-20">
        <button
          onClick={toggleMute}
          className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl bg-black/60 hover:bg-black/80 text-white text-xs font-medium backdrop-blur-md transition-all cursor-pointer border border-white/15 shadow-sm"
          aria-label={isMuted ? "Unmute video sound" : "Mute video sound"}
        >
          {isMuted ? (
            <>
              <VolumeX className="w-3.5 h-3.5 text-white/70" />
              <span>Audio Off</span>
            </>
          ) : (
            <>
              <Volume2 className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
              <span className="text-emerald-300">Audio Playing</span>
            </>
          )}
        </button>
      </div>
    </section>
  );
};
