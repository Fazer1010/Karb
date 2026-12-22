import { Words } from "../../motion.jsx";

export default function Spotlight() {
  return (
    <section className="sp-section">
      <div className="container sp-row">
        <div className="sp-medal" data-in="" aria-hidden="true">
          <span className="sp-rays" />
          <span className="sp-coin"><b>2026</b></span>
        </div>
        <h2 data-in=""><Words>Digital Start-Up of the Year</Words></h2>
        <p className="m-up" data-in="">Winner, UK StartUp Awards, Northern Ireland 2026.</p>
      </div>
    </section>
  );
}
