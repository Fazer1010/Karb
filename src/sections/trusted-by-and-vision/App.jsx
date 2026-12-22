import { Words } from "../../motion.jsx";
import founderPhoto from "./assets/karthik-prasad.jpg";

const BADGES = ["Techstars", "Techstart Ventures", "Catalyst", "Go Succeed", "Invest Northern Ireland", "Innovate UK", "Queen\u2019s University Belfast"];

const FACTS = [["8 years", "in performance marketing"], ["500+", "ad accounts managed"], ["£15m+", "ad spend overseen"]];

function tilt(e) {
  if (e.pointerType !== "mouse") return;
  const box = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--px", (e.clientX - box.left) / box.width - 0.5);
  e.currentTarget.style.setProperty("--py", (e.clientY - box.top) / box.height - 0.5);
}

function settle(e) {
  e.currentTarget.style.setProperty("--px", 0);
  e.currentTarget.style.setProperty("--py", 0);
}

export default function TrustedByAndVision() {
  return (
    <section className="tv-section" id="vision">
      <div className="container">
        <h2 className="tv-supported">Supported by</h2>
        <div className="tv-badges">
          <div className="tv-track">
            {[false, true].map((copy) => (
              <ul key={String(copy)} aria-hidden={copy}>
                {BADGES.map((b) => <li key={b}>{b}</li>)}
              </ul>
            ))}
          </div>
        </div>

        <figure className="tv-quote">
          <div className="tv-portrait" data-in="" onPointerMove={tilt} onPointerLeave={settle}>
            <div className="tv-portrait__card">
              <div className="tv-portrait__photo">
                <div><img src={founderPhoto} alt="Karthik Prasad, founder of KARB AI" width={420} height={486} /></div>
              </div>
              {/* The same facts are in the text beside the photo. */}
              <ul aria-hidden="true">
                {FACTS.map(([value, label], i) => (
                  <li key={label} style={{ "--i": i }}><span><b>{value}</b> {label}</span></li>
                ))}
              </ul>
            </div>
          </div>
          <blockquote className="tv-quote__body m-stagger" data-in="">
            <h2><Words>I’ve been in your position.</Words></h2>
            <p>
              I&rsquo;ve spent eight years in performance marketing, managing over 500 ad accounts for more than 120
              brands and overseeing more than &pound;15 million in ad spend.
            </p>
            <p>I knew how to optimise campaigns. The hard part was finding enough time to properly review every account.</p>
            <p>
              I built KARB because I wanted something that would tell me where to spend my time each morning, without
              taking control away from me.
            </p>
            <footer>
              <span className="tv-quote__name">Karthik Prasad</span>
              <span className="tv-quote__role">Founder, KARB AI</span>
            </footer>
          </blockquote>
        </figure>
      </div>
    </section>
  );
}
