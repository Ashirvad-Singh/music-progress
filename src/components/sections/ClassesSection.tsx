import React from "react";
import { Section, SectionHeader } from "../common/Section";
import { SITE_CONFIG } from "../../config/siteConfig";
import { renderProgramIcon } from "../brand/InstrumentIcons";
import { ArrowRight, MessageCircle } from "lucide-react";

interface ClassesSectionProps {
  onSelectProgram: (programName: string) => void;
}

export const ClassesSection: React.FC<ClassesSectionProps> = ({
  onSelectProgram,
}) => {
  return (
    <Section id="classes" background="default">
      <SectionHeader
        label="Classes & Programs"
        title="5 Core Musical Disciplines"
        description="Comprehensive training designed for beginners, young learners, working adults, and advancing musicians in Sector 77, Noida."
      />

      {/* Unified 5-Card Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 sm:gap-6">
        {SITE_CONFIG.programs.map((prog) => (
          <div
            key={prog.id}
            className="bg-white rounded-2xl p-6 border border-[#EAE4D9] shadow-xs hover:border-[#B39040]/60 hover:shadow-md transition-all duration-300 flex flex-col justify-between group"
          >
            <div>
              {/* Subtle Gold-Accented Icon Badge */}
              <div className="w-12 h-12 rounded-xl bg-[#FAF8F5] border border-[#EAE4D9] text-[#B39040] flex items-center justify-center mb-5 transition-colors group-hover:bg-[#B39040]/10">
                {renderProgramIcon(prog.iconName, "w-6 h-6")}
              </div>

              {/* Title & Subtitle */}
              <h3 className="font-brand font-semibold text-lg text-[#141518] tracking-tight">
                {prog.name}
              </h3>
              <p className="text-xs font-medium text-[#B39040] mt-1 tracking-wide">
                {prog.subtitle}
              </p>

              {/* Description */}
              <p className="text-xs text-[#666D7A] mt-3 leading-relaxed font-sans">
                {prog.description}
              </p>
            </div>

            {/* Consistent Card Action Buttons */}
            <div className="mt-6 pt-4 border-t border-[#EAE4D9]/80 flex flex-col gap-2">
              <button
                onClick={() => onSelectProgram(prog.name)}
                className="w-full py-2.5 px-3 rounded-xl bg-[#141518] hover:bg-[#2A2C33] active:scale-[0.98] text-white text-xs font-semibold tracking-wider transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>Book Demo</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <a
                href={`https://wa.me/${SITE_CONFIG.contact.whatsappRaw}?text=${encodeURIComponent(
                  `Hi Manoj Sir! I am interested in ${prog.name} classes at Music Prowess, Sector 77, Noida. Please share slot details.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2 px-2 rounded-xl text-[11px] font-medium text-[#666D7A] hover:text-[#141518] hover:bg-[#FAF8F5] text-center transition-colors flex items-center justify-center gap-1.5"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};
