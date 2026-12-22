import { Words } from "../../motion.jsx";

const CLIENTS = ["Client A", "Client B", "Client C", "Client D"];

export default function FastOnboarding() {
  return (
    <section className="fo-section">
      <div className="container fo-grid">
        <div className="fo-copy">
          <h2 data-in=""><Words>Get set up fast. Stay in control.</Words></h2>
          <ol className="fo-list m-stagger" data-in="">
            <li>
              <h3>Connect your account, start free</h3>
              <p>Link your Meta Ads account and start a 7-day free trial. Cancel before it ends to avoid charges.</p>
            </li>
            <li>
              <h3>Audits start right away</h3>
              <p>The same ~40 checks run on every connected account: tracking, links and setup.</p>
            </li>
            <li>
              <h3>Approve without leaving KARB</h3>
              <p>Approve supported changes, such as certain pauses and budget adjustments, in KARB. Others are made manually.</p>
            </li>
          </ol>
        </div>
        <div className="fo-visual" aria-hidden="true" data-in="">
          <svg viewBox="0 0 520 420" className="fo-svg">
            {CLIENTS.map((name, i) => {
              const y = 60 + i * 100;
              const path = `M132 ${y} C 220 ${y}, 220 210, 300 210`;
              return (
                <g key={name} style={{ "--i": i }}>
                  <path className="fo-wire" d={path} pathLength="100" />
                  <path className="fo-pulse" d={path} pathLength="100" />
                  <g className="fo-client">
                    <rect x="8" y={y - 26} width="124" height="52" rx="14" />
                    <text x="70" y={y + 6} textAnchor="middle">{name}</text>
                  </g>
                </g>
              );
            })}
            <path className="fo-wire" d="M372 210 H 420" pathLength="100" />
            <path className="fo-pulse fo-pulse--ok" d="M372 210 H 420" pathLength="100" />
            <g className="fo-core">
              <circle className="fo-ripple" cx="336" cy="210" r="38" />
              <circle className="fo-dial" cx="336" cy="210" r="48" />
              <circle className="fo-hub" cx="336" cy="210" r="37" />
              <text x="336" y="217" textAnchor="middle">KARB</text>
            </g>
            <g className="fo-yes">
              <circle cx="456" cy="210" r="36" />
              <path d="M440 211 l11 11 l21 -23" pathLength="100" />
              <text x="456" y="274" textAnchor="middle">You approve</text>
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
}
