const STAGES = [
  { title: "Audit", body: "40 checks: tracking, links, setup." },
  { title: "Context", body: "Each client\u2019s targets and rules." },
  { title: "Optimise", body: "The gaps worth acting on, evidenced." },
  { title: "Execute", body: "Approve supported changes without leaving KARB." },
  { title: "Track", body: "Before and after, against the client\u2019s target." },
];

export default function BusinessTools() {
  return (
    <section className="bt-section">
      <div className="container">
        <h2>Run every account like your best account manager would.</h2>
        <div className="bt-grid">
          {STAGES.map((s, i) => (
            <div className="bt-item" key={s.title}>
              <span className="bt-index">{String(i + 1).padStart(2, "0")}</span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
