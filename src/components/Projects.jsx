import { motion } from "framer-motion";
 
// One object per project. "image: null" (Monitoring Dashboard) means we
// don't have a screenshot for it yet — the card falls back to an icon
// tile instead of a broken image.
const PROJECTS = [
  {
    title: "API Gateway Protection",
    description:
      "A security-focused API key management system — generate, secure, and monitor API keys with request-level protection.",
    image: "/assets/projects/api-gateway-landing.png",
    tech: ["Node.js", "Express", "Security Middleware"],
    link: "https://api-gateway-protection.vercel.app/",
  },
  {
    title: "Billing & Sales Management System",
    description:
      "A backend-driven billing platform for tracking sales, invoices, and payments, built on Express and PostgreSQL.",
    image: "/assets/projects/billing-saas.png",
    tech: ["Node.js", "Express", "PostgreSQL"],
    link: "https://billing-and-sales-management-system.vercel.app/",
  },
  {
    title: "System Health & Incident Monitoring Dashboard",
    description:
      "A production-style monitoring system with scheduled health checks, live incident tracking, and email alerts.",
    image: null,
    tech: ["MERN", "PostgreSQL", "Redis"],
    link: "https://system-health-incident-monitoring-d.vercel.app/",
  },
  {
    title: "ElectroHub — E-Commerce Website",
    description:
      "A full electronics storefront with product browsing, cart, and checkout, deployed as a decoupled frontend and API.",
    image: "/assets/projects/electrohub-hero.png",
    tech: ["React", "Vite", "Node.js", "Express"],
    link: "https://ecommerce-website-project-h3qs.vercel.app/",
  },
];

const GITHUB_ALL_PROJECTS = "https://tinyurl.com/eyax3ydz";

export default function Projects() {
  return (
    <section id="projects" className="px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-display text-4xl sm:text-5xl font-extrabold">Things I’ve built</h2>
        {PROJECTS.map((p, i) => (
          <motion.article initial={{ opacity: 0, y: 80 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.8 }} key={p.title} className="mt-10 border-t-2 border-ink pt-8 grid gap-8 md:grid-cols-2 items-center">
            <div className={i % 2 ? "md:order-2" : ""}>
              <h3 className="font-display text-2xl sm:text-3xl font-bold">{p.title}</h3>
              <p className="mt-3 text-muted max-w-md">{p.description}</p>
              <p className="mt-3 text-sm font-semibold">{p.tech.join(", ")}</p>
              <a href={p.link} target="_blank" rel="noopener noreferrer"
                className="mt-5 inline-block rounded bg-emerald px-4 py-2 font-semibold text-base">Open live demo</a>
            </div>
            {p.image ? (
              <img src={p.image} alt={`${p.title} screenshot`} loading="lazy"
                className="w-full aspect-video object-cover object-top rounded-md border border-border transition duration-500 hover:scale-[1.03] hover:-rotate-1" />
            ) : (
              <ol className="space-y-3 font-mono text-sm">
                {["Scheduled health check", "Incident is tracked", "Email alert is sent"].map((x, n) => (
                  <li key={x} className="rounded border border-ink bg-surface p-3" style={{ marginLeft: n * 24 }}>{x}</li>
                ))}
              </ol>
            )}
          </motion.article>
        ))}
        <a href={GITHUB_ALL_PROJECTS} target="_blank" rel="noopener noreferrer"
          className="mt-10 inline-block underline underline-offset-4 font-semibold">All projects on GitHub</a>
      </div>
    </section>
  );
}
