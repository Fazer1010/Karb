export default function FastOnboarding() {
  return (
    <section className="fo-section">
      <div className="container fo-grid">
        <div className="fo-copy">
          <h2>Get set up fast. Stay in control forever.</h2>
          <ol className="fo-list">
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
        <div className="fo-visual" aria-hidden="true">
          <svg viewBox="0 0 320 320" className="fo-svg">
            <g stroke="currentColor" strokeWidth="1" fill="none" opacity="0.5">
              <path d="M40 60 C 120 60, 180 160, 260 160" />
              <path d="M40 120 C 120 120, 180 160, 260 160" />
              <path d="M40 180 C 120 180, 180 160, 260 160" />
              <path d="M40 240 C 120 240, 180 160, 260 160" />
            </g>
            <circle cx="40" cy="60" r="4" fill="var(--color-bad)" />
            <circle cx="40" cy="120" r="4" fill="var(--color-accent)" />
            <circle cx="40" cy="180" r="4" fill="var(--color-accent)" />
            <circle cx="40" cy="240" r="4" fill="var(--color-bad)" />
            <circle cx="260" cy="160" r="9" fill="var(--color-ok)" />
          </svg>
        </div>
      </div>
    </section>
  );
}
