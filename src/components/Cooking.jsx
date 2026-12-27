/** Shown where the recipe will appear, while the AI writes it. */
export default function Cooking() {
  return (
    <div className="cooking">
      <svg viewBox="0 0 240 220" aria-hidden="true">
        <g className="cooking-steam">
          <path d="M86 62c-12-14 12-22 0-40" />
          <path d="M120 54c-12-14 12-24 0-44" />
          <path d="M154 62c-12-14 12-22 0-40" />
        </g>
        <path className="cooking-fire" d="M74 214c-10-16 6-22 4-36 14 6 14 18 12 24 8-6 8-18 4-28 18 8 20 22 16 30 8-6 10-16 8-26 16 8 18 22 14 30 8-4 12-14 10-24 14 10 18 20 12 30z" />
        <g filter="url(#painted)">
          <path d="M34 116c-18 0-18 28 4 28M206 116c18 0 18 28-4 28" fill="none" stroke="#8f4626" strokeWidth="11" strokeLinecap="round" />
          <path d="M32 100h176c4 52-26 84-88 84s-92-32-88-84z" fill="#b9623a" />
          <path d="M36 126c4 36 34 58 84 58s80-22 84-58c-16 24-46 34-84 34s-68-10-84-34z" fill="#94492a" />
        </g>
        <g className="cooking-lid">
          <g filter="url(#painted)">
            <path d="M28 100c6-22 44-32 92-32s86 10 92 32z" fill="#a65230" />
            <rect x="22" y="94" width="196" height="13" rx="6" fill="#8f4626" />
            <rect x="106" y="56" width="28" height="16" rx="7" fill="#8f4626" />
          </g>
        </g>
      </svg>
      <h2>Cooking up your recipes…</h2>
      <p>This can take a few moments.</p>
      <div className="cooking-bar" aria-hidden="true" />
    </div>
  )
}
