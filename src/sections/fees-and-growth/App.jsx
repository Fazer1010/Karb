import { useState } from "react";
import { CountUp, Words } from "../../motion.jsx";

const GROWTH_LIMIT = 5;
const MAX = 12;

export default function FeesAndGrowth() {
  const [accounts, setAccounts] = useState(3);
  const growth = accounts <= GROWTH_LIMIT;

  return (
    <section className="fg-section" id="pricing">
      <div className="container">
        <h2 data-in=""><Words>Stop losing hours to manual reviews. Start acting on what we find.</Words></h2>

        <div className="fg-items m-stagger" data-in="">
          <div>
            <svg className="fg-glyph" viewBox="0 0 64 64" aria-hidden="true">
              <text x="32" y="46" textAnchor="middle">%</text>
              <path className="fg-strike" d="M10 54 L54 10" pathLength="100" />
            </svg>
            <h3>No percentage of client spend</h3>
            <p>Ever. You pay for accounts managed, not a cut of what your clients spend on ads.</p>
          </div>
          <div>
            <svg className="fg-glyph fg-glyph--stack" viewBox="0 0 64 64" aria-hidden="true">
              <rect x="8" y="44" width="48" height="12" rx="4" />
              <rect x="8" y="27" width="48" height="12" rx="4" />
              <rect x="8" y="10" width="48" height="12" rx="4" />
            </svg>
            <h3>Priced by accounts managed</h3>
            <p>One flat monthly price for up to five client accounts, with every feature included.</p>
          </div>
          <div>
            <svg className="fg-glyph fg-glyph--days" viewBox="0 0 64 64" aria-hidden="true">
              {Array.from({ length: 7 }, (_, i) => (
                <rect key={i} x={4 + (i % 4) * 15} y={i < 4 ? 17 : 34} width="11" height="13" rx="3" style={{ "--i": i }} />
              ))}
            </svg>
            <h3>7-day free trial</h3>
            <p>See what KARB finds in one client account before you decide anything.</p>
          </div>
        </div>

        <div className="fg-picker m-up" data-in="">
          <label htmlFor="fg-accounts">How many client accounts do you manage?</label>
          <output htmlFor="fg-accounts">{accounts === MAX ? `${MAX}+` : accounts}</output>
          <input
            id="fg-accounts"
            type="range"
            min="1"
            max={MAX}
            value={accounts}
            onChange={(e) => setAccounts(Number(e.target.value))}
            style={{ "--fill": `${((accounts - 1) / (MAX - 1)) * 100}%` }}
          />
          <div className="fg-tiles" aria-hidden="true">
            {Array.from({ length: MAX }, (_, i) => <i key={i} className={i < accounts ? "is-on" : ""} />)}
          </div>
        </div>

        <div className="fg-plans" data-in="">
          <div className={"fg-plan" + (growth ? " is-fit" : "")}>
            <h3>Growth {growth && <em>Fits you</em>}</h3>
            <p className="fg-price"><span className="num"><CountUp value="£299" /></span><small>/month</small></p>
            <p className="fg-scope">Up to 5 accounts.</p>
            <a className="fg-btn fg-btn--primary" href="https://app.karb.ai/">Start 7-day free trial</a>
          </div>
          <div className={"fg-plan" + (growth ? "" : " is-fit")}>
            <h3>Agency {!growth && <em>Fits you</em>}</h3>
            <p className="fg-price">Custom</p>
            <p className="fg-scope">6 or more accounts.</p>
            <a className="fg-btn" href="https://calendly.com/karthik-karb/30min">Let&rsquo;s talk</a>
          </div>
        </div>
      </div>
    </section>
  );
}
