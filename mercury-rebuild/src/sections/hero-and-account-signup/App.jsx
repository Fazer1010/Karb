export default function HeroAndAccountSignup() {
  return (
    <>
      <nav className="hs-nav" aria-label="Primary">
        <div className="container hs-nav__row">
          <a className="hs-wordmark" href="#main" aria-label="KARB AI, home">
            KARB<span>ai</span>
          </a>
          <ul className="hs-nav__links">
            <li><a href="#vision">Why KARB</a></li>
            <li><a href="#workflow">Product</a></li>
            <li><a href="#pricing">Pricing</a></li>
            <li><a href="#faq">FAQ</a></li>
          </ul>
          <div className="hs-nav__actions">
            <a className="hs-btn hs-btn--quiet" href="https://app.karb.ai/">Log in</a>
            <a className="hs-btn hs-btn--primary" href="https://app.karb.ai/">Start free trial</a>
          </div>
        </div>
      </nav>

      <header className="hs-hero" id="main">
        <div className="hs-hero__glow" aria-hidden="true" />
        <div className="container hs-hero__inner">
          <h1 data-reveal style={{ "--i": 0 }}>
            KARB finds what&rsquo;s wrong.
            <br />
            You decide what happens.
          </h1>
          <p className="hs-hero__lead" data-reveal style={{ "--i": 1 }}>
            Your Meta Ads accounts, checked every day. Nothing changes until someone on your team says so.
          </p>
          <form
            className="hs-hero__form"
            data-reveal
            style={{ "--i": 2 }}
            onSubmit={(e) => e.preventDefault()}
          >
            <input type="email" required placeholder="Enter your email" aria-label="Email address" />
            <button type="submit" className="hs-btn hs-btn--primary">Start free trial</button>
            <a className="hs-btn hs-btn--quiet" href="https://calendly.com/karthik-karb/30min">Book a demo</a>
          </form>
          <p className="hs-hero__disclaimer" data-reveal style={{ "--i": 3 }}>
            Nothing changes without your approval.
          </p>
        </div>

        <div className="hs-panel-wrap" data-reveal style={{ "--i": 4 }}>
          <article className="hs-panel" aria-label="Example KARB findings">
            <header className="hs-panel__head">
              <span>Findings</span>
              <span className="hs-panel__count">3 open</span>
            </header>
            <ul className="hs-panel__list">
              <li>
                <span className="hs-panel__name">Destination URL mismatch</span>
                <span className="hs-chip hs-chip--flag">Flagged</span>
              </li>
              <li>
                <span className="hs-panel__name">Delivery terms disagree</span>
                <span className="hs-chip hs-chip--flag">Flagged</span>
              </li>
              <li>
                <span className="hs-panel__name">Conflicting discount offers</span>
                <span className="hs-chip hs-chip--flag">Flagged</span>
              </li>
              <li>
                <span className="hs-panel__name">Budget increase, Outdoor Prospecting</span>
                <span className="hs-chip hs-chip--ok">Cleared</span>
              </li>
            </ul>
            <a className="hs-panel__link" href="#workflow">View all findings <span aria-hidden="true">&rarr;</span></a>
          </article>
        </div>
      </header>
    </>
  );
}
