import React from "react";
import { Section, SectionHeader } from "../common/Section";
import { SITE_CONFIG } from "../../config/siteConfig";
import { 
  UserCheck, 
  Award, 
  Sliders, 
  Mic2, 
  Users,
  Sparkles
} from "lucide-react";

interface WhyChooseUsSectionProps {
  onOpenDemoModal: () => void;
}

export const WhyChooseUsSection: React.FC<WhyChooseUsSectionProps> = ({
  onOpenDemoModal,
}) => {
  const getHighlightIcon = (id: string) => {
    switch (id) {
      case "personalised":
        return <UserCheck className="w-5 h-5 text-[#B39040]" />;
      case "expert":
        return <Award className="w-5 h-5 text-[#B39040]" />;
      case "studio":
        return <Sliders className="w-5 h-5 text-[#B39040]" />;
      case "stage":
        return <Mic2 className="w-5 h-5 text-[#B39040]" />;
      case "all-ages":
        return <Users className="w-5 h-5 text-[#B39040]" />;
      default:
        return <Sparkles className="w-5 h-5 text-[#B39040]" />;
    }
  };

  return (
    <Section id="why-us" background="default">
      <SectionHeader
        label="Why Music Prowess"
        title="Built For Real Musical Growth"
        description="We cultivate true musicianship, disciplined ear training, and performance poise in an inspiring, supportive setting."
      />

      {/* 5 Distinct Cards in Consistent Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 sm:gap-6">
        {SITE_CONFIG.highlights.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl p-6 sm:p-7 border border-[#EAE4D9] shadow-xs hover:border-[#B39040]/60 hover:shadow-md transition-all duration-300 flex flex-col items-start justify-start text-left"
          >
            {/* Subtle Icon Badge */}
            <div className="w-11 h-11 rounded-xl bg-[#FAF8F5] border border-[#EAE4D9] flex items-center justify-center mb-5">
              {getHighlightIcon(item.id)}
            </div>

            <h3 className="font-brand font-semibold text-base text-[#141518] tracking-tight">
              {item.title}
            </h3>

            <p className="text-xs text-[#666D7A] mt-2.5 leading-relaxed font-sans">
              {item.description}
            </p>
          </div>
        ))}
      </div>

      {/* Bottom Subtle Callout */}
      <div className="mt-10 sm:mt-12 text-center">
        <button
          onClick={onOpenDemoModal}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-semibold uppercase tracking-wider text-white bg-[#141518] hover:bg-[#2A2C33] active:scale-[0.98] transition-all cursor-pointer shadow-xs"
        >
          <span>Schedule a Free Trial Session</span>
        </button>
      </div>
    </Section>
  );
};
