import { useRef, useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";

const STEPS = [
  ["A request arrives", "Someone calls the API. Nothing is trusted yet."],
  ["Who are you?", "The key is checked. A missing or wrong key gets 401."],
  ["Too fast?", "The rate limit is checked. Too many calls get 429."],
  ["Is the input safe?", "Data is validated before it reaches the database."],
  ["200 OK", "Only now does the response go back."],
];

export default function Journey() {
  const ref = useRef(null);
  const [step, setStep] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  // scroll position (0 to 1) becomes a step number (0 to 4)
  useMotionValueEvent(scrollYProgress, "change", (v) => setStep(Math.min(4, Math.floor(v * 5))));

  return (
    <section ref={ref} aria-label="How a protected request works" className="relative h-[350vh]">
      <div className="sticky top-0 h-screen flex flex-col justify-center px-6">
        <div className="mx-auto max-w-6xl w-full">
          <p className="text-muted">Scroll to follow one request (a simplified example)</p>
          <h2 aria-live="polite" className="mt-3 font-display font-extrabold text-4xl sm:text-7xl">{STEPS[step][0]}</h2>
          <p className="mt-4 text-lg text-muted min-h-14">{STEPS[step][1]}</p>
          <div className="relative mt-10 h-1 bg-surface2">
            <motion.div className="h-full bg-emerald origin-left" style={{ scaleX: scrollYProgress }} />
          </div>
          <ol className="mt-4 grid grid-cols-5 gap-2">
            {["Request", "Auth", "Limit", "Validate", "Response"].map((n, i) => (
              <li key={n} className={`border rounded py-4 text-center text-xs sm:text-base transition-all duration-500 ${
                i <= step ? "border-emerald text-emerald" : "border-border text-muted"} ${i === step ? "-translate-y-2 bg-emerald-soft" : ""}`}>{n}</li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
