import React from "react";
import { OfficialLogo, OfficialLogoProps } from "./OfficialLogo";

export { OfficialLogo };
export type { OfficialLogoProps };

export interface LogoProps {
  size?: "sm" | "md" | "lg" | "xl";
  variant?: "full" | "emblem" | "horizontal" | "card";
  theme?: "dark" | "light" | "gold";
  className?: string;
  showTagline?: boolean;
}

/**
 * Official Royal Crown Vintage Logo Emblem
 * Uses the exact attached official image directly to strictly respect user branding rules.
 */
export const CrownEmblem: React.FC<{
  className?: string;
  goldColor?: string;
  accentColor?: string;
  alt?: string;
}> = ({
  className = "w-12 h-auto",
  alt = "Music Prowess Official Royal Crown Insignia",
}) => {
  return (
    <img
      src="/assets/royal-crown-vintage-logo.png"
      srcSet="/assets/royal-crown-vintage-logo.png 1x, /assets/royal-crown-vintage-logo.png 2x"
      alt={alt}
      width={400}
      height={380}
      loading="eager"
      decoding="async"
      className={`object-contain ${className}`}
      style={{
        aspectRatio: "400 / 380",
        filter: "drop-shadow(0 2px 6px rgba(0, 0, 0, 0.18))",
      }}
    />
  );
};

/**
 * MusicProwessLogo wrapper component that delegates directly to OfficialLogo
 */
export const MusicProwessLogo: React.FC<LogoProps> = ({
  size = "md",
  variant = "horizontal",
  theme = "light",
  className = "",
  showTagline = true,
}) => {
  return (
    <OfficialLogo
      size={size}
      variant={variant === "card" ? "horizontal" : variant}
      theme={theme}
      className={className}
      showTagline={showTagline}
      priority
    />
  );
};
