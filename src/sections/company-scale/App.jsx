const STATS = [
  { value: "£150k+", label: "Ad spend analysed" },
  { value: "14", label: "Ad accounts connected" },
  { value: "100+", label: "Issues identified" },
  { value: "1", label: "UK StartUp Award won" },
];

export default function CompanyScale() {
  return (
    <section className="cs-section">
      <div className="container">
        <h2>You&rsquo;re taking on more clients. So is the tool watching their accounts.</h2>
        <div className="cs-stats">
          {STATS.map((s) => (
            <div key={s.label}>
              <b className="num">{s.value}</b>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
        <p className="cs-award">Winner, Digital Start-Up of the Year, UK StartUp Awards 2026.</p>
      </div>
    </section>
  );
}
