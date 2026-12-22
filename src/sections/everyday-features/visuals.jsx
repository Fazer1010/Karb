const MEDIUM = new Set([3, 8, 12, 21, 26, 30, 34, 38]);
const HIGH = 17;

export function AuditVisual() {
  return (
    <>
      <div className="ef-scan">
        {Array.from({ length: 40 }, (_, i) => (
          <i key={i} className={i === HIGH ? "is-high" : MEDIUM.has(i) ? "is-medium" : ""} style={{ "--col": i % 10 }} />
        ))}
        <span className="ef-scan__beam" />
      </div>
      <ul className="ef-tally">
        <li><b>31</b> passed</li>
        <li><b>8</b> medium impact</li>
        <li><b>1</b> high impact</li>
      </ul>
      <p className="ef-line ef-late"><span>Destination URL mismatch</span><em className="is-high">High impact</em></p>
    </>
  );
}

export function ContextVisual() {
  const rules = [
    ["Target ROAS", "3.5x"],
    ["Monthly budget", "£4,500"],
    ["New product launches", "7 days before optimisation"],
  ];
  return (
    <>
      <ul className="ef-rules">
        {rules.map(([name, value], i) => (
          <li key={name} style={{ "--i": i }}><span>{name}</span><b>{value}</b></li>
        ))}
      </ul>
      <p className="ef-line ef-late"><span>Checked before every recommendation</span><em className="is-ok">Saved</em></p>
    </>
  );
}

export function ApprovalVisual() {
  return (
    <>
      <div className="ef-ask">
        <h3>Outdoor Prospecting</h3>
        <p>Raise the daily budget from £50 to £60</p>
        <span className="ef-ask__btn"><span>Approve</span><span>Approved</span></span>
        <svg className="ef-cursor" viewBox="0 0 24 24" width="26" height="26"><path d="M5 3l14 8-6 2-3 6z" fill="var(--color-ink)" stroke="var(--color-paper-2)" strokeWidth="1.5" /></svg>
      </div>
      <p className="ef-line"><span>Fix conflicting discount offers</span><em>Make manually</em></p>
    </>
  );
}

export function TrackingVisual() {
  return (
    <>
      <div className="ef-bars">
        <span className="ef-bars__target">Target 3.5x</span>
        <div style={{ "--h": "76.7%" }}><b>4.60x</b><i /><span>Before</span></div>
        <div style={{ "--h": "80%" }} className="is-after"><b>4.80x</b><i /><span>After</span></div>
      </div>
      <p className="ef-line ef-late"><span>Cost per purchase, £19.44 to £17.50</span><em className="is-ok">Improved</em></p>
    </>
  );
}
