import React from "react";
import royalCrownVintageLogo from "../../assets/royal-crown-vintage-logo.png";

export interface OfficialLogoProps {
  size?: "xs" | "sm" | "md" | "lg" | "xl" | "hero";
  variant?: "emblem" | "horizontal" | "full";
  theme?: "light" | "dark" | "gold";
  className?: string;
  showTagline?: boolean;
  priority?: boolean;
  hideText?: boolean;
}

export const OfficialLogo: React.FC<OfficialLogoProps> = ({
  size = "md",
  variant = "horizontal",
  theme = "light",
  className = "",
  showTagline = false,
  priority = false,
  hideText = true,
}) => {
  // Sized up to ensure the detailed emblem and inscribed "MUSIC PROWESS" banner are prominently legible
  const emblemDimensions = {
    xs: "w-10 h-10 max-h-10",
    sm: "w-14 h-14 sm:w-16 sm:h-16",
    md: "w-18 h-18 sm:w-20 sm:h-20",
    lg: "w-24 h-24 sm:w-28 sm:h-28",
    xl: "w-32 h-32 sm:w-36 sm:h-36",
    hero: "w-36 h-36 sm:w-44 sm:h-44 md:w-52 md:h-52",
  };

  const titleSizes = {
    xs: "text-xs tracking-[0.18em]",
    sm: "text-sm sm:text-base tracking-[0.2em]",
    md: "text-lg tracking-[0.22em]",
    lg: "text-2xl tracking-[0.24em]",
    xl: "text-3xl tracking-[0.26em]",
    hero: "text-3xl sm:text-4xl md:text-5xl tracking-[0.25em]",
  };

  const taglineSizes = {
    xs: "text-[9px] tracking-[0.12em]",
    sm: "text-[10px] tracking-[0.14em]",
    md: "text-xs tracking-[0.16em]",
    lg: "text-xs tracking-[0.18em]",
    xl: "text-sm tracking-[0.2em]",
    hero: "text-xs sm:text-sm tracking-[0.2em]",
  };

  const isDark = theme === "dark";

  // Official logo image element matching the exact uploaded Royal Crown Vintage Logo
  const renderLogoImage = (imgSizeClass: string, additionalClasses = "") => (
    <img
      src={royalCrownVintageLogo}
      alt="Music Prowess Official Royal Crown Logo"
      width={512}
      height={512}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      className={`object-contain transition-transform duration-300 ${imgSizeClass} ${additionalClasses}`}
      style={{
        aspectRatio: "1 / 1",
        filter: isDark 
          ? "drop-shadow(0 2px 8px rgba(197, 168, 89, 0.25))" 
          : "drop-shadow(0 1px 3px rgba(0, 0, 0, 0.12))",
      }}
    />
  );

  if (variant === "emblem") {
    return (
      <div className={`inline-flex items-center justify-center ${className}`}>
        {renderLogoImage(emblemDimensions[size])}
      </div>
    );
  }

  if (variant === "full") {
    if (hideText) {
      return (
        <div className={`inline-flex items-center justify-center ${className}`}>
          {renderLogoImage(emblemDimensions[size])}
        </div>
      );
    }
    return (
      <div className={`flex flex-col items-center text-center ${className}`}>
        {renderLogoImage(emblemDimensions[size])}
        <div className="mt-2.5">
          <span
            className={`font-brand font-bold uppercase block leading-none ${titleSizes[size]} ${
              isDark ? "text-white" : "text-[#1C1D20]"
            }`}
          >
            MUSIC PROWESS
          </span>
          {showTagline && (
            <span
              className={`font-sans block mt-1 font-medium ${taglineSizes[size]} ${
                isDark ? "text-[#C5A859]" : "text-[#656A74]"
              }`}
            >
              Music Classes &times; Studio
            </span>
          )}
        </div>
      </div>
    );
  }

  // Horizontal variant (for navbar and mobile menu)
  if (hideText) {
    return (
      <div className={`inline-flex items-center ${className}`}>
        {renderLogoImage(emblemDimensions[size], "hover:scale-105")}
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-2.5 sm:gap-3.5 ${className}`}>
      <div className="flex-shrink-0">
        {renderLogoImage(emblemDimensions[size], "hover:scale-105")}
      </div>
      <div className="flex flex-col text-left justify-center">
        <span
          className={`font-brand font-extrabold uppercase leading-tight ${titleSizes[size]} ${
            isDark ? "text-white" : "text-[#1E2024]"
          }`}
        >
          MUSIC PROWESS
        </span>
        {showTagline && (
          <span
            className={`font-sans font-semibold leading-none mt-0.5 ${taglineSizes[size]} ${
              isDark ? "text-[#C5A859]" : "text-[#727885]"
            }`}
          >
            Music Classes &times; Studio
          </span>
        )}
      </div>
    </div>
  );
};
