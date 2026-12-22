import { Words } from "../../motion.jsx";

// Cards drifting behind the closing call to action: [left %, delay s, duration s].
const DRIFT = [[1, 0, 15], [51, -9, 19], [59, -4, 17], [68, -12, 21], [77, -2, 16], [86, -10, 18], [94, -6, 20]];

export default function Footer() {
  return (
    <>
      <section className="ft-close">
        <div className="ft-drift" aria-hidden="true">
          {DRIFT.map(([left, delay, duration]) => (
            <i key={left} style={{ left: `${left}%`, animationDelay: `${delay}s`, animationDuration: `${duration}s` }} />
          ))}
        </div>
        <div className="container ft-close__row">
          <div>
            <h2 data-in=""><Words>See what KARB finds in one client account.</Words></h2>
            <p>Free for seven days.</p>
          </div>
          <div className="ft-close__actions m-stagger" data-in="">
            <a className="ft-btn ft-btn--primary" href="https://app.karb.ai/">Start 7-day free trial</a>
            <a className="ft-btn" href="https://calendly.com/karthik-karb/30min">Book a 30-min demo</a>
          </div>
        </div>
      </section>

      <footer className="ft-footer">
        <div className="container">
          <div className="ft-cols m-stagger" data-in="">
            <div>
              <h4>Product</h4>
              <ul>
                <li><a href="#vision">Why KARB</a></li>
                <li><a href="#workflow">Product</a></li>
                <li><a href="#pricing">Pricing</a></li>
                <li><a href="https://karb.ai/faq">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h4>Account</h4>
              <ul>
                <li><a href="https://app.karb.ai/">Start free trial</a></li>
                <li><a href="https://app.karb.ai/">Log in</a></li>
              </ul>
            </div>
            <div>
              <h4>Company</h4>
              <ul>
                <li><a href="#vision">Our story</a></li>
                <li><a href="https://calendly.com/karthik-karb/30min">Contact sales</a></li>
              </ul>
            </div>
            <div>
              <h4>Legal</h4>
              <ul>
                <li><a href="https://karb.ai/privacy-policy">Privacy policy</a></li>
                <li><a href="https://karb.ai/terms-of-service">Terms of service</a></li>
              </ul>
            </div>
          </div>
          <p className="ft-statement">Built for agencies who can&rsquo;t check every account, every day.</p>
          <p className="ft-legal">A brand concept page, built from KARB&rsquo;s own published copy, using Mercury&rsquo;s site as a structural template.</p>
        </div>
        <div className="ft-mark" data-in="" aria-hidden="true">{[..."KARB"].map((c, i) => <span key={c} style={{ "--i": i }}>{c}</span>)}</div>
      </footer>
    </>
  );
}
