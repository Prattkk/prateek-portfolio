import { useEffect, useRef, useState } from "react";
import { MdArrowOutward, MdChevronLeft, MdChevronRight, MdClose } from "react-icons/md";
import projectData from "../components/projectData";
import { featured, moreIds } from "./content";
import Pipeline from "./Pipeline";
import { sfx } from "./sound";

// Decorative emoji in the old project text are dropped and long dashes become
// commas; the words stay.
export const clean = (s: string) =>
  s
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]\uFE0F?\s*/gu, "")
    .replace(/\s+\u2014\s+/g, ", ")
    .trim();

/** Every project in the order the page shows them. */
export const projectOrder = [...featured.map((f) => f.id), ...moreIds];

// Full-height detail sheet for one project, in that project's card colour.
// Left and right arrows step through the projects; the address bar holds a
// link straight to the open project.
export default function ProjectSheet({
  id,
  twoCols,
  onClose,
  onGo,
}: {
  id: string | null;
  twoCols: boolean;
  onClose: () => void;
  onGo: (id: string) => void;
}) {
  const [copied, setCopied] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);
  const index = id ? projectOrder.indexOf(id) : -1;
  const step = (d: number) =>
    onGo(projectOrder[(index + d + projectOrder.length) % projectOrder.length]);

  useEffect(() => {
    if (!id) return;
    sfx.open();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
      sfx.close();
    };
    // Open and close sounds play once per sheet, not per project.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id === null]);

  useEffect(() => {
    if (!id) return;
    setCopied(false);
    bodyRef.current?.scrollTo(0, 0);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const project = id ? projectData.find((p) => p.id === id) : null;
  if (!id || !project) return null;
  const card = featured.find((f) => f.id === id);
  const group = card ? "Selected work" : "More work";
  const pos = card ? index + 1 : index - featured.length + 1;
  const count = card ? featured.length : moreIds.length;
  const links = [
    { href: project.github, label: "Code" },
    project.prototype && { href: project.prototype, label: "Live prototype" },
    project.medium && { href: project.medium, label: "Read on Medium" },
  ].filter(Boolean) as { href: string; label: string }[];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(location.href);
      setCopied(true);
    } catch {
      /* clipboard blocked: the link is still in the address bar */
    }
  };

  return (
    <div className="psheet-wrap" onClick={onClose}>
      <div
        className={`psheet ${card ? `card-${card.color}` : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label={project.name}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="psheet-bar">
          <span className="mono">
            <span className="hide-sm">{group} · </span>
            {pos} / {count}
          </span>
          <span className="psheet-actions">
            <button className="psheet-copy" onClick={copy}>
              {copied ? "Link copied" : "Copy link"}
            </button>
            <button onClick={() => step(-1)} aria-label="Previous project">
              <MdChevronLeft />
            </button>
            <button onClick={() => step(1)} aria-label="Next project">
              <MdChevronRight />
            </button>
            <button onClick={onClose} aria-label="Close">
              <MdClose />
            </button>
          </span>
        </div>
        <div className="psheet-body" ref={bodyRef} key={id}>
          <p className="mono">{project.category}</p>
          <h2>{card ? card.title : project.name}</h2>
          <p className="psheet-lead">{card ? card.blurb : project.businessProblem}</p>
          <div className="tags">
            {project.tags.map((t) => (
              <span key={t}>{clean(t)}</span>
            ))}
          </div>
          <div className="psheet-links">
            {links.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="btn btn-ink">
                {l.label} <MdArrowOutward />
              </a>
            ))}
          </div>

          {card && (
            <>
              <div className="psheet-stats">
                {card.stats.map((s) => (
                  <div key={s.label}>
                    <small>{s.label}</small>
                    <b>{s.value}</b>
                  </div>
                ))}
              </div>
              <h3>How it works</h3>
              <div className="psheet-pipe">
                <Pipeline nodes={card.nodes} cols={twoCols ? 2 : 3} />
              </div>
            </>
          )}

          <div className="psheet-grid">
            {card && (
              <section>
                <h3>The problem</h3>
                <p>{project.businessProblem}</p>
              </section>
            )}
            <section>
              <h3>What I did</h3>
              <ul>
                {project.whatIDid.map((t) => (
                  <li key={t}>{clean(t)}</li>
                ))}
              </ul>
            </section>
            <section>
              <h3>Key insights</h3>
              <ul>
                {project.keyInsights.map((t) => (
                  <li key={t}>{clean(t)}</li>
                ))}
              </ul>
            </section>
            <section>
              <h3>Outcome</h3>
              <p>{clean(project.outcome)}</p>
            </section>
            <section>
              <h3>Stack</h3>
              <p className="mono">{project.toolsAndTech}</p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
