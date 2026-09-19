import React from "react";
import { Section, SectionHeader } from "../common/Section";
import { SITE_CONFIG } from "../../config/siteConfig";
import { Sparkles, Users, Music } from "lucide-react";

interface AboutSectionProps {
  onOpenVisitingCard: () => void;
  onOpenDemoModal: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  onOpenVisitingCard,
  onOpenDemoModal,
}) => {
  const pillars = [
    {
      icon: <Users className="w-5 h-5 text-[#B39040]" />,
      title: "1-on-1 & Group Classes",
      description:
        "Both individual 1-on-1 private mentorship and interactive small group class options are available to match your pace and learning preference.",
    },
    {
      icon: <Music className="w-5 h-5 text-[#B39040]" />,
      title: "Real Studio Experience",
      description:
        "Practice with professional instruments, high-definition studio microphones, and acoustic isolation for authentic ear training.",
    },
    {
      icon: <Sparkles className="w-5 h-5 text-[#B39040]" />,
      title: "Stage & Recital Readiness",
      description:
        "Regular performance recitals help students transition from solitary bedroom practice to confident live musicianship.",
    },
  ];

  return (
    <Section id="about" background="white">
      <SectionHeader
        label="About Music Prowess"
        title="Where Technique Meets Artistry"
        description="Founded in Sector 77, Noida, Music Prowess was created to offer an inspiring sanctuary for students, working professionals, and passionate music lovers."
      />

      {/* 3 Unified Editorial Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
        {pillars.map((pillar, idx) => (
          <div
            key={idx}
            className="bg-[#FAF8F5] rounded-2xl p-6 sm:p-8 border border-[#EAE4D9] shadow-xs hover:border-[#B39040]/50 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-white border border-[#EAE4D9] flex items-center justify-center mb-5 shadow-2xs">
                {pillar.icon}
              </div>
              <h3 className="font-brand font-semibold text-lg text-[#141518] tracking-tight">
                {pillar.title}
              </h3>
              <p className="text-sm text-[#666D7A] mt-2.5 leading-relaxed font-sans">
                {pillar.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Founder & Studio Location Note */}
      <div className="mt-10 sm:mt-12 p-6 sm:p-8 rounded-2xl bg-[#FAF8F5] border border-[#EAE4D9] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
        <div>
          <span className="text-xs uppercase tracking-[0.16em] font-semibold text-[#B39040] block mb-1">
            Studio Headquarters
          </span>
          <p className="font-brand font-medium text-base text-[#141518]">
            {SITE_CONFIG.location.apartment}, {SITE_CONFIG.location.sector}, Noida
          </p>
          <p className="text-xs text-[#666D7A] mt-1 font-sans">
            Founder & Lead Mentor: {SITE_CONFIG.founder.name} • {SITE_CONFIG.location.operatingHours}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onOpenDemoModal}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-[#141518] hover:bg-[#2A2C33] transition-colors cursor-pointer shadow-2xs"
          >
            <span>Book Trial</span>
          </button>
        </div>
      </div>
    </Section>
  );
};
