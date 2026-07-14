import React from "react";

interface LogoProps {
  className?: string;
  showText?: boolean;
  size?: number;
}

export default function Logo({ className = "", showText = true, size = 48 }: LogoProps) {
  return (
    <div className={`flex items-center space-x-2.5 ${className}`}>
      {/* High-Fidelity SVG Logo */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 500 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 drop-shadow-md"
      >
        {/* Shield Shadow/Glow (Subtle) */}
        <path
          d="M 250,30 C 370,55 450,100 450,170 C 450,330 370,440 250,480 C 130,440 50,330 50,170 C 50,100 130,55 250,30 Z"
          fill="#FFF"
          opacity="0.1"
        />

        {/* Shield Border - Orange */}
        <path
          d="M 250,35 C 360,60 440,105 440,170 C 440,320 360,430 250,470 C 140,430 60,320 60,170 C 60,105 140,60 250,35 Z"
          stroke="#EF6C00"
          strokeWidth="28"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />

        {/* Outer Shield Accent/Fill */}
        <path
          d="M 250,55 C 345,78 415,120 415,170 C 415,305 345,405 250,442 C 155,405 85,305 85,170 C 85,120 155,78 250,55 Z"
          fill="#FFFFFF"
        />

        {/* Gear / Cogwheel (Left Side) - Orange */}
        <g transform="translate(190, 200)">
          {/* Main Gear Ring */}
          <circle r="65" stroke="#EF6C00" strokeWidth="24" fill="none" />
          <circle r="40" fill="#FFFFFF" />
          
          {/* Gear Teeth */}
          {[...Array(12)].map((_, i) => {
            const angle = (i * 360) / 12;
            // Draw teeth protruding outwards
            return (
              <path
                key={i}
                d="M -15,-65 L -10,-85 L 10,-85 L 15,-65 Z"
                fill="#EF6C00"
                transform={`rotate(${angle})`}
              />
            );
          })}
        </g>

        {/* Leaf (Right Side) - Green */}
        <g transform="translate(265, 210)">
          {/* Leaf Outer Shape */}
          <path
            d="M 0,-105 
               C 50,-60 85,-10 85,45 
               C 85,95 50,115 0,115 
               C -50,115 -80,95 -80,45 
               C -80,-10 -50,-60 0,-105 Z"
            fill="#00FF00"
          />
          {/* Inner Light green highlight / Left part of Leaf */}
          <path
            d="M 0,-105 
               C -25,-75 -45,-45 -45,0 
               C -45,45 -25,95 0,115 Z"
            fill="#39FF14"
            opacity="0.3"
          />
          {/* Leaf Central Vein (Stem) */}
          <path
            d="M 0,-105 C 5,-40 10,20 0,115"
            stroke="#12A123"
            strokeWidth="8"
            strokeLinecap="round"
          />
          {/* Secondary Veins */}
          <path d="M 0,-60 C 15,-50 30,-35 45,-25" stroke="#12A123" strokeWidth="6" strokeLinecap="round" />
          <path d="M 0,-20 C 20,-10 40,5 55,20" stroke="#12A123" strokeWidth="6" strokeLinecap="round" />
          <path d="M 0,20 C 15,30 30,40 40,50" stroke="#12A123" strokeWidth="6" strokeLinecap="round" />
          
          <path d="M 0,-40 C -15,-30 -30,-15 -45,-5" stroke="#12A123" strokeWidth="6" strokeLinecap="round" />
          <path d="M 0,0 C -20,10 -40,25 -55,40" stroke="#12A123" strokeWidth="6" strokeLinecap="round" />
        </g>

        {/* Ribbon / Banner (Bottom) - Green */}
        <g>
          {/* Ribbon Tail Left */}
          <path
            d="M 60,370 L 10,430 L 70,410 L 90,360 Z"
            fill="#00CC00"
            stroke="#12A123"
            strokeWidth="6"
            strokeLinejoin="round"
          />
          {/* Ribbon Tail Right */}
          <path
            d="M 440,370 L 490,430 L 430,410 L 410,360 Z"
            fill="#00CC00"
            stroke="#12A123"
            strokeWidth="6"
            strokeLinejoin="round"
          />
          
          {/* Ribbon Fold Backs */}
          <path d="M 90,360 L 110,390 L 120,360 Z" fill="#12A123" />
          <path d="M 410,360 L 390,390 L 380,360 Z" fill="#12A123" />

          {/* Main Ribbon Body Curve */}
          <path
            id="banner-path"
            d="M 80,360 Q 250,420 420,360"
            stroke="#00FF00"
            strokeWidth="55"
            strokeLinecap="round"
            fill="none"
          />

          {/* Ribbon Border Highlights */}
          <path
            d="M 80,332 Q 250,392 420,332"
            stroke="#12A123"
            strokeWidth="4"
            fill="none"
          />
          <path
            d="M 80,388 Q 250,448 420,388"
            stroke="#12A123"
            strokeWidth="4"
            fill="none"
          />

          {/* Curved Text "Prolink Academy" along the banner path */}
          <text fill="#FFFFFF" fontSize="33" fontWeight="900" fontFamily="sans-serif">
            <textPath href="#banner-path" startOffset="50%" textAnchor="middle">
              Prolink Academy
            </textPath>
          </text>
        </g>
      </svg>

      {showText && (
        <div className="flex flex-col select-none">
          <span className="font-sans font-black text-lg tracking-tight leading-none text-slate-800">
            PROLINK
          </span>
          <span className="text-[10px] font-bold text-orange-600 uppercase tracking-widest leading-none mt-0.5">
            Academy
          </span>
        </div>
      )}
    </div>
  );
}
