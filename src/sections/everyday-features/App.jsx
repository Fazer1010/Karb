import { useState } from "react";

const FEATURES = [
  {
    key: "audits",
    title: "Account audits",
    body: "Around 40 checks run on every connected account: tracking, links, setup. Start with what KARB flags instead of opening every account.",
  },
  {
    key: "context",
    title: "Context rules",
    body: "Each client's own targets and rules, saved once. KARB checks every finding against them before it recommends anything.",
  },
  {
    key: "approvals",
    title: "Approved changes",
    body: "KARB recommends; your team decides. Supported changes are approved and applied in KARB; others you make manually.",
  },
  {
    key: "tracking",
    title: "Outcome tracking",
    body: "Before and after, against the client's own target — not a generic benchmark. See whether an approved change actually worked.",
  },
];

export default function EverydayFeatures() {
  const [active, setActive] = useState(FEATURES[0].key);
  const current = FEATURES.find((f) => f.key === active) ?? FEATURES[0];

  return (
    <section className="ef-section" id="workflow">
      <div className="container ef-grid">
        <div className="ef-copy">
          <h2>Everything an audit should catch. All in one place.</h2>
          <ul className="ef-list">
            {FEATURES.map((f) => (
              <li key={f.key}>
                <button
                  type="button"
                  className={"ef-list__item" + (f.key === active ? " is-active" : "")}
                  onClick={() => setActive(f.key)}
                  aria-expanded={f.key === active}
                >
                  <span className="ef-list__title">{f.title}</span>
                  {f.key === active && <span className="ef-list__body">{f.body}</span>}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="ef-visual" aria-live="polite">
          <article className="ef-panel">
            <header className="ef-panel__head">
              <span>Client A&rsquo;s Meta Ads account</span>
              <span className="ef-chip">{current.title}</span>
            </header>
            <div className="ef-panel__body">
              <h3>Fix conflicting discount offers</h3>
              <dl className="ef-diffs">
                <div className="ef-row ef-row--bad"><dt>Primary text</dt><dd>30% off</dd></div>
                <div className="ef-row"><dt>Headline</dt><dd>10% off</dd></div>
              </dl>
              <p className="ef-reason">Conflicting offers confuse shoppers; no purchases during the measured period.</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
