import React from "react";

export interface SectionProps {
  id?: string;
  className?: string;
  background?: "default" | "alternate" | "white";
  children: React.ReactNode;
}

export interface SectionHeaderProps {
  label?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  className?: string;
}

export const Section: React.FC<SectionProps> = ({
  id,
  className = "",
  background = "default",
  children,
}) => {
  // Consistent section background system
  const bgClasses = {
    default: "bg-[#FAF8F5]",
    alternate: "bg-[#F3EFE8]",
    white: "bg-white",
  };

  return (
    <section
      id={id}
      className={`py-12 sm:py-16 md:py-20 border-b border-[#EAE4D9] transition-colors ${bgClasses[background]} ${className}`}
    >
      {/* Consistent maximum content width and responsive horizontal padding */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {children}
      </div>
    </section>
  );
};

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  label,
  title,
  description,
  align = "center",
  className = "",
}) => {
  const isCenter = align === "center";

  return (
    <div
      className={`max-w-2xl mb-10 sm:mb-12 ${
        isCenter ? "mx-auto text-center" : "text-left"
      } ${className}`}
    >
      {label && (
        <span className="inline-block text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#B39040] mb-2.5">
          {label}
        </span>
      )}

      <h2 className="font-brand font-semibold text-2xl sm:text-3xl md:text-4xl text-[#141518] tracking-tight leading-tight">
        {title}
      </h2>

      {description && (
        <p className="text-sm sm:text-base text-[#666D7A] mt-2.5 leading-relaxed font-sans">
          {description}
        </p>
      )}
    </div>
  );
};
