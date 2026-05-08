import React from "react";

export default function AppBackground() {
  return (
    <div className="fixed inset-0 z-0 bg-gradient-to-br from-mg-section-brand via-mg-background to-mg-primary-faded opacity-95 backdrop-blur-3xl overflow-hidden print:hidden">
      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern
            id="crosses"
            x="0"
            y="0"
            width="80"
            height="80"
            patternUnits="userSpaceOnUse"
          >
            <rect x="0" y="0" width="80" height="80" fill="transparent" />
            <path
              d="M40 10 L40 70 M10 40 L70 40"
              stroke="#0D6D6E"
              strokeWidth="0.5"
              strokeLinecap="round"
              opacity="0.05"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#crosses)" />
      </svg>
    </div>
  );
}
