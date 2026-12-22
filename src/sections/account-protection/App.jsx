import { useState } from "react";
import { Words } from "../../motion.jsx";

const ITEMS = [
  {
    title: "A human approval gate",
    body: "KARB surfaces and recommends. It never acts alone \u2014 every change is approved by someone on your team, every time.",
  },
  {
    title: "Every finding evidenced",
    body: "No vague scores. Each finding shows what is wrong, why it matters and what to change.",
  },
  {
    title: "Full audit trail",
    body: "What was found, what was approved, and what happened after \u2014 tracked against the client\u2019s own target, not a generic benchmark.",
  },
];

function followPointer(e) {
  for (const card of e.currentTarget.children) {
    const box = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - box.left}px`);
    card.style.setProperty("--my", `${e.clientY - box.top}px`);
  }
}

export default function AccountProtection() {
  const [approved, setApproved] = useState(false);

  return (
    <section className="ap-section">
      <div className="container">
        <div className={"ap-demo m-up" + (approved ? " is-approved" : "")} data-in="">
          <div className="ap-demo__copy">
            <h2 data-in=""><Words>Nothing changes without a yes.</Words></h2>
            <p>Try it. This budget stays exactly where it is until you approve.</p>
            <button type="button" onClick={() => setApproved(!approved)}>{approved ? "Reset example" : "Approve change"}</button>
            <small>Interactive example. No live ad account changes are made.</small>
          </div>
          <div className="ap-dial">
            <svg viewBox="0 0 240 240" aria-hidden="true">
              <circle cx="120" cy="120" r="104" />
              <circle className="ap-dial__fill" cx="120" cy="120" r="104" pathLength="100" />
            </svg>
            <div className="ap-dial__text" role="status">
              <span>Daily budget</span>
              <b><s aria-hidden={approved}>£50</s><s aria-hidden={!approved}>£60</s></b>
              <em>{approved ? "Approved by you" : "Waiting for you"}</em>
            </div>
          </div>
        </div>

        <div className="ap-grid m-stagger" data-in="" onPointerMove={followPointer}>
          {ITEMS.map((it) => (
            <article className="ap-card" key={it.title}>
              <h3>{it.title}</h3>
              <p>{it.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
