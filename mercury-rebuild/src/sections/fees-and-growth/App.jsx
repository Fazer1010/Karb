export default function FeesAndGrowth() {
  return (
    <section className="fg-section" id="pricing">
      <div className="container">
        <div className="fg-head">
          <h2>Stop losing hours to manual reviews. Start acting on what we find.</h2>
        </div>

        <div className="fg-items">
          <div>
            <h3>No percentage of client spend</h3>
            <p>Ever. You pay for accounts managed, not a cut of what your clients spend on ads.</p>
          </div>
          <div>
            <h3>Priced by accounts managed</h3>
            <p>One flat monthly price. The more accounts you take on, the more it's worth.</p>
          </div>
          <div>
            <h3>7-day free trial</h3>
            <p>See what KARB finds in one client account before you decide anything.</p>
          </div>
        </div>

        <div className="fg-plans">
          <div className="fg-plan">
            <h3>Growth</h3>
            <p className="fg-price"><span className="num">£299</span><small>/month</small></p>
            <p className="fg-scope">Up to 5 accounts.</p>
            <a className="fg-btn fg-btn--primary" href="https://app.karb.ai/">Start 7-day free trial</a>
          </div>
          <div className="fg-plan">
            <h3>Agency</h3>
            <p className="fg-price">Custom</p>
            <p className="fg-scope">6+ accounts.</p>
            <a className="fg-btn" href="https://calendly.com/karthik-karb/30min">Let&rsquo;s talk</a>
          </div>
        </div>
      </div>
    </section>
  );
}
