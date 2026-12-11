import { PipeNode } from "./content";

// Lays pipeline steps out in a snake: left to right, then down, then right to
// left. Each node draws the dashed connector to the step that follows it, and
// a dot travels along each connector to show the direction of flow.
export default function Pipeline({ nodes, cols }: { nodes: PipeNode[]; cols: number }) {
  return (
    <div className="pipe" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
      {nodes.map((n, i) => {
        const row = Math.floor(i / cols);
        const pos = i % cols;
        const reversed = row % 2 === 1;
        const col = reversed ? cols - 1 - pos : pos;
        const last = i === nodes.length - 1;
        const endOfRow = pos === cols - 1;
        const conn = last ? "" : endOfRow ? "c-down" : reversed ? "c-left" : "c-right";
        return (
          <div
            key={n.t}
            className={`pipe-node k-${n.k ?? "in"} ${conn}`}
            style={{ gridColumn: col + 1, gridRow: row + 1 }}
          >
            <b>{n.t}</b>
            {n.s && <small>{n.s}</small>}
            {conn && <i className="pipe-dot" style={{ animationDelay: `${i * 0.28}s` }} />}
          </div>
        );
      })}
    </div>
  );
}
