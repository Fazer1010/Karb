import { CountUp, Words } from "../../motion.jsx";

const STATS = [
  { value: "£150k+", label: "Ad spend analysed" },
  { value: "14", label: "Ad accounts connected" },
  { value: "100+", label: "Issues identified" },
];

export default function CompanyScale() {
  return (
    <section className="cs-section">
      <div className="container">
        <h2 data-in=""><Words>You’re taking on more clients. So is the tool watching their accounts.</Words></h2>
        <div className="cs-stats m-stagger" data-in="">
          {STATS.map((s) => (
            <div key={s.label}>
              <b className="num"><CountUp value={s.value} /></b>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
        {/* One tile per connected account. */}
        <div className="cs-tiles" data-in="" aria-hidden="true">
          {Array.from({ length: 14 }, (_, i) => <i key={i} style={{ "--i": i }} />)}
        </div>
      </div>
    </section>
  );
}
