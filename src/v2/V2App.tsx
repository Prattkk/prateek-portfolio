import { useEffect, useRef, useState } from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import {
  MdArrowOutward,
  MdOutlineMail,
  MdOutlinePhone,
  MdVolumeOff,
  MdVolumeUp,
} from "react-icons/md";
import { TbFileText } from "react-icons/tb";
import projectData from "../components/projectData";
import { B, BuildProvider, useBuild } from "./Build";
import {
  about,
  education,
  experience,
  featured,
  metrics,
  moreIds,
  person,
  skills,
} from "./content";
import Pipeline from "./Pipeline";
import ProjectSheet, { clean, projectOrder } from "./ProjectSheet";
import { sfx, useMuted } from "./sound";
import "./v2.css";

const byId = (id: string) => projectData.find((p) => p.id === id)!;

function Nav() {
  const muted = useMuted();
  return (
    <nav className="pv-nav" {...B}>
      <a href="#top" className="pv-nav-logo">
        <span>PV</span>Prateek Verma
      </a>
      <a href="#work">Work</a>
      <a href="#about">About</a>
      <a href="#experience" className="hide-sm">
        Experience
      </a>
      <button
        className="pv-nav-sound"
        onClick={() => sfx.toggleMuted()}
        aria-pressed={!muted}
        aria-label={muted ? "Turn sounds on" : "Mute sounds"}
        title={muted ? "Turn sounds on" : "Mute sounds"}
      >
        {muted ? <MdVolumeOff /> : <MdVolumeUp />}
      </button>
      <a href={person.resume} target="_blank" rel="noreferrer" className="pv-nav-cta">
        Resume
      </a>
    </nav>
  );
}

function ContactIcons() {
  return (
    <span className="icons">
      <a href={`mailto:${person.email}`} aria-label="Email">
        <MdOutlineMail />
      </a>
      <a href={person.github} target="_blank" rel="noreferrer" aria-label="GitHub">
        <FaGithub />
      </a>
      <a href={person.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
        <FaLinkedinIn />
      </a>
      <a href={person.resume} target="_blank" rel="noreferrer" aria-label="Resume">
        <TbFileText />
      </a>
    </span>
  );
}

// "Get in touch" opens a small card with every way to reach me.
function TalkPopover() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  const closeTimer = useRef(0);
  const lastPointer = useRef("");
  // With a mouse the card opens on hover and closes shortly after the pointer
  // leaves. Touch and keyboard toggle it with a tap or Enter.
  const enter = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    window.clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const leave = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    closeTimer.current = window.setTimeout(() => setOpen(false), 180);
  };
  const press = () => {
    const mouse = lastPointer.current === "mouse";
    lastPointer.current = "";
    setOpen((o) => (mouse ? true : !o));
  };
  useEffect(() => () => window.clearTimeout(closeTimer.current), []);
  useEffect(() => {
    if (!open) return;
    sfx.open();
    const away = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("keydown", key);
    };
  }, [open]);
  const rows = [
    { icon: <MdOutlineMail />, label: "Email", value: person.email, href: `mailto:${person.email}` },
    { icon: <MdOutlinePhone />, label: "Phone", value: person.phone, href: person.phoneHref },
    { icon: <FaGithub />, label: "GitHub", value: "github.com/prattkk", href: person.github },
    {
      icon: <FaLinkedinIn />,
      label: "LinkedIn",
      value: "in/prateek-verma11",
      href: person.linkedin,
    },
    { icon: <TbFileText />, label: "Resume", value: "PDF", href: person.resume },
  ];
  return (
    <span className="talk" ref={ref} onPointerEnter={enter} onPointerLeave={leave}>
      <button
        className="mono status"
        onPointerDown={(e) => (lastPointer.current = e.pointerType)}
        onClick={press}
        aria-expanded={open}
      >
        <i /> <u>Get in touch</u>
      </button>
      {open && (
        <span className="talk-card" role="dialog" aria-label="Contact details">
          <b>Let's talk</b>
          <small>Email is the fastest way to reach me.</small>
          {rows.map((r) => (
            <a
              key={r.label}
              href={r.href}
              target={r.href.startsWith("http") || r.label === "Resume" ? "_blank" : undefined}
              rel="noreferrer"
            >
              {r.icon}
              <span>{r.label}</span>
              <span className="mono">{r.value}</span>
            </a>
          ))}
        </span>
      )}
    </span>
  );
}

