import React from "react";
import { SITE_CONFIG } from "../../config/siteConfig";
import { OfficialLogo } from "../brand/OfficialLogo";
import { ArrowUp, CreditCard } from "lucide-react";

interface FooterProps {
  onOpenVisitingCard: () => void;
  onOpenDemoModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenVisitingCard,
  onOpenDemoModal,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#141518] text-[#E0E3EB] pt-14 pb-10 border-t border-[#252830]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#252830]">
          {/* Brand Column */}
          <div className="md:col-span-6 space-y-4">
            <div className="flex items-center">
              <OfficialLogo size="md" variant="emblem" theme="dark" showTagline={false} hideText={true} />
            </div>
            <p className="text-xs text-[#B39040] uppercase tracking-[0.18em] font-semibold">
              {SITE_CONFIG.tagline} • Sector 77, Noida
            </p>
            <p className="text-xs text-[#8A919E] max-w-sm leading-relaxed font-sans">
              A professional music school and recording studio dedicated to personal mentorship, genuine instrument mastery, and live stage performance.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B39040] block">
              Navigation
            </span>
            <ul className="space-y-2 text-xs text-[#B0B7C4]">
              <li>
                <a href="#hero" className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About Academy
                </a>
              </li>
              <li>
                <a href="#classes" className="hover:text-white transition-colors">
                  5 Music Disciplines
                </a>
              </li>
              <li>
                <a href="#studio" className="hover:text-white transition-colors">
                  Studio Environment
                </a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-white transition-colors">
                  Why Music Prowess
                </a>
              </li>
              <li>
                <a href="#faculty" className="hover:text-white transition-colors">
                  Faculty & Founder
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Contact & Location
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Actions */}
          <div className="md:col-span-3 space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B39040] block">
              Get in Touch
            </span>
            <p className="text-xs text-[#8A919E]">
              {SITE_CONFIG.location.apartment}, {SITE_CONFIG.location.sector}, Noida
            </p>
            <p className="text-xs font-medium text-white">
              {SITE_CONFIG.contact.phoneDisplay} (Primary)
            </p>
            <p className="text-xs font-medium text-white">
              {SITE_CONFIG.contact.secondaryPhone} (Secondary)
            </p>

            <div className="pt-2 flex flex-col gap-2">
              <button
                onClick={() => onOpenDemoModal()}
                className="w-full py-2.5 px-3 rounded-xl text-xs font-semibold text-[#141518] bg-white hover:bg-[#EAE4D9] transition-colors text-center cursor-pointer"
              >
                Book a Demo Class
              </button>

              <button
                onClick={onOpenVisitingCard}
                className="w-full py-2 px-3 rounded-xl text-xs font-medium text-[#C5A859] border border-[#3D424E] hover:bg-[#252830] transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <CreditCard className="w-3.5 h-3.5" />
                <span>Digital Visiting Card</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#737A88]">
          <div>
            &copy; {new Date().getFullYear()} Music Prowess. Lead Mentor: Manoj Punj. All rights reserved.
          </div>

          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-1 text-xs text-[#8A919E] hover:text-white transition-colors cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
