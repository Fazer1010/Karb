export default function Footer() {
  return (
    <>
      <section className="ft-close">
        <div className="container ft-close__row">
          <div>
            <h2>See what KARB finds in one client account.</h2>
            <p>Free for seven days.</p>
          </div>
          <div className="ft-close__actions">
            <a className="ft-btn ft-btn--primary" href="https://app.karb.ai/">Start 7-day free trial</a>
            <a className="ft-btn" href="https://calendly.com/karthik-karb/30min">Book a 30-min demo</a>
          </div>
        </div>
      </section>

      <footer className="ft-footer">
        <div className="container">
          <div className="ft-cols">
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
      </footer>
    </>
  );
}
