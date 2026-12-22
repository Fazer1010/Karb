import founderPhoto from "./assets/karthik-prasad.jpg";

const BADGES = ["Techstars", "Catalyst", "Go Succeed", "Invest Northern Ireland", "Innovate UK", "Queen\u2019s University Belfast"];

export default function TrustedByAndVision() {
  return (
    <section className="tv-section" id="vision">
      <div className="container">
        <p className="tv-eyebrow">Backed by real agency work</p>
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
            <p>
              &ldquo;KARB is built to be the thing that looks at every account, every day, and says exactly
              what it found &mdash; so the agency decides, every time, before anything changes.&rdquo;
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
