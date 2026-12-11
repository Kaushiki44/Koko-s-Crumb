import React from 'react';

export function FourPointStar({ className = 'w-3.5 h-3.5 text-strawberry-milk shrink-0' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 1L14.3 9.7L23 12L14.3 14.3L12 23L9.7 14.3L1 12L9.7 9.7L12 1Z" />
    </svg>
  );
}

export function FivePointStar({ className = 'w-3.5 h-3.5 text-primary shrink-0' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2L14.4 8.6L21 9.2L16 13.8L17.6 20.5L12 17L6.4 20.5L8 13.8L3 9.2L9.6 8.6L12 2Z" />
    </svg>
  );
}

export function BakeryRoofLogo({ className = 'w-6 h-6 text-secondary', withStar = true }) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6 15L16 7L26 15" />
      <path d="M9 14V25H23V14" />
      <path d="M13.5 25V20C13.5 18.6 14.6 17.5 16 17.5C17.4 17.5 18.5 18.6 18.5 20V25" />
      {withStar && (
        <path
          d="M16 4L16.7 5.5L18.2 6.2L16.7 6.9L16 8.4L15.3 6.9L13.8 6.2L15.3 5.5L16 4Z"
          fill="currentColor"
          stroke="none"
        />
      )}
    </svg>
  );
}

export function CandyCaneSvg({ className = 'w-6 h-6 text-primary shrink-0' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 7C16 4.8 14.2 3 12 3C9.8 3 8 4.8 8 7V19C8 20.1 8.9 21 10 21C11.1 21 12 20.1 12 19V7" />
    </svg>
  );
}

export function GingerbreadSvg({ className = 'w-5 h-5 text-primary shrink-0' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="6" r="3" />
      <path d="M7 11H17L15 15L17 21H13.5L12 17L10.5 21H7L9 15L7 11Z" />
    </svg>
  );
}

export function StoryStarOutlineSvg({ className = 'w-5 h-5 text-primary shrink-0' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 2L14.5 9H21L15.8 13.2L17.8 20L12 15.8L6.2 20L8.2 13.2L3 9H9.5L12 2Z" />
    </svg>
  );
}

export function CroissantSketchSvg({ className = 'w-12 h-9 text-on-surface' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 44"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M8 31C8 22 18 11 32 11C46 11 56 22 56 31C56 35 51 37 46 35C41 33 37 35 32 35C27 35 23 33 18 35C13 37 8 35 8 31Z" />
      <path d="M22 13C24 20 24 27 22 34" />
      <path d="M32 11C32 19 32 27 32 35" />
      <path d="M42 13C40 20 40 27 42 34" />
    </svg>
  );
}

