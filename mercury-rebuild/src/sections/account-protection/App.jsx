const ITEMS = [
  {
    title: "A human approval gate",
    body: "KARB surfaces and recommends. It never acts alone \u2014 every change is approved by someone on your team, every time.",
  },
  {
    title: "Every finding evidenced",
    body: "No vague scores. Every finding points to an actual before-and-after, on a real account, that you can check yourself.",
  },
  {
    title: "Full audit trail",
    body: "What was found, what was approved, and what happened after \u2014 tracked against the client\u2019s own target, not a generic benchmark.",
  },
];

export default function AccountProtection() {
  return (
    <section className="ap-section">
      <div className="container">
        <h2>Nothing changes without a yes.</h2>
        <div className="ap-grid">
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
