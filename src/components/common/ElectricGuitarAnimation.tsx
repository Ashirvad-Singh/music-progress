import React from "react";

interface ElectricGuitarAnimationProps {
  progress: number; // 0 to 100
  isStrumming: boolean;
  prefersReducedMotion?: boolean;
}

export const ElectricGuitarAnimation: React.FC<ElectricGuitarAnimationProps> = ({
  progress,
  isStrumming,
  prefersReducedMotion = false,
}) => {
  // 6 vertical strings extending from nut down to bridge saddles
  const strings = [
    { id: "E6", name: "Low E", nutX: 98, bridgeX: 94, gauge: 2.8, color: "#D4AF37", wound: true },
    { id: "A5", name: "A", nutX: 103, bridgeX: 100, gauge: 2.3, color: "#DFCA88", wound: true },
    { id: "D4", name: "D", nutX: 108, bridgeX: 107, gauge: 1.8, color: "#E9D8A6", wound: true },
    { id: "G3", name: "G", nutX: 112, bridgeX: 113, gauge: 1.4, color: "#F3E7C4", wound: false },
    { id: "B2", name: "B", nutX: 117, bridgeX: 120, gauge: 1.1, color: "#FCF6E5", wound: false },
    { id: "E1", name: "High e", nutX: 122, bridgeX: 126, gauge: 0.9, color: "#FFFFFF", wound: false },
  ];

  // Pick movement calculation: sweeps across the strings vertically over the pickups
  const pickY = 310 + ((progress % 40) / 40) * 110;
  const pickX = 92 + Math.sin(progress * 0.4) * 26;

  // Active vibration magnitude
  const isVibrating = (isStrumming || (progress > 15 && progress < 99)) && !prefersReducedMotion;

  return (
    <div className="relative w-full max-w-[240px] sm:max-w-[260px] mx-auto py-1 select-none flex flex-col items-center">
      {/* Ambient Electric Amplifier Backlight Aura */}
      <div 
        className="absolute inset-0 bg-[#C5A859]/15 rounded-full blur-3xl pointer-events-none transition-opacity duration-300"
        style={{ opacity: 0.25 + (progress / 100) * 0.65 }}
      />

      <svg
        viewBox="0 0 220 580"
        className="w-full h-auto max-h-[380px] drop-shadow-[0_12px_28px_rgba(0,0,0,0.85)]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Full-body Vertical Electric Guitar Animation"
      >
        <defs>
          {/* Multi-tier Rich Sunburst Body Finish */}
          <radialGradient id="sunburstBody" cx="50%" cy="65%" r="60%">
            <stop offset="0%" stopColor="#F5BF4F" />
            <stop offset="35%" stopColor="#C87D20" />
            <stop offset="65%" stopColor="#5B2909" />
            <stop offset="88%" stopColor="#1E120A" />
            <stop offset="100%" stopColor="#0B0C0E" />
          </radialGradient>

          {/* Body Edge Bevel Shadow */}
          <linearGradient id="bodyBevel" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFE08A" stopOpacity="0.4" />
            <stop offset="50%" stopColor="#7A4211" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.9" />
          </linearGradient>

          {/* 3-Ply Pearloid Vintage Pickguard */}
          <linearGradient id="pickguardGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FCFBF7" />
            <stop offset="50%" stopColor="#EFE8D8" />
            <stop offset="100%" stopColor="#D8CCA8" />
          </linearGradient>

          {/* Brazilian Rosewood Fretboard */}
          <linearGradient id="rosewoodFretboard" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#251614" />
            <stop offset="30%" stopColor="#3B221E" />
            <stop offset="70%" stopColor="#301A16" />
            <stop offset="100%" stopColor="#201210" />
          </linearGradient>

          {/* Maple Headstock & Neck Backing */}
          <linearGradient id="mapleWood" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#D4A76A" />
            <stop offset="50%" stopColor="#E8C793" />
            <stop offset="100%" stopColor="#C49658" />
          </linearGradient>

          {/* Chrome Hardware Shine */}
          <linearGradient id="chromeShine" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#B0B6C2" />
            <stop offset="30%" stopColor="#FFFFFF" />
            <stop offset="65%" stopColor="#8C94A2" />
            <stop offset="100%" stopColor="#5E6573" />
          </linearGradient>

          {/* Electric Voltage Spark Glow */}
          <filter id="voltageGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="stringVibeGlow" x="-30%" y="-10%" width="160%" height="120%">
            <feGaussianBlur stdDeviation="1.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* ======================================================== */}
        {/* 1. GUITAR HEADSTOCK (Top: Y = 12 to 85)                   */}
        {/* ======================================================== */}
        <g id="headstock">
          {/* Classic Asymmetrical Contoured Headstock */}
          <path
            d="M93 85 L85 45 C82 30 90 14 108 14 C122 14 135 24 136 38 L138 52 C140 65 132 80 127 85 Z"
            fill="url(#mapleWood)"
            stroke="#4A2F17"
            strokeWidth="1.2"
          />

          {/* Front Face Obsidian Veneer */}
          <path
            d="M94 84 L87 47 C85 34 92 18 108 18 C120 18 132 26 133 39 L135 52 C137 63 130 78 126 84 Z"
            fill="#15161A"
            stroke="#C5A859"
            strokeWidth="0.8"
            strokeOpacity="0.6"
          />

          {/* Royal Crown Mini Emblem on Headstock */}
          <g transform="translate(103, 26) scale(0.35)">
            <path
              d="M0 16 L4 6 L10 11 L16 3 L22 11 L28 6 L32 16 Z"
              fill="#C5A859"
              stroke="#FFF2D1"
              strokeWidth="0.8"
            />
            <circle cx="16" cy="19" r="1.5" fill="#FFE8A3" />
          </g>

          {/* Truss Rod Cover Plate */}
          <path d="M106 58 L114 58 L112 74 L108 74 Z" fill="#202227" stroke="#3A3E48" strokeWidth="0.6" />
          <circle cx="110" cy="62" r="0.8" fill="#D1D5DB" />

          {/* 6 Chrome Tuning Machine Pegs (3 Left, 3 Right) */}
          {/* Left Pegs */}
          {[
            { y: 35, postX: 86, pegX: 74 },
            { y: 50, postX: 88, pegX: 76 },
            { y: 65, postX: 91, pegX: 79 },
          ].map((peg, i) => (
            <g key={`peg-l-${i}`}>
              {/* Shaft */}
              <line x1={peg.postX} y1={peg.y} x2={peg.pegX + 4} y2={peg.y} stroke="url(#chromeShine)" strokeWidth="2.2" />
              {/* Washer & Post */}
              <circle cx={peg.postX} cy={peg.y} r="2.8" fill="url(#chromeShine)" stroke="#3A3E48" strokeWidth="0.5" />
              {/* Peg Key */}
              <rect x={peg.pegX - 4} y={peg.y - 3} width="8" height="6" rx="2" fill="url(#chromeShine)" stroke="#2B2F38" strokeWidth="0.6" />
            </g>
          ))}

          {/* Right Pegs */}
          {[
            { y: 35, postX: 134, pegX: 146 },
            { y: 50, postX: 135, pegX: 144 },
            { y: 65, postX: 130, pegX: 141 },
          ].map((peg, i) => (
            <g key={`peg-r-${i}`}>
              <line x1={peg.postX} y1={peg.y} x2={peg.pegX - 4} y2={peg.y} stroke="url(#chromeShine)" strokeWidth="2.2" />
              <circle cx={peg.postX} cy={peg.y} r="2.8" fill="url(#chromeShine)" stroke="#3A3E48" strokeWidth="0.5" />
              <rect x={peg.pegX - 4} y={peg.y - 3} width="8" height="6" rx="2" fill="url(#chromeShine)" stroke="#2B2F38" strokeWidth="0.6" />
            </g>
          ))}

          {/* Bone String Nut (Y = 85) */}
          <rect x="94" y="84" width="32" height="4" rx="1" fill="#FAF6EE" stroke="#3D2E1C" strokeWidth="0.8" />
        </g>

        {/* ======================================================== */}
        {/* 2. GUITAR BODY (Bottom: Y = 250 to 555)                  */}
        {/* Rendered before neck so neck overlays cleanly at joint   */}
        {/* ======================================================== */}
        <g id="electricBody">
          {/* Double-Cutaway Contoured Electric Solid Body */}
          <path
            d="M90 270 
               C82 260 70 245 54 252 
               C42 258 45 278 50 292 
               C56 308 66 325 64 345 
               C62 365 52 385 40 410 
               C26 438 20 470 26 502 
               C32 530 55 548 85 554 
               C102 557 118 557 135 554 
               C165 548 188 530 194 502 
               C200 470 194 438 180 410 
               C168 385 158 365 156 345 
               C154 325 164 308 170 292 
               C175 278 178 258 166 252 
               C150 245 138 260 130 270 
               Z"
            fill="url(#sunburstBody)"
            stroke="#C5A859"
            strokeWidth="1.4"
            strokeOpacity="0.5"
            filter="drop-shadow(0 6px 14px rgba(0,0,0,0.6))"
          />

          {/* Edge Bevel Highlight / Body Carve Line */}
          <path
            d="M88 274 
               C80 265 72 252 57 258 
               C48 263 50 280 54 294 
               C60 310 68 328 66 346 
               C64 366 54 386 44 411 
               C31 438 26 468 31 498 
               C37 524 58 542 86 548 
               C102 551 118 551 134 548 
               C162 542 183 524 189 498 
               C194 468 189 438 176 411 
               C166 386 156 366 154 346 
               C152 328 160 310 166 294 
               C170 280 172 263 163 258 
               C148 252 140 265 132 274 
               Z"
            fill="none"
            stroke="url(#bodyBevel)"
            strokeWidth="1.8"
            opacity="0.75"
          />

          {/* Classic 3-Ply Cream Pickguard */}
          <path
            d="M88 280 
               C78 282 66 295 62 315 
               C58 335 64 360 62 385 
               C60 405 50 425 54 445 
               C58 465 72 480 92 484 
               C98 485 105 482 108 475 
               L108 410 L92 410 L92 375 L108 375 L108 335 L92 335 L92 300 L108 300 L108 280 Z"
            fill="url(#pickguardGrad)"
            stroke="#3A3226"
            strokeWidth="1"
            opacity="0.92"
          />
          {/* Pickguard mounting screws */}
          {[
            { x: 66, y: 310 },
            { x: 62, y: 360 },
            { x: 56, y: 420 },
            { x: 75, y: 472 },
            { x: 96, y: 482 },
          ].map((scr, idx) => (
            <circle key={idx} cx={scr.x} cy={scr.y} r="1.2" fill="#8C93A0" stroke="#484E59" strokeWidth="0.4" />
          ))}

          {/* 3 MAGNETIC PICKUPS */}
          {/* Pickup 1: Neck Single-Coil Pickup (Y = 302 to 320) */}
          <g transform="translate(86, 302)">
            <rect width="48" height="18" rx="4" fill="#15171B" stroke="#42351E" strokeWidth="1" />
            {/* 6 Chrome Pole Pieces */}
            {[6, 14, 21, 27, 34, 42].map((px) => (
              <circle key={px} cx={px} cy="9" r="2.2" fill="url(#chromeShine)" />
            ))}
            {/* Pickup glow when progress > 20 */}
            <rect
              width="48"
              height="18"
              rx="4"
              fill="#F5BF4F"
              fillOpacity={progress > 20 ? "0.2" : "0.03"}
              className={progress > 20 && !prefersReducedMotion ? "animate-pulse" : ""}
            />
          </g>

          {/* Pickup 2: Middle Single-Coil Pickup (Y = 345 to 363) */}
          <g transform="translate(86, 345)">
            <rect width="48" height="18" rx="4" fill="#15171B" stroke="#42351E" strokeWidth="1" />
            {[6, 14, 21, 27, 34, 42].map((px) => (
              <circle key={px} cx={px} cy="9" r="2.2" fill="url(#chromeShine)" />
            ))}
            <rect
              width="48"
              height="18"
              rx="4"
              fill="#F5BF4F"
              fillOpacity={progress > 45 ? "0.25" : "0.03"}
              className={progress > 45 && !prefersReducedMotion ? "animate-pulse" : ""}
            />
          </g>

          {/* Pickup 3: Bridge Dual-Coil Humbucker Pickup (Y = 390 to 418) */}
          <g transform="translate(83, 390)">
            <rect width="54" height="28" rx="4" fill="#111317" stroke="#C5A859" strokeWidth="1.2" />
            {/* Coil 1 Polepieces */}
            {[7, 16, 23, 31, 38, 47].map((px) => (
              <circle key={`c1-${px}`} cx={px} cy="7" r="2.2" fill="url(#chromeShine)" />
            ))}
            {/* Coil 2 Adjustable Polepiece Screws */}
            {[7, 16, 23, 31, 38, 47].map((px) => (
              <g key={`c2-${px}`}>
                <circle cx={px} cy="21" r="2.2" fill="url(#chromeShine)" />
                <line x1={px - 1.2} y1="21" x2={px + 1.2} y2="21" stroke="#222" strokeWidth="0.6" />
              </g>
            ))}
            {/* High Voltage Surge Glow when progress > 75% */}
            <rect
              width="54"
              height="28"
              rx="4"
              fill="#FFE699"
              fillOpacity={progress > 75 ? "0.35" : "0.05"}
              className={progress > 75 && !prefersReducedMotion ? "animate-pulse" : ""}
              filter={progress > 75 ? "url(#voltageGlow)" : undefined}
            />
          </g>

          {/* Chrome Fixed Tremolo Bridge Assembly (Y = 435 to 470) */}
          <g transform="translate(83, 435)">
            {/* Bridge Base Plate */}
            <rect width="54" height="34" rx="3" fill="url(#chromeShine)" stroke="#2C3038" strokeWidth="1" />
            {/* 6 Individual Chrome String Saddles */}
            {[5, 13, 20, 27, 34, 42].map((sx, i) => (
              <g key={`saddle-${i}`}>
                <rect x={sx} y="6" width="6" height="16" rx="1" fill="#4B5260" stroke="#1F2228" strokeWidth="0.5" />
                <circle cx={sx + 3} cy="18" r="1" fill="#FFFFFF" />
              </g>
            ))}
            {/* Tremolo Spring Plate screws */}
            <circle cx="8" cy="28" r="1.5" fill="#333842" />
            <circle cx="46" cy="28" r="1.5" fill="#333842" />
          </g>

          {/* Whammy Tremolo Arm */}
          <path
            d="M135 452 C148 456 160 475 168 505"
            stroke="url(#chromeShine)"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <circle cx="168" cy="505" r="3" fill="#FAF5E8" stroke="#333" strokeWidth="0.8" />

          {/* Rotary Volume & Tone Control Knobs */}
          {/* Volume Knob */}
          <g transform="translate(146, 460)">
            <circle cx="10" cy="10" r="9" fill="url(#chromeShine)" stroke="#3A2A14" strokeWidth="1" />
            <circle cx="10" cy="10" r="6" fill="#C5A859" />
            <line x1="10" y1="4" x2="10" y2="1" stroke="#111" strokeWidth="1.2" />
          </g>
          {/* Tone Knob 1 */}
          <g transform="translate(142, 490)">
            <circle cx="10" cy="10" r="9" fill="url(#chromeShine)" stroke="#3A2A14" strokeWidth="1" />
            <circle cx="10" cy="10" r="6" fill="#C5A859" />
            <line x1="10" y1="4" x2="10" y2="1" stroke="#111" strokeWidth="1.2" />
          </g>
          {/* Tone Knob 2 */}
          <g transform="translate(132, 516)">
            <circle cx="9" cy="9" r="8" fill="url(#chromeShine)" stroke="#3A2A14" strokeWidth="1" />
            <circle cx="9" cy="9" r="5.5" fill="#C5A859" />
            <line x1="9" y1="4" x2="9" y2="1" stroke="#111" strokeWidth="1.2" />
          </g>

          {/* 5-Way Pickup Blade Selector Switch */}
          <g transform="translate(136, 426) rotate(-25)">
            <rect width="18" height="4" rx="2" fill="#202226" stroke="#4B5260" strokeWidth="0.6" />
            <circle cx="9" cy="2" r="3" fill="#FAF5E8" stroke="#1E1E1E" strokeWidth="0.8" />
          </g>

          {/* Chrome Football Jack Plate & Heavy Amp Cable */}
          <g transform="translate(155, 524) rotate(35)">
            <ellipse cx="14" cy="7" rx="14" ry="7" fill="url(#chromeShine)" stroke="#222" strokeWidth="0.8" />
            <circle cx="14" cy="7" r="4" fill="#15171B" />
            <circle cx="14" cy="7" r="2.2" fill="url(#chromeShine)" />
          </g>
          {/* Amplifier Cable curling out */}
          <path
            d="M178 542 Q198 558 215 572"
            stroke="#15171B"
            strokeWidth="5"
            strokeLinecap="round"
          />
          {/* End Strap Button Pin */}
          <rect x="107" y="555" width="6" height="5" rx="1.5" fill="url(#chromeShine)" stroke="#222" strokeWidth="0.5" />
        </g>

        {/* ======================================================== */}
        {/* 3. GUITAR NECK & FRETBOARD (Y = 88 to 275)               */}
        {/* ======================================================== */}
        <g id="neckAndFretboard">
          {/* Maple Neck Edge Binding */}
          <path d="M92 88 L87 275 L133 275 L128 88 Z" fill="#C49658" />
          {/* Dark Rosewood Fingerboard */}
          <path d="M94 88 L89 275 L131 275 L126 88 Z" fill="url(#rosewoodFretboard)" stroke="#1F1513" strokeWidth="0.8" />

          {/* 21 Nickel-Silver Frets (Naturally spaced down the neck) */}
          {[
            { y: 98, w: 32.5, x: 93.8 },
            { y: 110, w: 33.2, x: 93.4 },
            { y: 123, w: 34.0, x: 93.0 },
            { y: 137, w: 34.8, x: 92.6 },
            { y: 152, w: 35.6, x: 92.2 },
            { y: 168, w: 36.5, x: 91.8 },
            { y: 185, w: 37.4, x: 91.3 },
            { y: 203, w: 38.3, x: 90.9 },
            { y: 221, w: 39.2, x: 90.4 },
            { y: 238, w: 40.2, x: 89.9 },
            { y: 254, w: 41.1, x: 89.5 },
            { y: 269, w: 42.0, x: 89.0 },
          ].map((fret, i) => (
            <line
              key={`fret-${i}`}
              x1={fret.x}
              y1={fret.y}
              x2={fret.x + fret.w}
              y2={fret.y}
              stroke="url(#chromeShine)"
              strokeWidth="1.2"
              opacity="0.9"
            />
          ))}

          {/* Mother-of-Pearl Position Marker Inlays: 3, 5, 7, 9, 12th double-dot */}
          <circle cx="110" cy="116" r="2.2" fill="#FFFBEA" stroke="#947D50" strokeWidth="0.4" />
          <circle cx="110" cy="144" r="2.2" fill="#FFFBEA" stroke="#947D50" strokeWidth="0.4" />
          <circle cx="110" cy="176" r="2.2" fill="#FFFBEA" stroke="#947D50" strokeWidth="0.4" />
          <circle cx="110" cy="212" r="2.2" fill="#FFFBEA" stroke="#947D50" strokeWidth="0.4" />
          {/* 12th Fret Double Inlay Dots */}
          <circle cx="104" cy="230" r="1.8" fill="#FFFBEA" stroke="#947D50" strokeWidth="0.4" />
          <circle cx="116" cy="230" r="1.8" fill="#FFFBEA" stroke="#947D50" strokeWidth="0.4" />
        </g>

        {/* ======================================================== */}
        {/* 4. 6 VERTICAL ELECTRIC GUITAR STRINGS                    */}
        {/* ======================================================== */}
        <g id="guitarStrings">
          {strings.map((str, idx) => {
            // Dynamic string vibration: when active, strings ripple with harmonic waves
            const oscillationX = isVibrating
              ? Math.sin(progress * 0.8 + idx * 1.5) * (1.8 + (progress / 100) * 1.2)
              : 0;

            const midX = ((str.nutX + str.bridgeX) / 2) + oscillationX;

            return (
              <g key={str.id}>
                {/* String shadow on fretboard & body */}
                <path
                  d={`M${str.nutX} 88 Q${midX + 0.8} 270 ${str.bridgeX + 0.8} 450`}
                  stroke="#120D09"
                  strokeWidth={str.gauge}
                  opacity="0.5"
                />

                {/* Main Resonant String */}
                <path
                  d={`M${str.nutX} 88 Q${midX} 270 ${str.bridgeX} 450`}
                  stroke={str.color}
                  strokeWidth={str.gauge}
                  filter="url(#stringVibeGlow)"
                  className="transition-all duration-75"
                />

                {/* Traveling Sonic Light Pulse running down each string with progress */}
                {progress > 5 && !prefersReducedMotion && (
                  <circle
                    cx={str.nutX + ((str.bridgeX - str.nutX) * ((progress * 3.5 + idx * 18) % 100)) / 100}
                    cy={88 + (((progress * 3.5 + idx * 18) % 100) / 100) * 362}
                    r={str.gauge + 1.1}
                    fill="#FFF7E0"
                    className="animate-ping"
                    style={{ animationDuration: "1.4s" }}
                  />
                )}
              </g>
            );
          })}
        </g>

        {/* ======================================================== */}
        {/* 5. ANIMATED GUITAR PICK (PLECTRUM)                       */}
        {/* ======================================================== */}
        {!prefersReducedMotion && progress > 5 && progress < 99 && (
          <g
            transform={`translate(${pickX}, ${pickY})`}
            className="transition-transform duration-75"
          >
            {/* Triangular Golden Tortex Guitar Pick */}
            <path
              d="M0 -8 L8 6 Q0 12 -8 6 Z"
              fill="#C5A859"
              stroke="#FFF8E0"
              strokeWidth="1"
              filter="drop-shadow(0 2px 5px rgba(0,0,0,0.6))"
            />
            {/* Pick grip center insignia */}
            <circle cx="0" cy="2" r="1.8" fill="#3D290F" />
            {/* Sonic Strum Arc */}
            <path
              d="M-10 6 Q0 15 10 6"
              stroke="#FFF4D0"
              strokeWidth="1.8"
              strokeLinecap="round"
              opacity="0.8"
            />
          </g>
        )}
      </svg>
    </div>
  );
};
