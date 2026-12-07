export function PulseScene() {
  return (
    <svg
      className="motion-art h-28 w-56 shrink-0 sm:h-32 sm:w-64"
      viewBox="0 0 280 150"
      aria-hidden="true"
    >
      <rect x="1" y="1" width="278" height="148" rx="18" fill="#fffdf9" stroke="#d5e0ec" />
      <circle className="motion-drift" cx="42" cy="36" r="16" fill="#d5e0ec" />
      <circle className="motion-drift motion-delay" cx="236" cy="112" r="20" fill="#f0d3c0" />
      <circle className="motion-drift motion-delay-2" cx="214" cy="34" r="8" fill="#e7c8c4" />
      <g className="motion-beat">
        <path
          d="M58 96c-16-12-26-24-26-38 0-11 8-18 18-18 7 0 12 4 14 9 2-5 7-9 14-9 10 0 18 7 18 18 0 14-10 26-38 38z"
          fill="#9d3c3c"
        />
      </g>
      <path
        className="motion-ecg"
        pathLength="1"
        d="M108 78h28l8 0 10-32 14 64 12-40 8 8h62"
        fill="none"
        stroke="#1e3a5f"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle className="motion-dot" cx="250" cy="78" r="5" fill="#1e3a5f" />
    </svg>
  )
}

export function GrowingChart() {
  return (
    <svg className="motion-art h-12 w-14" viewBox="0 0 64 48" aria-hidden="true">
      <rect x="6" y="28" width="10" height="14" rx="2" fill="#1e3a5f" className="motion-bar" />
      <rect
        x="24"
        y="16"
        width="10"
        height="26"
        rx="2"
        fill="#c56a3a"
        className="motion-bar motion-delay"
      />
      <rect
        x="42"
        y="8"
        width="10"
        height="34"
        rx="2"
        fill="#9d3c3c"
        className="motion-bar motion-delay-2"
      />
    </svg>
  )
}

export function ReadingPages() {
  return (
    <svg className="motion-art h-12 w-14" viewBox="0 0 64 48" aria-hidden="true">
      <g className="motion-page">
        <rect x="16" y="8" width="28" height="34" rx="3" fill="#d5e0ec" />
      </g>
      <g className="motion-page motion-delay">
        <rect x="20" y="6" width="28" height="34" rx="3" fill="#c5d4e6" />
      </g>
      <rect x="24" y="4" width="28" height="36" rx="3" fill="#f3f6fa" stroke="#1e3a5f" />
      <path className="motion-check" pathLength="1" d="M32 22l4 4 8-9" fill="none" stroke="#2f6a4e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function SunMark() {
  return (
    <svg className="motion-art h-12 w-12" viewBox="0 0 48 48" aria-hidden="true">
      <g className="motion-spin">
        <circle cx="24" cy="24" r="8" fill="#c56a3a" />
        <g stroke="#c56a3a" strokeWidth="2.5" strokeLinecap="round">
          <path d="M24 6v6M24 36v6M6 24h6M36 24h6M11 11l4 4M33 33l4 4M37 11l-4 4M15 33l-4 4" />
        </g>
      </g>
    </svg>
  )
}
