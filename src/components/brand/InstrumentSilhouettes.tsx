import React from "react";

interface InstrumentSilhouettesProps {
  className?: string;
  color?: string;
  variant?: "vertical-strip" | "grid" | "subtle-watermark";
}

/**
 * Recreates the musical instrument silhouette border seen on the
 * Music Prowess visiting card and brand assets.
 */
export const InstrumentSilhouettes: React.FC<InstrumentSilhouettesProps> = ({
  className = "",
  color = "#4A4D52",
  variant = "vertical-strip",
}) => {
  // Collection of classic musical silhouettes
  const instruments = [
    // Drum / Snare
    (
      <svg key="drum" viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
        <ellipse cx="12" cy="7" rx="9" ry="3.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path d="M3 7v10c0 1.9 4 3.5 9 3.5s9-1.6 9-3.5V7" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path d="M3 10.5l9 3 9-3M3 13.5l9 3 9-3" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    ),
    // Electric Guitar
    (
      <svg key="eguitar" viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
        <path d="M19.5 2.5a1.5 1.5 0 00-2.1 0l-1.9 1.9-2-2-1.4 1.4 2 2-6.5 6.5c-.8-.2-1.8 0-2.5.6l-.3.3c-1.2 1.2-1.2 3.1 0 4.2l.7.7-2.1 2.1c-.4.4-.4 1 0 1.4l.7.7c.4.4 1 .4 1.4 0l2.1-2.1.7.7c1.2 1.2 3.1 1.2 4.2 0l.3-.3c.6-.7.8-1.7.6-2.5l6.5-6.5 2 2 1.4-1.4-2-2 1.9-1.9a1.5 1.5 0 000-2.1l-.8-.8z" />
      </svg>
    ),
    // Vinyl Record
    (
      <svg key="vinyl" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-7 h-7">
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="2" fill="currentColor" />
      </svg>
    ),
    // Saxophone / Brass Horn
    (
      <svg key="sax" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-7 h-7">
        <path d="M7 3v6a5 5 0 005 5h1a4 4 0 004-4V6a3 3 0 00-3-3H7z" />
        <path d="M16 6h4l1 3h-5M10 7h2M10 10h2M10 13h2" />
        <circle cx="15" cy="18" r="3" />
      </svg>
    ),
    // Headphones
    (
      <svg key="headphones" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-7 h-7">
        <path d="M3 14h3a2 2 0 012 2v3a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a9 9 0 0118 0v5a2 2 0 01-2 2h-1a2 2 0 01-2-2v-3a2 2 0 012-2h3" />
      </svg>
    ),
    // Violin / Cello
    (
      <svg key="violin" viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
        <path d="M12 2a1 1 0 00-1 1v2c-2.2 0-4 1.8-4 4 0 1.2.5 2.2 1.3 3-.8.8-1.3 1.8-1.3 3 0 2.2 1.8 4 4 4v2a1 1 0 002 0v-2c2.2 0 4-1.8 4-4 0-1.2-.5-2.2-1.3-3 .8-.8 1.3-1.8 1.3-3 0-2.2-1.8-4-4-4V3a1 1 0 00-1-1zm0 5a2 2 0 012 2c0 .7-.3 1.3-.8 1.7L12 12l-1.2-1.3A2 2 0 0110 9a2 2 0 012-2z" />
      </svg>
    ),
    // French Horn / Trumpet
    (
      <svg key="trumpet" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-7 h-7">
        <path d="M2 13h13l6-5v10l-6-5H2v-2z" />
        <path d="M6 10v6M9 10v6M12 10v6" />
      </svg>
    ),
    // Classical Harp
    (
      <svg key="harp" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-7 h-7">
        <path d="M6 3v18h2c6 0 11-4 11-10 0-4-3-7-7-8H6z" />
        <path d="M9 5v14M12 7v12M15 9v10" strokeWidth="1.2" />
      </svg>
    ),
    // Acoustic Guitar
    (
      <svg key="acoustic" viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
        <path d="M19 3a2 2 0 00-2 2v2l-4 4c-.7-.3-1.5-.4-2.3-.3-1.2.2-2.3.9-3 1.8l-1.4 1.4c-1.6 1.6-1.6 4.2 0 5.8 1.6 1.6 4.2 1.6 5.8 0l1.4-1.4c.9-.7 1.6-1.8 1.8-3 .1-.8 0-1.6-.3-2.3l4-4h2a2 2 0 002-2V3h-4zm-8.5 12a1.5 1.5 0 110-3 1.5 1.5 0 010 3z" />
      </svg>
    ),
    // Musical Notes
    (
      <svg key="notes" viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
        <path d="M9 18V5l12-2v13M9 18a3 3 0 11-6 0 3 3 0 016 0zm12 0a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  ];

  if (variant === "vertical-strip") {
    return (
      <div 
        className={`flex flex-col items-center justify-around py-4 opacity-75 select-none pointer-events-none ${className}`}
        style={{ color }}
        aria-hidden="true"
      >
        {instruments.map((icon, idx) => (
          <div 
            key={idx} 
            className="my-3 transition-transform duration-300 hover:scale-110 flex items-center justify-center"
          >
            {icon}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div 
      className={`grid grid-cols-5 md:grid-cols-10 gap-6 opacity-60 select-none pointer-events-none ${className}`}
      style={{ color }}
      aria-hidden="true"
    >
      {instruments.map((icon, idx) => (
        <div key={idx} className="flex items-center justify-center p-2">
          {icon}
        </div>
      ))}
    </div>
  );
};
