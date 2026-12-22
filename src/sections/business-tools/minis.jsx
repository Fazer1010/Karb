/** One small illustration per stage. Each plays once on scroll and loops while its card is hovered. */
export const MINIS = [
  <svg key="audit" className="bt-mini bt-mini--audit" viewBox="0 0 200 90">
    <rect x="20" y="14" width="120" height="12" rx="6" /><rect x="20" y="39" width="90" height="12" rx="6" /><rect x="20" y="64" width="106" height="12" rx="6" />
    <g><circle cx="40" cy="30" r="20" /><path d="M54 45 l14 14" /></g>
  </svg>,
  <svg key="context" className="bt-mini bt-mini--context" viewBox="0 0 200 90">
    <rect x="44" y="8" width="112" height="44" rx="10" /><rect x="32" y="22" width="136" height="44" rx="10" /><rect x="20" y="38" width="160" height="44" rx="10" />
  </svg>,
  <svg key="optimise" className="bt-mini bt-mini--optimise" viewBox="0 0 200 90">
    {[30, 48, 40, 74, 56].map((h, i) => <rect key={i} x={22 + i * 34} y={84 - h} width="22" height={h} rx="6" className={i === 3 ? "is-pick" : ""} style={{ "--i": i }} />)}
  </svg>,
  <svg key="execute" className="bt-mini bt-mini--execute" viewBox="0 0 200 90">
    <rect x="45" y="18" width="110" height="54" rx="27" /><circle cx="128" cy="45" r="20" /><path d="M119 45 l7 7 l12 -14" pathLength="100" />
  </svg>,
  <svg key="track" className="bt-mini bt-mini--track" viewBox="0 0 200 90">
    <path className="bt-axis" d="M16 58 H184" /><path className="bt-trend" d="M16 74 C 44 70, 58 78, 82 56 S 126 46, 144 30 S 170 20, 182 16" pathLength="100" /><circle cx="182" cy="16" r="7" />
  </svg>,
];
