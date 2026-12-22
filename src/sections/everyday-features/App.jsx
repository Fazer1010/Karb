import { useEffect, useRef, useState } from "react";
import { Words } from "../../motion.jsx";
import { ApprovalVisual, AuditVisual, ContextVisual, TrackingVisual } from "./visuals.jsx";

const FEATURES = [
  {
    key: "audits",
    Visual: AuditVisual,
    title: "Account audits",
    body: "Around 40 checks run on every connected account: tracking, links, setup. Start with what KARB flags instead of opening every account.",
  },
  {
    key: "context",
    Visual: ContextVisual,
    title: "Context rules",
    body: "Each client's own targets and rules, saved once. KARB checks every finding against them before it recommends anything.",
  },
  {
    key: "approvals",
    Visual: ApprovalVisual,
    title: "Approved changes",
    body: "KARB recommends; your team decides. Supported changes are approved and applied in KARB; others you make manually.",
  },
  {
    key: "tracking",
    Visual: TrackingVisual,
    title: "Outcome tracking",
    body: "Before and after, against the client's own target — not a generic benchmark. See whether an approved change actually worked.",
  },
];

export default function EverydayFeatures() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [inView, setInView] = useState(false);
  const grid = useRef(null);
  const { title, Visual } = FEATURES[active];

  useEffect(() => {
    const seen = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.3 });
    seen.observe(grid.current);
    return () => seen.disconnect();
  }, []);

  return (
    <section className="ef-section" id="workflow">
      <div className={"container ef-grid" + (inView ? "" : " is-paused")} ref={grid}>
        <div className="ef-copy">
          <h2 data-in=""><Words>Everything an audit should catch. All in one place.</Words></h2>
          <ul className="ef-list m-stagger" data-in="">
            {FEATURES.map((f, i) => (
              <li key={f.key} className={i === active ? "is-active" : ""}>
                <button
                  type="button"
                  aria-expanded={i === active}
                  aria-controls={`ef-${f.key}`}
                  onClick={() => {
                    setAuto(false);
                    setActive(i);
                  }}
                >
                  {f.title}
                </button>
                <div className="ef-list__fold" id={`ef-${f.key}`}><p>{f.body}</p></div>
                {/* The bar is the timer: when it fills, the next feature opens. */}
                {auto && i === active && (
                  <span className="ef-list__bar" onAnimationEnd={() => setActive((active + 1) % FEATURES.length)} />
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="ef-visual m-up" data-in="">
          <article className="ef-panel" aria-label={`${title}, illustrative example`}>
            <header className="ef-panel__head">
              <span>Client A, illustrative account</span>
              <span className="ef-chip" key={title}>{title}</span>
            </header>
            <div className="ef-panel__body" key={active}><Visual /></div>
          </article>
        </div>
      </div>
    </section>
  );
}
