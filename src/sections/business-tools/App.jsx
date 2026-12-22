import { useEffect, useRef, useState } from "react";
import { Words } from "../../motion.jsx";
import { MINIS } from "./minis.jsx";

const STAGES = [
  { title: "Audit", body: "40 checks: tracking, links, setup." },
  { title: "Context", body: "Each client\u2019s targets and rules." },
  { title: "Optimise", body: "The gaps worth acting on, evidenced." },
  { title: "Execute", body: "Approve supported changes without leaving KARB." },
  { title: "Track", body: "Before and after, against the client\u2019s target." },
];

const TAGS = ["Destination URLs", "Tracking", "Event match quality", "Delivery terms", "Discount offers", "Budget changes", "ROAS target", "Past results"];

export default function BusinessTools() {
  const pile = useRef(null);
  const [drop, setDrop] = useState(false);

  useEffect(() => {
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setDrop(true);
      seen.disconnect();
    }, { threshold: 0.4 });
    seen.observe(pile.current);
    return () => seen.disconnect();
  }, []);

  return (
    <section className="bt-section">
      <div className="container">
        <h2 data-in=""><Words>Run every account like your best account manager would.</Words></h2>
        <div className="bt-grid">
          {STAGES.map((s, i) => (
            <div className="bt-item m-up" data-in="" key={s.title} style={{ animationDelay: `${(i % 3) * 110}ms` }}>
              <span className="bt-index">{i + 1}.</span>
              <div className="bt-stage" aria-hidden="true">{MINIS[i]}</div>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </div>
          ))}
          <ul ref={pile} className={"bt-pile" + (drop ? " is-dropping" : "")} aria-label="Things KARB looks at">
            {TAGS.map((tag, i) => (
              <li key={tag} style={{ "--i": i, "--tilt": `${[-7, 5, -3, 9, -10, 4, -5, 7][i]}deg` }}>{tag}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
