import { useEffect, useRef, useState } from "react";
import { createScene } from "./scene.js";
import { toggleMode, useIsDark } from "../../theme.js";

function followPointer(e) {
  const box = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - box.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - box.top}px`);
}

function ModeToggle() {
  const dark = useIsDark();
  const label = dark ? "Switch to light mode" : "Switch to dark mode";
  return (
    <button className="hs-mode" type="button" aria-label={label} title={label} onClick={(e) => toggleMode(e.currentTarget)}>
      <svg className="hs-mode__sun" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="4.2" />
        <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.5 1.5M17.2 17.2l1.5 1.5M5.3 18.7l1.5-1.5M17.2 6.8l1.5-1.5" />
      </svg>
      <svg className="hs-mode__moon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20.2 14.4A8.6 8.6 0 0 1 9.6 3.8a8.6 8.6 0 1 0 10.6 10.6Z" />
      </svg>
    </button>
  );
}

const LINKS = [["Why KARB", "#vision"], ["Product", "#workflow"], ["Pricing", "#pricing"], ["FAQ", "https://karb.ai/faq"]];

export default function HeroAndAccountSignup() {
  const stage = useRef(null);
  const nav = useRef(null);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    if (!menu) return;
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      setMenu(false);
      nav.current.querySelector(".hs-burger").focus();
    };
    const onPress = (e) => { if (!nav.current.contains(e.target)) setMenu(false); };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPress);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPress);
    };
  }, [menu]);

  useEffect(() => createScene(stage.current), []);

  return (
    <>
      <nav className="hs-nav" aria-label="Primary" ref={nav}>
        <div className="container hs-nav__row">
          <a className="hs-wordmark" href="#main" aria-label="KARB AI, home">
            KARB<span>ai</span>
          </a>
          <ul className="hs-nav__links">
            {LINKS.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}
          </ul>
          <div className="hs-nav__actions">
            <ModeToggle />
            <a className="hs-btn hs-btn--quiet" href="https://app.karb.ai/">Log in</a>
            <a className="hs-btn hs-btn--primary" href="https://app.karb.ai/">Start free trial</a>
            <button className="hs-burger" type="button" aria-label="Menu" aria-expanded={menu} aria-controls="hs-menu" onClick={() => setMenu(!menu)}>
              <span /><span />
            </button>
          </div>
        </div>
        <div className="hs-menu" id="hs-menu" hidden={!menu}>
          <ul className="container">
            {LINKS.map(([label, href]) => <li key={href}><a href={href} onClick={() => setMenu(false)}>{label}</a></li>)}
            <li className="hs-menu__actions">
              <a className="hs-btn" href="https://app.karb.ai/">Log in</a>
              <a className="hs-btn hs-btn--primary" href="https://app.karb.ai/">Start free trial</a>
            </li>
          </ul>
        </div>
      </nav>

      <header className="hs-hero" id="main">
        <div className="container hs-bento">
          <div className="hs-left">
            <a className="hs-ticker" href="https://app.karb.ai/" aria-label="Start your 7-day free trial">
              <span aria-hidden="true">
                {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                  <b key={i}>Start free trial <i>&rarr;</i></b>
                ))}
              </span>
            </a>
            <div className="hs-copy">
              <h1>
                {["KARB finds", "what\u2019s wrong.", "You decide", "what happens."].map((line, i) => (
                  <span className="hs-line" key={line}>
                    <span style={{ "--line": i }}>{line} </span>
                  </span>
                ))}
              </h1>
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
          </div>

          <div className="hs-stage" onPointerMove={followPointer} data-reveal style={{ "--i": 2 }}>
            <div className="hs-stage__canvas" ref={stage} aria-hidden="true" />
            <article className="hs-panel" aria-label="Example KARB findings">
              <header className="hs-panel__head">Example findings</header>
              <ul className="hs-panel__list">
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
      </header>
    </>
  );
}
