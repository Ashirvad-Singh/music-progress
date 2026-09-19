import React, { useState } from "react";
import { CrownEmblem } from "./MusicProwessLogo";
import { InstrumentSilhouettes } from "./InstrumentSilhouettes";
import { SITE_CONFIG } from "../../config/siteConfig";
import { Phone, MapPin, Globe, User, RotateCw, X, MessageCircle, ExternalLink } from "lucide-react";

interface VisitingCardModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const VisitingCardModal: React.FC<VisitingCardModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [isFlipped, setIsFlipped] = useState(false);

  if (!isOpen) return null;

  return (
    <div
      id="visiting-card-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
    >
      <div
        id="visiting-card-container"
        className="relative w-full max-w-xl bg-white rounded-2xl p-6 shadow-2xl border border-[#D9CEBA]/50"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#C5A859]" />
            <h3 className="font-brand font-bold text-lg text-[#1C1D20]">
              Official Music Prowess Visiting Card
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-gray-400 hover:text-gray-700 rounded-lg hover:bg-gray-100 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Instructions & Controls */}
        <div className="flex items-center justify-between my-4 text-xs text-gray-500">
          <span>Click card or flip button to view {isFlipped ? "front" : "back details"}</span>
          <button
            onClick={() => setIsFlipped(!isFlipped)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F5EFEB] hover:bg-[#EAE0D1] text-[#2B2B2D] font-medium transition-colors"
          >
            <RotateCw className={`w-3.5 h-3.5 transition-transform duration-500 ${isFlipped ? "rotate-180" : ""}`} />
            Flip to {isFlipped ? "Front" : "Back"}
          </button>
        </div>

        {/* 3D Card Simulation Container */}
        <div
          className="relative w-full aspect-[1.75/1] cursor-pointer perspective-1000 select-none"
          onClick={() => setIsFlipped(!isFlipped)}
        >
          <div
            className={`w-full h-full duration-500 transition-all rounded-xl shadow-lg border border-[#D9CBB0] overflow-hidden ${
              isFlipped ? "bg-[#F7F3EA]" : "bg-[#F5EFEB]"
            }`}
          >
            {!isFlipped ? (
              /* CARD FRONT (Matching 1.png) */
              <div className="relative w-full h-full flex items-center justify-between p-6 sm:p-8 bg-[#F6F2E9]">
                {/* Left Side: Musical Instrument Silhouettes border */}
                <div className="w-14 sm:w-16 h-full flex items-center justify-center border-r border-[#E0D7C4]/70 pr-3">
                  <InstrumentSilhouettes color="#525760" className="h-full scale-90" />
                </div>

                {/* Center / Right: Brand Name & Vintage Crown */}
                <div className="flex-1 flex flex-col items-center justify-center text-center px-4">
                  <CrownEmblem className="w-20 h-20 sm:w-24 sm:h-24 mb-3" />
                  <h2 className="font-brand font-extrabold text-2xl sm:text-3xl tracking-[0.24em] text-[#212328] uppercase">
                    MUSIC PROWESS
                  </h2>
                  <p className="font-sans text-xs sm:text-sm tracking-[0.22em] text-[#555A64] font-semibold mt-1">
                    Music Classes &times; Studio
                  </p>
                  <p className="font-sans text-[10px] text-[#8C929E] tracking-wider uppercase mt-4">
                    Sector 77, Noida
                  </p>
                </div>
              </div>
            ) : (
              /* CARD BACK (Matching 2.png) */
              <div className="relative w-full h-full flex items-center justify-between p-6 sm:p-8 bg-[#FAF6EE]">
                {/* Left Area: Logo + Contact Info */}
                <div className="flex-1 flex flex-col justify-between h-full pr-4">
                  {/* Top: Mini Brand Lockup */}
                  <div className="flex items-center gap-3">
                    <CrownEmblem className="w-10 h-10 flex-shrink-0" />
                    <div>
                      <h4 className="font-brand font-bold text-sm tracking-[0.18em] text-[#212328] uppercase">
                        MUSIC PROWESS
                      </h4>
                      <p className="font-sans text-[9px] tracking-wider text-[#636A76] font-medium">
                        Music Classes &times; Studio
                      </p>
                    </div>
                  </div>

                  {/* Middle: Founder & Title */}
                  <div className="my-2 pl-1">
                    <div className="flex items-center gap-1.5 text-[#1C1D21]">
                      <User className="w-4 h-4 text-[#C5A859]" />
                      <span className="font-brand font-extrabold text-base sm:text-lg tracking-wider text-[#1C1D21]">
                        {SITE_CONFIG.founder.name}
                      </span>
                    </div>
                    <p className="font-sans text-xs font-semibold text-[#8B733B] tracking-wider ml-5">
                      {SITE_CONFIG.founder.title}
                    </p>
                  </div>

                  {/* Bottom: Contact & Exact Address */}
                  <div className="space-y-1.5 text-xs text-[#3E4249] pl-1 font-medium">
                    <div className="flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-[#C5A859] flex-shrink-0" />
                      <span className="font-semibold text-[#1C1D20]">{SITE_CONFIG.contact.phone}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Globe className="w-3.5 h-3.5 text-[#C5A859] flex-shrink-0" />
                      <span>{SITE_CONFIG.contact.website}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <MapPin className="w-3.5 h-3.5 text-[#C5A859] flex-shrink-0 mt-0.5" />
                      <span className="text-[11px] leading-tight text-[#4E545E]">
                        {SITE_CONFIG.location.fullAddress}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right Side: Musical Instrument Silhouettes border */}
                <div className="w-14 sm:w-16 h-full flex items-center justify-center border-l border-[#E0D7C4]/70 pl-3">
                  <InstrumentSilhouettes color="#525760" className="h-full scale-90" />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-5 pt-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-gray-500">
            Address verified at Prateek Wisteria, Sector 77, Noida
          </div>
          <div className="flex items-center gap-2">
            <a
              href={`tel:${SITE_CONFIG.contact.phone}`}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-800 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#C5A859]" />
              Call Now
            </a>
            <a
              href={SITE_CONFIG.whatsappLinks.generalEnquiry}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-[#25D366] hover:bg-[#20BE5A] text-white shadow-sm transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