export function RibbonBoxIllustration({ className = 'w-28 h-24 text-secondary mx-auto' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 96"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="24" y="42" width="72" height="40" rx="8" fill="#F8DFDF" />
      <path d="M20 42H100V52H20V42Z" fill="#F3C5CA" />
      <path d="M60 42V82" />
      <path d="M60 42C52 30 40 30 44 40C48 44 60 42 60 42Z" fill="#C94B59" fillOpacity="0.25" />
      <path d="M60 42C68 30 80 30 76 40C72 44 60 42 60 42Z" fill="#C94B59" fillOpacity="0.25" />
      <path d="M36 16L38 21L43 23L38 25L36 30L34 25L29 23L34 21L36 16Z" fill="currentColor" stroke="none" />
      <path d="M88 18L89.5 21.5L93 23L89.5 24.5L88 28L86.5 24.5L83 23L86.5 21.5L88 18Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function EmptyFilterCupIllustration({ className = 'w-14 h-14 text-secondary mx-auto' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="24" cy="26" r="14" />
      <path d="M16 26C16 21.6 19.6 18 24 18" />
      <path d="M24 6L25.5 9.5L29 11L25.5 12.5L24 16L22.5 12.5L19 11L22.5 9.5L24 6Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function WavyIcingDivider({ className = 'w-full h-8 text-surface' }) {
  return (
    <div className="w-full overflow-hidden leading-none pointer-events-none" aria-hidden="true">
      <svg className={className} viewBox="0 0 1440 48" preserveAspectRatio="none" fill="currentColor">
        <path d="M0,24 C80,48 160,0 240,24 C320,48 400,0 480,24 C560,48 640,0 720,24 C800,48 880,0 960,24 C1040,48 1120,0 1200,24 C1280,48 1360,0 1440,24 L1440,48 L0,48 Z" />
      </svg>
    </div>
  );
}

export function TornPaperTopEdge({ className = 'w-full h-6 text-surface-container-low' }) {
  return (
    <div className="relative z-10 w-full overflow-hidden leading-none pointer-events-none" aria-hidden="true">
      <svg className={className} viewBox="0 0 1000 32" preserveAspectRatio="none" fill="currentColor">
        <path d="M0,32 L0,16 L35,8 L72,20 L110,6 L152,18 L195,9 L240,22 L285,7 L330,19 L378,5 L420,18 L468,8 L515,21 L560,7 L608,19 L655,6 L702,20 L748,8 L796,22 L842,6 L888,18 L935,9 L972,20 L1000,10 L1000,32 Z" />
      </svg>
    </div>
  );
}

export function TornPaperBottomEdge({ className = 'w-full h-6 text-surface-container-low' }) {
  return (
    <div className="relative z-10 w-full overflow-hidden leading-none pointer-events-none" aria-hidden="true">
      <svg className={className} viewBox="0 0 1000 32" preserveAspectRatio="none" fill="currentColor">
        <path d="M0,0 L1000,0 L1000,18 L965,10 L928,24 L885,12 L840,26 L795,11 L750,24 L702,10 L655,25 L608,12 L560,26 L515,10 L468,24 L420,12 L378,25 L330,11 L285,24 L240,10 L195,25 L152,12 L110,24 L72,10 L35,22 L0,12 Z" />
      </svg>
    </div>
  );
}

export function SnowfallLayer() {
  const flakes = [
    { left: '8%', top: '1rem', size: 'w-2 h-2', opacity: 'bg-surface-container-low/80', delay: '0s' },
    { left: '24%', top: '2rem', size: 'w-1.5 h-1.5', opacity: 'bg-surface-container-low/70', delay: '2.5s' },
    { left: '48%', top: '0.5rem', size: 'w-2 h-2', opacity: 'bg-surface-container-low/80', delay: '4.8s' },
    { left: '72%', top: '1.5rem', size: 'w-1.5 h-1.5', opacity: 'bg-surface-container-low/75', delay: '1.6s' },
    { left: '91%', top: '2.5rem', size: 'w-2 h-2', opacity: 'bg-surface-container-low/70', delay: '6.2s' },
  ];

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {flakes.map((flake, idx) => (
        <span
          key={idx}
          className={`snow-flake absolute ${flake.size} rounded-full ${flake.opacity}`}
          style={{ left: flake.left, top: flake.top, animationDelay: flake.delay }}
        />
      ))}
    </div>
  );
}

export function HomeNeighborhoodMapSvg() {
  return (
    <svg
      className="w-full h-full text-outline-variant"
      viewBox="0 0 800 450"
      fill="none"
      aria-label="Illustrated neighbourhood map showing 14 Pinewood Lane"
    >
      <rect x="40" y="36" width="210" height="135" rx="12" stroke="currentColor" strokeWidth="1.5" />
      <rect x="290" y="36" width="240" height="135" rx="12" stroke="currentColor" strokeWidth="1.5" />
      <rect x="570" y="36" width="190" height="135" rx="12" stroke="currentColor" strokeWidth="1.5" />
      <rect x="40" y="220" width="210" height="190" rx="12" stroke="currentColor" strokeWidth="1.5" />
      <rect x="290" y="220" width="240" height="190" rx="12" stroke="currentColor" strokeWidth="1.5" />
      <rect x="570" y="220" width="190" height="190" rx="12" stroke="currentColor" strokeWidth="1.5" />
      <path d="M0 195H800" stroke="#C94B59" strokeWidth="3" strokeDasharray="6 5" />
      <path d="M270 0V450" stroke="currentColor" strokeWidth="2" />
      <path d="M550 0V450" stroke="currentColor" strokeWidth="2" />
      <text x="95" y="182" fill="#6D3E47" fontFamily="Nunito Sans, sans-serif" fontSize="13" letterSpacing="2">
        PINEWOOD LANE
      </text>
      <text x="580" y="182" fill="#6D3E47" fontFamily="Nunito Sans, sans-serif" fontSize="13" letterSpacing="2">
        CHAPEL ROAD
      </text>
      <circle cx="410" cy="195" r="24" fill="#F3C5CA" />
      <circle cx="410" cy="195" r="10" fill="#A9364B" stroke="#FFFCF8" strokeWidth="3" />
    </svg>
  );
}
