import { motion, useMotionTemplate, useMotionValue, MotionConfig } from "framer-motion";

const LINES = ["I build what", "happens after", "you click."];

export default function Hero() {
  const x = useMotionValue(600), y = useMotionValue(200);
  const light = useMotionTemplate`radial-gradient(420px at ${x}px ${y}px, black, transparent)`;
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - r.left); y.set(e.clientY - r.top);
  };
  return (
    <MotionConfig reducedMotion="user">
      <section id="top" onPointerMove={move} className="relative min-h-screen flex items-center px-6 pt-24 overflow-hidden">
        {/* a blueprint grid that only shows where the pointer is */}
        <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-30"
          style={{ maskImage: light, WebkitMaskImage: light, backgroundSize: "44px 44px",
            backgroundImage: "linear-gradient(rgb(var(--accent)) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--accent)) 1px, transparent 1px)" }} />
        <div className="relative mx-auto max-w-6xl w-full">
          <h1 className="font-display font-extrabold tracking-tighter leading-[0.95] text-[clamp(2.8rem,10vw,8.5rem)]">
            {LINES.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-2">
                <motion.span className={`block ${i === 2 ? "text-emerald" : ""}`} initial={{ y: "110%" }} animate={{ y: 0 }}
                  transition={{ delay: i * 0.15, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}>{line}</motion.span>
              </span>
            ))}
          </h1>
          <p className="mt-8 max-w-xl text-lg text-muted">
            Muhammad Zeeshan, backend developer in Lahore. APIs, databases and security, with React on top.
            Open to backend and full-stack roles.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-5 font-semibold">
            <a href="#projects" className="rounded-full bg-emerald text-base px-6 py-3">See my projects</a>
            <a href="#contact" className="underline underline-offset-4">Contact me</a>
            <a href="/assets/cv/Muhammad-Zeeshan-CV.pdf" download className="underline underline-offset-4">Download CV</a>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
