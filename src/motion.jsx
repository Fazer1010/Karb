import { Fragment, useEffect, useRef, useState } from "react";

const prefersReduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Splits a plain string into words that rise one after another. */
export function Words({ children }) {
  return children.split(" ").map((word, i) => (
    <Fragment key={i}>
      <span className="m-word"><span style={{ "--w": i }}>{word}</span></span>{" "}
    </Fragment>
  ));
}

/** Counts the number inside a string such as "£150k+" up from zero when it scrolls into view. */
export function CountUp({ value }) {
  const ref = useRef(null);
  const [, before, digits, after] = value.match(/^(\D*)(\d+)(.*)$/);
  const [n, setN] = useState(Number(digits));

  useEffect(() => {
    if (prefersReduced()) return;
    let frame = 0;
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      seen.disconnect();
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min((now - start) / 1600, 1);
        setN(Math.round(Number(digits) * (1 - (1 - p) ** 4)));
        if (p < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    seen.observe(ref.current);
    return () => {
      seen.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [digits]);

  return (
    <span ref={ref}>
      <span aria-hidden="true">{before}{n}{after}</span>
      <span className="m-sr">{value}</span>
    </span>
  );
}
