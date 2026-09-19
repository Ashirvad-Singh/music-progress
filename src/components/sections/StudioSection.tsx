import React from "react";
import { Section, SectionHeader } from "../common/Section";
import { SITE_CONFIG } from "../../config/siteConfig";
import { Mic2, Radio, Music, ArrowRight, MessageCircle, CheckCircle2 } from "lucide-react";

interface StudioSectionProps {
  onOpenDemoModal?: () => void;
}

export const StudioSection: React.FC<StudioSectionProps> = ({ onOpenDemoModal }) => {
  const features = [
    "Acoustically calibrated studio environment for pure sound reproduction",
    "Studio condenser & dynamic microphones for pristine voice & guitar tracking",
    "Critical listening & audio playback to review timing, pitch, and phrasing",
    "Live jamming setups for two-hand keyboards, acoustic guitar, and rhythm",
    "Stage performance rehearsals to build poise and eliminate stage fright",
  ];

  return (
    <Section id="studio" background="white">
      <SectionHeader
        label="The Recording Studio"
        title="Professional Acoustic Environment"
        description="Experience a genuine recording and rehearsal space designed to transition you from bedroom practice to studio-ready musicianship."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Column: Studio Narrative & Checkpoints */}
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-4">
            <h3 className="font-brand font-semibold text-2xl text-[#141518] tracking-tight">
              From Learning to Performing
            </h3>
            <p className="text-sm sm:text-base text-[#666D7A] leading-relaxed font-sans">
              At <strong className="text-[#141518] font-semibold">Music Prowess</strong>, you do not remain trapped in repetitive exercises. Under the mentorship of Founder Manoj Punj, students train with real instruments, practice recording etiquette, and gain real-world confidence.
            </p>
          </div>

          {/* Checklist */}
          <div className="space-y-3">
            {features.map((feature, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#B39040] flex-shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm text-[#4F5562] font-sans">
                  {feature}
                </span>
              </div>
            ))}
          </div>

          {/* Studio Quote Box */}
          <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#EAE4D9] flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-white border border-[#EAE4D9] text-[#B39040] flex items-center justify-center flex-shrink-0">
              <Music className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] uppercase tracking-[0.16em] font-semibold text-[#B39040] block">
                Studio Philosophy
              </span>
              <p className="font-brand text-sm sm:text-base text-[#141518] italic mt-0.5">
                "{SITE_CONFIG.stageBackdropQuote}"
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Studio Card & Booking Callout */}
        <div className="lg:col-span-5 bg-[#FAF8F5] rounded-2xl p-7 sm:p-8 border border-[#EAE4D9] shadow-xs flex flex-col justify-between space-y-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B39040] block mb-2">
              Studio Walkthrough
            </span>
            <h4 className="font-brand font-semibold text-xl text-[#141518] tracking-tight">
              Visit Our Sector 77 Studio
            </h4>
            <p className="text-xs sm:text-sm text-[#666D7A] mt-2.5 leading-relaxed font-sans">
              Meet Founder Manoj Punj at Prateek Wisteria, take a tour of our instruments, and discuss your musical path in person.
            </p>

            <div className="mt-5 p-4 rounded-xl bg-white border border-[#EAE4D9] space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#666D7A]">Location:</span>
                <span className="font-medium text-[#141518]">C 902, Prateek Wisteria</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#666D7A]">Hours:</span>
                <span className="font-medium text-[#141518]">{SITE_CONFIG.location.operatingHours}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#666D7A]">Trial Slot:</span>
                <span className="font-medium text-[#25D366]">Available this week</span>
              </div>
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <button
              onClick={() => onOpenDemoModal && onOpenDemoModal()}
              className="w-full py-3 px-4 rounded-xl text-xs font-semibold uppercase tracking-wider text-white bg-[#141518] hover:bg-[#2A2C33] active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs"
            >
              <span>Book a Studio Trial</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href={`https://wa.me/${SITE_CONFIG.contact.whatsappRaw}?text=${encodeURIComponent(
                "Hello Manoj Sir! I would like to visit Music Prowess studio in Sector 77, Noida and book a trial session."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold text-[#141518] bg-white border border-[#D5CBB9] hover:bg-[#F3EFE8] transition-all flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
};
