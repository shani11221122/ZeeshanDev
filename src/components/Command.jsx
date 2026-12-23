import { useEffect, useRef, useState } from "react";

const go = (id) => () => document.getElementById(id)?.scrollIntoView();
const open = (url) => () => window.open(url, "_blank", "noopener,noreferrer");
const ACTIONS = [
  ["Switch dark / light theme", () => {
    const light = document.documentElement.classList.toggle("light");
    try { localStorage.setItem("theme", light ? "light" : "dark"); } catch {}
  }],
  ["Go to projects", go("projects")],
  ["Go to contact", go("contact")],
  ["View CV", open("/assets/cv/Muhammad-Zeeshan-CV.pdf")],
  ["Open GitHub", open("https://github.com/shani11221122")],
  ["Open LinkedIn", open("https://www.linkedin.com/in/muhammad-zeeshanali/")],
];

export default function Command() {
  const box = useRef(null);
  const [q, setQ] = useState("");
  useEffect(() => {
    try { if (localStorage.getItem("theme") === "light") document.documentElement.classList.add("light"); } catch {}
    const key = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (!box.current.open) box.current.showModal();
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  const found = ACTIONS.filter(([name]) => name.toLowerCase().includes(q.toLowerCase()));
  const run = (fn) => { box.current.close(); setQ(""); fn(); };
  return (
    <>
      <button onClick={() => box.current.showModal()} className="fixed bottom-4 right-4 z-40 glass px-4 py-3 text-sm font-semibold">
        Menu (Ctrl K)
      </button>
      <dialog ref={box} aria-label="Quick menu" className="w-[min(92vw,30rem)] rounded-lg border border-border bg-surface text-ink p-3 backdrop:bg-black/60">
        <form onSubmit={(e) => { e.preventDefault(); if (found[0]) run(found[0][1]); }}>
          <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Type a command"
            aria-label="Type a command" className="w-full bg-surface2 rounded p-3" />
        </form>
        {found.map(([name, fn]) => (
          <button key={name} onClick={() => run(fn)} className="block w-full text-left rounded p-3 hover:bg-emerald-soft">{name}</button>
        ))}
        <button onClick={() => box.current.close()} className="p-3 text-sm text-muted">Close</button>
      </dialog>
    </>
  );
}
