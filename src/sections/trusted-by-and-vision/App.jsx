import founderPhoto from "./assets/karthik-prasad.jpg";

const BADGES = ["Techstars", "Techstart Ventures", "Catalyst", "Go Succeed", "Invest Northern Ireland", "Innovate UK", "Queen\u2019s University Belfast"];

export default function TrustedByAndVision() {
  return (
    <section className="tv-section" id="vision">
      <div className="container">
        <h2 className="tv-supported">Supported by</h2>
        <div className="tv-badges" aria-label="Accelerators and institutions KARB has worked with">
          {BADGES.map((b) => (
            <span className="tv-badge" key={b}>{b}</span>
          ))}
        </div>

        <figure className="tv-quote">
          <img
            className="tv-quote__photo"
            src={founderPhoto}
            alt="Karthik Prasad, founder of KARB AI"
            width={420}
            height={486}
          />
          <blockquote className="tv-quote__body">
            <h2>I&rsquo;ve been in your position.</h2>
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
