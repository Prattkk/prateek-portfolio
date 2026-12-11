import {
  createContext,
  PropsWithChildren,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { sfx } from "./sound";

// "Scroll to build" intro. Every element marked with data-b starts hidden.
// As it scrolls into view, one of a small pool of labeled agent cursors flies
// to it, outlines it, and switches it on.

type Phase = "gate" | "building" | "done";

const AGENTS = [
  { name: "Planner", color: "#FF8F6B" },
  { name: "Retriever", color: "#5FF2C1" },
  { name: "Coder", color: "#8CCBFF" },
  { name: "Critic", color: "#FFA8C9" },
  { name: "Evaluator", color: "#FFE27A" },
  { name: "Router", color: "#BDB0FF" },
  { name: "Parser", color: "#7BE0FF" },
  { name: "Tester", color: "#FFB86B" },
];
const STORE_KEY = "pv-built";

// Spread onto an element to make it a build "layer".
export const B = { "data-b": "" } as const;

const toTop = () => window.scrollTo({ top: 0, left: 0, behavior: "instant" });

const BuildContext = createContext<{ replay: () => void }>({ replay: () => {} });
/** Lets any part of the page start the build intro again. */
export const useBuild = () => useContext(BuildContext);

function initialPhase(): Phase {
  if (typeof window === "undefined") return "done";
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return "done";
  // A link straight to one project opens that project, not the intro.
  if (location.hash.startsWith("#project=")) return "done";
  try {
    if (sessionStorage.getItem(STORE_KEY)) return "done";
  } catch {
    /* storage unavailable: show the intro */
  }
  return "gate";
}

export function BuildProvider({ children }: PropsWithChildren) {
  const [phase, setPhase] = useState<Phase>(initialPhase);
  const [stats, setStats] = useState({ done: 0, total: 0, active: 0, waiting: false });
  const overlayRef = useRef<HTMLDivElement>(null);
  const skipRef = useRef<() => void>(() => {});

  // Hide layers until they are built; lock scrolling behind the gate.
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("pv-building", phase !== "done");
    if (phase === "gate") {
      history.scrollRestoration = "manual";
      toTop();
    }
    document.body.style.overflow = phase === "gate" ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [phase]);

  useEffect(() => {
    if (phase !== "building") return;
    const overlay = overlayRef.current;
    if (!overlay) return;

    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-b]"));
    const total = els.length;
    const pending = new Set(els); // not yet seen on screen
    const queue: HTMLElement[] = []; // seen, waiting for a free agent
    let done = 0;
    let active = 0;
    let finished = false;
    const timers = new Set<number>();
    const later = (fn: () => void, ms: number) => {
      const id = window.setTimeout(() => {
        timers.delete(id);
        fn();
      }, ms);
      timers.add(id);
    };

    // One cursor and one outline box per agent, reused for every layer.
    const pool = AGENTS.map((a) => {
      const cursor = document.createElement("div");
      cursor.className = "pv-cursor";
      cursor.style.setProperty("--c", a.color);
      cursor.innerHTML =
        '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 1l11 6-5 1.5L6 14z" fill="var(--c)" stroke="#070E22" stroke-width="1"/></svg>';
      const tag = document.createElement("span");
      tag.textContent = a.name;
      cursor.appendChild(tag);
      const box = document.createElement("div");
      box.className = "pv-box";
      box.style.setProperty("--c", a.color);
      const dim = document.createElement("span");
      box.appendChild(dim);
      overlay.append(box, cursor);
      // Start scattered around the first screen.
      const x = 80 + Math.random() * (window.innerWidth - 160);
      const y = 120 + Math.random() * (window.innerHeight - 240);
      cursor.style.transform = `translate(${x}px, ${y}px)`;
      return { cursor, box, dim, busy: false };
    });

    const report = () =>
      setStats({ done, total, active, waiting: queue.length === 0 && active === 0 && done < total });

    const finish = (skipped = false) => {
      if (finished) return;
      finished = true;
      if (!skipped) sfx.done();
      els.forEach((el) => el.classList.add("b-on"));
      done = total;
      active = 0;
      report();
      overlay.classList.add("pv-out");
      try {
        sessionStorage.setItem(STORE_KEY, "1");
      } catch {
        /* ignore */
      }
      later(() => setPhase("done"), 700);
    };
    skipRef.current = () => finish(true);

    const complete = (el: HTMLElement) => {
      el.classList.add("b-on");
      sfx.tick(done);
      done++;
      if (done >= total) later(() => finish(), 900);
    };

    // Sort every unseen layer: already scrolled past (switch on at once),
    // on screen now (hand to an agent), or still ahead (leave for later).
    const sweep = () => {
      const vw = window.innerWidth;
      const limit = window.innerHeight * 0.94;
      for (const el of pending) {
        const r = el.getBoundingClientRect();
        if (r.bottom < 0) {
          pending.delete(el);
          complete(el);
        } else if (r.top < limit && r.left < vw && r.right > 0) {
          pending.delete(el);
          queue.push(el);
        }
      }
    };

    const build = (el: HTMLElement) => {
      const agent = pool.find((p) => !p.busy);
      const r = el.getBoundingClientRect();
      // No free agent, or the layer has left the screen: no point animating.
      if (!agent || r.bottom < 0 || r.top > window.innerHeight) {
        if (agent || queue.length > 10) complete(el);
        else queue.unshift(el);
        return;
      }
      agent.busy = true;
      agent.cursor.style.opacity = "1";
      active++;
      const left = r.left + window.scrollX;
      const top = r.top + window.scrollY;
      const s = agent.box.style;
      s.left = `${left}px`;
      s.top = `${top}px`;
      s.width = `${r.width}px`;
      s.height = `${r.height}px`;
      s.opacity = "1";
      agent.dim.textContent = `${Math.round(r.width)} × ${Math.round(r.height)}`;
      // Keep the cursor and its name label inside the screen.
      const cx = Math.min(left + r.width - 4, window.scrollX + window.innerWidth - 96);
      const cy = Math.min(top + r.height - 4, window.scrollY + window.innerHeight - 40);
      agent.cursor.style.transform = `translate(${cx}px, ${cy}px)`;
      later(() => complete(el), 260);
      later(() => {
        agent.box.style.opacity = "0";
        agent.busy = false;
        active--;
        report();
      }, 600);
      // An agent with nothing to do steps aside so it never covers the text.
      later(() => {
        if (!agent.busy) agent.cursor.style.opacity = "0";
      }, 1300);
    };

    const tick = () => {
      if (finished) return;
      sweep();
      const el = queue.shift();
      if (el) build(el);
      report();
      // Catch up faster when the reader scrolls ahead of the agents.
      later(tick, queue.length > 10 ? 20 : queue.length > 4 ? 50 : 90);
    };
    report();
    later(tick, 200);

    return () => {
      finished = true;
      timers.forEach((id) => clearTimeout(id));
      overlay.classList.remove("pv-out");
      overlay.innerHTML = "";
    };
  }, [phase]);

  const start = () => {
    toTop();
    setPhase("building");
  };
  const skipGate = () => {
    try {
      sessionStorage.setItem(STORE_KEY, "1");
    } catch {
      /* ignore */
    }
    setPhase("done");
  };
  const replay = useCallback(() => {
    try {
      sessionStorage.removeItem(STORE_KEY);
    } catch {
      /* ignore */
    }
    document.querySelectorAll(".b-on").forEach((el) => el.classList.remove("b-on"));
    toTop();
    setStats({ done: 0, total: 0, active: 0, waiting: false });
    setPhase("gate");
  }, []);

  const pct = stats.total ? Math.round((stats.done / stats.total) * 100) : 0;

  return (
    <BuildContext.Provider value={{ replay }}>
      {children}
      <div className="pv-overlay" ref={overlayRef} aria-hidden="true" />
      {phase === "gate" && (
        <div className="pv-gate">
          <p className="pv-gate-note">prateek verma · portfolio</p>
          <button className="pv-gate-btn" onClick={start} autoFocus>
            Run agents
            <span className="pv-gate-hint" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 16 16">
                <path d="M2 1l11 6-5 1.5L6 14z" fill="#5FF2C1" stroke="#070E22" strokeWidth="1" />
              </svg>
              <i>click</i>
            </span>
          </button>
          <p className="pv-gate-note">{AGENTS.length} agents standing by to build this page</p>
          <button className="pv-gate-skip" onClick={skipGate}>
            Skip the intro
          </button>
        </div>
      )}
      {phase === "building" && (
        <div className="pv-bar" role="status">
          <span className="pv-bar-dots" aria-hidden="true">
            {AGENTS.slice(0, 5).map((a) => (
              <i key={a.name} style={{ background: a.color }}>
                {a.name[0]}
              </i>
            ))}
          </span>
          <span>
            <b>{stats.active}</b> agents
          </span>
          <span>
            <b>{stats.done}</b>/{stats.total} layers
          </span>
          <span className="pv-bar-line" aria-hidden="true">
            <i style={{ width: `${pct}%` }} />
          </span>
          {stats.waiting && <span className="pv-bar-hint">scroll to keep building</span>}
          <button onClick={() => skipRef.current()}>Skip</button>
        </div>
      )}
    </BuildContext.Provider>
  );
}