function Hero() {
  const ref = useRef<HTMLElement>(null);
  // The hero stays put while the page slides over it, shrinking slightly.
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const p = Math.min(Math.max(window.scrollY / window.innerHeight, 0), 1);
      el.style.setProperty("--p", p.toFixed(3));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <header className="hero" id="top" ref={ref}>
      <div className="hero-top" {...B}>
        <span className="mono">
          {person.name} · {person.role}
        </span>
        <TalkPopover />
      </div>
      <div className="hero-grid">
        <h1 className="hero-name" aria-label={person.name}>
          <span {...B}>PRATEEK</span>
          <span {...B}>VERMA</span>
        </h1>
        <div className="hero-side">
          <dl className="info">
            <div {...B}>
              <dt>Now</dt>
              <dd>{person.now}</dd>
            </div>
            <div {...B}>
              <dt>Research</dt>
              <dd>{person.research}</dd>
            </div>
            <div {...B}>
              <dt>Based in</dt>
              <dd>{person.location}</dd>
            </div>
            <div {...B}>
              <dt>Contact</dt>
              <dd>
                <ContactIcons />
              </dd>
            </div>
          </dl>
          <p className="hero-tag" {...B}>
            I build agentic AI systems and LLM data products, <em>evaluated before they ship.</em>
          </p>
          <div className="hero-cta" {...B}>
            <a href={`mailto:${person.email}`} className="btn btn-light">
              Email me
            </a>
            <a href="#work" className="btn btn-ghost">
              See the work
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

function About() {
  return (
    <section className="sec" id="about">
      <div className="sec-head">
        <h2 {...B}>About</h2>
      </div>
      <p className="lead" {...B}>
        {about}
      </p>

      <h3 className="sub-head" {...B}>
        Impact
      </h3>
      <div className="metrics">
        {metrics.map((m) => (
          <div key={m.label} className="metric" {...B}>
            <b>{m.value}</b>
            <span>{m.label}</span>
            <small className="mono">{m.detail}</small>
          </div>
        ))}
      </div>

      <h3 className="sub-head" {...B}>
        What I do
      </h3>
      <div className="skills">
        {skills.map((s) => (
          <div key={s.key} className="skill" {...B}>
            <p className="mono">{s.sub}</p>
            <h4>{s.key}</h4>
            <p>{s.text}</p>
            <div className="tags">
              {s.tags.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="sec sec-white" id="experience">
      <div className="sec-head">
        <h2 {...B}>Experience</h2>
      </div>
      <div className="rows">
        {experience.map((e) => (
          <article key={e.company} className="row" {...B}>
            <p className="mono row-date">{e.dates}</p>
            <div>
              <h3>{e.company}</h3>
              <p className="row-role">{e.role}</p>
              <p className="mono">{e.place}</p>
            </div>
            <p className="row-text">{e.text}</p>
          </article>
        ))}
      </div>

      <div className="sec-head sec-head-gap">
        <h2 {...B}>Education</h2>
      </div>
      <div className="rows">
        {education.map((e) => (
          <article key={e.school} className="row" {...B}>
            <p className="mono row-date">{e.dates}</p>
            <div>
              <h3>{e.school}</h3>
              <p className="row-role">{e.degree}</p>
              <p className="mono">{e.college}</p>
            </div>
            <div className="row-text">
              <p className="row-score">{e.score}</p>
              <div className="tags">
                {e.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function useNarrow(query: string) {
  const [match, setMatch] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setMatch(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [query]);
  return match;
}

function Work({ open }: { open: (id: string) => void }) {
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const swipe = useNarrow("(max-width: 900px)");
  const twoCols = useNarrow("(max-width: 560px)");

  // Desktop: the section pins and vertical scrolling moves the cards sideways.
  // Phones and tablets: the row is swiped directly.
  useEffect(() => {
    const pin = pinRef.current;
    const track = trackRef.current;
    if (!pin || !track) return;
    if (swipe) {
      pin.style.height = "";
      track.style.transform = "";
      return;
    }
    let distance = 0;
    let raf = 0;
    const measure = () => {
      distance = Math.max(0, track.scrollWidth - window.innerWidth);
      pin.style.height = `calc(100vh + ${distance}px)`;
      update();
    };
    const update = () => {
      raf = 0;
      const y = Math.min(Math.max(-pin.getBoundingClientRect().top, 0), distance);
      track.style.transform = `translate3d(${-y}px, 0, 0)`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [swipe]);

  return (
    <section className="work" id="work">
      <div className="work-pin" ref={pinRef}>
        <div className="work-sticky">
          <div className="sec-head work-head">
            <h2 {...B}>Selected work</h2>
            <a href={person.github} target="_blank" rel="noreferrer" className="mono" {...B}>
              All projects on GitHub <MdArrowOutward />
            </a>
          </div>
          <div className="work-track" ref={trackRef}>
            {featured.map((c, i) => (
              <button
                key={c.id}
                className={`card card-${c.color}`}
                onClick={() => open(c.id)}
                {...B}
              >
                <span className="mono">
                  {String(i + 1).padStart(2, "0")} / {c.kicker}
                </span>
                <h3>{c.title}</h3>
                <p className="card-blurb">{c.blurb}</p>
                <Pipeline nodes={c.nodes} cols={twoCols ? 2 : 3} />
                <span className="card-stats">
                  {c.stats.map((s) => (
                    <span key={s.label}>
                      <small>{s.label}</small>
                      <b>{s.value}</b>
                    </span>
                  ))}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="more">
        <h3 className="sub-head" {...B}>
          More work
        </h3>
        <div className="rows">
          {moreIds.map((id, i) => {
            const p = byId(id);
            return (
              <button key={id} className="row row-btn" onClick={() => open(id)} {...B}>
                <p className="mono row-date">
                  {String(featured.length + i + 1).padStart(2, "0")} / {p.category}
                </p>
                <div>
                  <h3>{p.name}</h3>
                  <p className="mono">{p.tools}</p>
                </div>
                <p className="row-text">
                  {clean(p.outcome)}
                  <span className="row-more">
                    Details <MdArrowOutward />
                  </span>
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// Current time in Chicago, refreshed a few times a minute.
function useChicagoTime() {
  const now = () =>
    new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Chicago",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(new Date());
  const [time, setTime] = useState(now);
  useEffect(() => {
    const id = window.setInterval(() => setTime(now()), 20000);
    return () => window.clearInterval(id);
  }, []);
  return time;
}

const NAME_COLORS = ["#ff8f6b", "#8ccbff", "#ffe27a", "#bdb0ff", "#ffa8c9", "#5ff2c1"];

// The giant name at the bottom of the page. Each letter fills with a colour
// when hovered, and the whole name stretches taller the faster the page is
// scrolled, then springs back.
function FooterName() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let lastY = window.scrollY;
    let lastT = performance.now();
    let speed = 0; // smoothed scroll speed, px per ms
    let stretch = 0;
    const frame = (t: number) => {
      const dt = Math.max(t - lastT, 1);
      speed += (Math.abs(window.scrollY - lastY) / dt - speed) * 0.2;
      lastY = window.scrollY;
      lastT = t;
      const target = 0.26 * (1 - Math.exp(-speed / 0.45));
      stretch += (target - stretch) * 0.2;
      el.style.transform = stretch > 0.0005 ? `scaleY(${(1 + stretch).toFixed(4)})` : "";
      raf = requestAnimationFrame(frame);
    };
    // Only run near the bottom of the page. It starts a screen early so the
    // name is already stretched when it scrolls into view.
    const io = new IntersectionObserver(
      ([entry]) => {
        cancelAnimationFrame(raf);
        if (entry.isIntersecting) {
          lastY = window.scrollY;
          lastT = performance.now();
          raf = requestAnimationFrame(frame);
        } else {
          speed = 0;
          stretch = 0;
          el.style.transform = "";
        }
      },
      { rootMargin: "900px 0px" }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);
  let n = 0;
  return (
    <div className="contact-name" aria-hidden="true" {...B}>
      <div ref={ref}>
        {"PRATEEK VERMA".split("").map((ch, i) =>
        ch === " " ? (
          <span key={i} className="gap" />
        ) : (
          <span
            key={i}
            style={{ color: NAME_COLORS[n++ % NAME_COLORS.length] }}
            onPointerEnter={() => sfx.hover()}
          >
            <i>{ch}</i>
          </span>
        )
      )}
      </div>
    </div>
  );
}

function Contact() {
  const { replay } = useBuild();
  const time = useChicagoTime();
  return (
    <footer className="contact" id="contact">
      <div className="contact-grid">
        <div>
          <h2 {...B}>
            Let's talk agents, evals, and data.
          </h2>
          <div className="hero-cta" {...B}>
            <a href={`mailto:${person.email}`} className="btn btn-mint">
              Email me
            </a>
            <a href={person.resume} target="_blank" rel="noreferrer" className="btn btn-ghost">
              Resume
            </a>
          </div>
        </div>
        <dl className="info">
          <div {...B}>
            <dt>Email</dt>
            <dd>
              <a href={`mailto:${person.email}`}>{person.email}</a>
            </dd>
          </div>
          <div {...B}>
            <dt>Phone</dt>
            <dd>
              <a href={person.phoneHref}>{person.phone}</a>
            </dd>
          </div>
          <div {...B}>
            <dt>Based in</dt>
            <dd>
              {person.location} · {time} local time
            </dd>
          </div>
          <div {...B}>
            <dt>Elsewhere</dt>
            <dd className="links">
              <a href={person.github} target="_blank" rel="noreferrer">
                <FaGithub /> GitHub
              </a>
              <a href={person.linkedin} target="_blank" rel="noreferrer">
                <FaLinkedinIn /> LinkedIn
              </a>
              <a href={person.resume} target="_blank" rel="noreferrer">
                <TbFileText /> Resume
              </a>
            </dd>
          </div>
        </dl>
      </div>
      <p className="mono contact-foot" {...B}>
        © 2026 · Designed and developed by Prateek Verma ·{" "}
        <button onClick={replay}>Watch this page build</button>
      </p>
      <FooterName />
    </footer>
  );
}

const projectFromHash = () => {
  const id = decodeURIComponent(location.hash.replace(/^#project=/, ""));
  return location.hash.startsWith("#project=") && projectOrder.includes(id) ? id : null;
};

export default function V2App() {
  const [projectId, setProjectId] = useState<string | null>(projectFromHash);
  const twoCols = useNarrow("(max-width: 560px)");

  // The address bar always holds a link to the open project.
  const show = (id: string | null) => {
    setProjectId(id);
    history.replaceState(null, "", id ? `#project=${id}` : location.pathname + location.search);
  };
  useEffect(() => {
    const onHash = () => setProjectId(projectFromHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  // Interface sounds: a soft tick on hover, a tap on press.
  useEffect(() => {
    const hit = (t: EventTarget | null) => (t instanceof Element ? t.closest("a, button") : null);
    const over = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const el = hit(e.target);
      if (el && el !== hit(e.relatedTarget)) sfx.hover();
    };
    const down = (e: PointerEvent) => {
      sfx.unlock();
      if (hit(e.target)) sfx.click();
    };
    const key = () => sfx.unlock();
    document.addEventListener("pointerover", over);
    document.addEventListener("pointerdown", down);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("pointerover", over);
      document.removeEventListener("pointerdown", down);
      document.removeEventListener("keydown", key);
    };
  }, []);

  return (
    <BuildProvider>
      <Nav />
      <Hero />
      <main className="sheet">
        <About />
        <Experience />
        <Work open={show} />
      </main>
      <Contact />
      <ProjectSheet id={projectId} twoCols={twoCols} onClose={() => show(null)} onGo={show} />
    </BuildProvider>
  );
}
