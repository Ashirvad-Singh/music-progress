import React from "react";

export const VocalIcon: React.FC<{ className?: string }> = ({ className = "w-10 h-10" }) => (
  <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Vintage Studio Ribbon / Capsule Mic */}
    <rect x="18" y="6" width="12" height="18" rx="6" stroke="currentColor" strokeWidth="2.5" />
    {/* Grille lines */}
    <line x1="18" y1="12" x2="30" y2="12" stroke="currentColor" strokeWidth="1.5" />
    <line x1="18" y1="18" x2="30" y2="18" stroke="currentColor" strokeWidth="1.5" />
    <line x1="24" y1="6" x2="24" y2="24" stroke="currentColor" strokeWidth="1.5" />
    {/* Cradle U-Mount */}
    <path d="M12 18C12 25.5 17 30 24 30C31 30 36 25.5 36 18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    {/* Stem and base */}
    <line x1="24" y1="30" x2="24" y2="38" stroke="currentColor" strokeWidth="2.5" />
    <line x1="16" y1="41" x2="32" y2="41" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

export const GuitarIcon: React.FC<{ className?: string }> = ({ className = "w-10 h-10" }) => (
  <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Acoustic Guitar Body */}
    <path
      d="M20 20C16.5 17 14 19 14 24C14 26.5 15.5 28.5 18 29.5C14.5 31.5 13 36 15.5 40C18 43.5 24 44 26 44C28 44 34 43.5 36.5 40C39 36 37.5 31.5 34 29.5C36.5 28.5 38 26.5 38 24C38 19 35.5 17 32 20"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    {/* Soundhole */}
    <circle cx="26" cy="28" r="3.5" stroke="currentColor" strokeWidth="2" />
    {/* Bridge */}
    <rect x="22" y="37" width="8" height="2" rx="1" fill="currentColor" />
    {/* Neck */}
    <line x1="26" y1="20" x2="26" y2="6" stroke="currentColor" strokeWidth="3" />
    {/* Headstock */}
    <path d="M23.5 6L28.5 6L29 3L23 3Z" fill="currentColor" />
  </svg>
);

export const KeyboardIcon: React.FC<{ className?: string }> = ({ className = "w-10 h-10" }) => (
  <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Keyboard Chassis */}
    <rect x="6" y="14" width="36" height="22" rx="3" stroke="currentColor" strokeWidth="2.5" />
    {/* White keys dividers */}
    <line x1="12" y1="14" x2="12" y2="36" stroke="currentColor" strokeWidth="1.5" />
    <line x1="18" y1="14" x2="18" y2="36" stroke="currentColor" strokeWidth="1.5" />
    <line x1="24" y1="14" x2="24" y2="36" stroke="currentColor" strokeWidth="1.5" />
    <line x1="30" y1="14" x2="30" y2="36" stroke="currentColor" strokeWidth="1.5" />
    <line x1="36" y1="14" x2="36" y2="36" stroke="currentColor" strokeWidth="1.5" />
    {/* Black keys */}
    <rect x="9.5" y="14" width="3.5" height="13" rx="1" fill="currentColor" />
    <rect x="15.5" y="14" width="3.5" height="13" rx="1" fill="currentColor" />
    <rect x="27.5" y="14" width="3.5" height="13" rx="1" fill="currentColor" />
    <rect x="33.5" y="14" width="3.5" height="13" rx="1" fill="currentColor" />
  </svg>
);

export const TablaIcon: React.FC<{ className?: string }> = ({ className = "w-10 h-10" }) => (
  <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Bayan (Left Drum / Bass drum) */}
    <ellipse cx="16" cy="18" rx="9" ry="4.5" stroke="currentColor" strokeWidth="2" />
    <ellipse cx="16" cy="18" rx="4" ry="2" fill="currentColor" />
    <path
      d="M7 18C7 26 9 34 16 35C23 34 25 26 25 18"
      stroke="currentColor"
      strokeWidth="2"
    />
    <path d="M10 35C11 38 21 38 22 35" stroke="currentColor" strokeWidth="2" />
    {/* Straps / Thongs lines */}
    <line x1="10" y1="21" x2="13" y2="34" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
    <line x1="22" y1="21" x2="19" y2="34" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />

    {/* Dayan (Right Drum / Treble drum) */}
    <ellipse cx="33" cy="19" rx="7.5" ry="3.5" stroke="currentColor" strokeWidth="2" />
    <ellipse cx="33" cy="19" rx="3" ry="1.5" fill="currentColor" />
    <path
      d="M26 19L27 34C28 36 38 36 39 34L40 19"
      stroke="currentColor"
      strokeWidth="2"
    />
    {/* Gatta tuning blocks */}
    <rect x="25.5" y="25" width="2" height="4" rx="0.5" fill="currentColor" />
    <rect x="39.5" y="25" width="2" height="4" rx="0.5" fill="currentColor" />
  </svg>
);

export const CajonIcon: React.FC<{ className?: string }> = ({ className = "w-10 h-10" }) => (
  <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* 3D Acoustic Box Drum */}
    {/* Front face (Tapa) */}
    <rect x="13" y="14" width="22" height="28" rx="2" stroke="currentColor" strokeWidth="2.5" />
    {/* Tapa top screws/detail dots */}
    <circle cx="16" cy="17" r="0.8" fill="currentColor" />
    <circle cx="24" cy="17" r="0.8" fill="currentColor" />
    <circle cx="32" cy="17" r="0.8" fill="currentColor" />
    {/* Wooden grain lines */}
    <line x1="17" y1="21" x2="17" y2="38" stroke="currentColor" strokeWidth="1" opacity="0.3" />
    <line x1="31" y1="21" x2="31" y2="38" stroke="currentColor" strokeWidth="1" opacity="0.3" />
    {/* Soundport circle indication */}
    <ellipse cx="24" cy="30" rx="4.5" ry="5.5" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 2" />
    {/* Top seat perspective */}
    <path d="M13 14L20 8H42L35 14" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    {/* Side wall */}
    <path d="M35 14L42 8V33L35 42" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
  </svg>
);

export const renderProgramIcon = (iconName: string, className?: string) => {
  switch (iconName) {
    case "vocals":
      return <VocalIcon className={className} />;
    case "guitar":
      return <GuitarIcon className={className} />;
    case "keyboard":
      return <KeyboardIcon className={className} />;
    case "tabla":
      return <TablaIcon className={className} />;
    case "cajon":
      return <CajonIcon className={className} />;
    default:
      return <GuitarIcon className={className} />;
  }
};
