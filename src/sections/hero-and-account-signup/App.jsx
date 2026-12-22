import { useEffect, useRef } from "react";

export default function HeroAndAccountSignup() {
  const stage = useRef(null);

  useEffect(() => {
    let dispose;
    let gone = false;
    import("./scene.js")
      .then(({ createScene }) => {
        if (!gone && stage.current) dispose = createScene(stage.current);
      })
      .catch(() => {}); // No WebGL: the stage keeps its backdrop and findings.
    return () => {
      gone = true;
      dispose?.();
    };
  }, []);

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
            <li><a href="https://karb.ai/faq">FAQ</a></li>
          </ul>
          <div className="hs-nav__actions">
            <a className="hs-btn hs-btn--quiet" href="https://app.karb.ai/">Log in</a>
            <a className="hs-btn hs-btn--primary" href="https://app.karb.ai/">Start free trial</a>
          </div>
        </div>
      </nav>

      <header className="hs-hero" id="main">
        <div className="container hs-bento">
          <div className="hs-copy" data-reveal style={{ "--i": 0 }}>
            <h1>KARB finds what&rsquo;s wrong. You decide what happens.</h1>
            <p className="hs-hero__lead">
              KARB shows you which Meta Ads accounts need attention. <mark>Your team decides what gets changed.</mark>
            </p>
            <div className="hs-hero__actions">
              <a className="hs-btn hs-btn--primary" href="https://app.karb.ai/">Start 7-day free trial</a>
              <a className="hs-btn" href="https://calendly.com/karthik-karb/30min">Book a demo</a>
            </div>
            <dl className="hs-stats">
              <div><dt>Ad spend analysed</dt><dd>&pound;150k+</dd></div>
              <div><dt>Account issues identified</dt><dd>100+</dd></div>
            </dl>
          </div>

          <div className="hs-stage" data-reveal style={{ "--i": 2 }}>
            <div className="hs-stage__canvas" ref={stage} aria-hidden="true" />
            <article className="hs-panel" aria-label="Example KARB findings">
              <header className="hs-panel__head">Example findings</header>
              <ul className="hs-panel__list">
                <li>
                  <span className="hs-panel__name">Destination URL mismatch</span>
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
            </article>
          </div>
        </div>

        <div className="hs-marquee" aria-hidden="true">
          <div className="hs-marquee__track">
            {[0, 1].map((copy) => (
              <span key={copy}>
                {["Audit", "Context", "Optimise", "Execute", "Track", "Audit", "Context", "Optimise", "Execute", "Track"].map((w, i) => (
                  <b key={i}>{w}</b>
                ))}
              </span>
            ))}
          </div>
        </div>
      </header>
    </>
  );
}
