"use client";

import { useState } from "react";
import type { ArchEdge, ArchNode, Layer } from "@/data/projects/data";

const W = 120;
const H = 44;

const layerDot: Record<Layer, string> = {
  client: "fill-sky-500",
  api: "fill-emerald-500",
  data: "fill-amber-500",
  cache: "fill-rose-500",
  worker: "fill-violet-500",
  external: "fill-neutral-500",
};

const layerChip: Record<Layer, string> = {
  client: "bg-sky-500/10 text-sky-700 dark:text-sky-400",
  api: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
  data: "bg-amber-500/10 text-amber-700 dark:text-amber-400",
  cache: "bg-rose-500/10 text-rose-700 dark:text-rose-400",
  worker: "bg-violet-500/10 text-violet-700 dark:text-violet-400",
  external: "bg-neutral-500/10 text-neutral-700 dark:text-neutral-300",
};

function line(a: ArchNode, b: ArchNode) {
  const ca = { x: a.x + W / 2, y: a.y + H / 2 };
  const cb = { x: b.x + W / 2, y: b.y + H / 2 };
  const dx = cb.x - ca.x;
  const dy = cb.y - ca.y;
  const len = Math.hypot(dx, dy) || 1;
  const t =
    Math.min(
      dx === 0 ? Infinity : W / 2 / Math.abs(dx),
      dy === 0 ? Infinity : H / 2 / Math.abs(dy)
    ) +
    4 / len;
  return {
    x1: ca.x + dx * t,
    y1: ca.y + dy * t,
    x2: cb.x - dx * t,
    y2: cb.y - dy * t,
  };
}

export default function ArchitectureDiagram({
  nodes,
  edges,
}: {
  nodes: ArchNode[];
  edges: ArchEdge[];
}) {
  const [selectedId, setSelectedId] = useState(nodes[0]?.id);
  const selected = nodes.find((n) => n.id === selectedId);
  const byId = new Map(nodes.map((n) => [n.id, n]));

  return (
    <div>
      <p className="mb-3 font-mono text-xs text-neutral-500">
        Click a node to read the technical note.
      </p>

      <div className="overflow-x-auto rounded-xl border border-neutral-200 bg-neutral-50 p-2 dark:border-neutral-800 dark:bg-neutral-900/40">
        <svg
          viewBox="0 0 640 260"
          className="h-auto w-full min-w-[520px]"
          role="group"
          aria-label="Architecture diagram"
        >
          <defs>
            <marker
              id="arch-arrow"
              markerWidth="8"
              markerHeight="8"
              refX="7"
              refY="4"
              orient="auto"
            >
              <path d="M0,0 L8,4 L0,8 z" className="fill-neutral-400 dark:fill-neutral-500" />
            </marker>
          </defs>

          {edges.map((e) => {
            const a = byId.get(e.from);
            const b = byId.get(e.to);
            if (!a || !b) return null;
            const p = line(a, b);
            const active = selectedId === e.from || selectedId === e.to;
            return (
              <g key={`${e.from}-${e.to}`}>
                <line
                  {...p}
                  markerEnd="url(#arch-arrow)"
                  strokeWidth={active ? 1.5 : 1}
                  className={
                    active
                      ? "stroke-neutral-700 dark:stroke-neutral-300"
                      : "stroke-neutral-300 dark:stroke-neutral-700"
                  }
                />
                {e.label && (
                  <text
                    x={(p.x1 + p.x2) / 2}
                    y={(p.y1 + p.y2) / 2 - 5}
                    textAnchor="middle"
                    strokeWidth={3}
                    style={{ paintOrder: "stroke" }}
                    className="fill-neutral-500 stroke-neutral-50 font-mono text-[10px] dark:stroke-neutral-950"
                  >
                    {e.label}
                  </text>
                )}
              </g>
            );
          })}

          {nodes.map((n) => {
            const isSelected = n.id === selectedId;
            return (
              <g
                key={n.id}
                role="button"
                tabIndex={0}
                aria-pressed={isSelected}
                aria-label={n.label}
                onClick={() => setSelectedId(n.id)}
                onKeyDown={(ev) => {
                  if (ev.key === "Enter" || ev.key === " ") {
                    ev.preventDefault();
                    setSelectedId(n.id);
                  }
                }}
                className="group cursor-pointer outline-none"
              >
                <rect
                  x={n.x}
                  y={n.y}
                  width={W}
                  height={H}
                  rx={10}
                  strokeWidth={isSelected ? 1.5 : 1}
                  className={`fill-white transition-colors group-hover:stroke-neutral-500 group-focus-visible:stroke-sky-500 dark:fill-neutral-900 ${
                    isSelected
                      ? "stroke-neutral-900 dark:stroke-neutral-100"
                      : "stroke-neutral-300 dark:stroke-neutral-700"
                  }`}
                />
                <circle cx={n.x + 14} cy={n.y + H / 2} r={3.5} className={layerDot[n.layer]} />
                <text
                  x={n.x + 26}
                  y={n.y + H / 2 + 4}
                  className="fill-neutral-900 font-mono text-[11px] dark:fill-neutral-100"
                >
                  {n.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {selected && (
        <div className="mt-4 rounded-xl border border-neutral-200 p-4 dark:border-neutral-800">
          <div className="flex items-center gap-2">
            <h4 className="font-medium">{selected.label}</h4>
            <span
              className={`rounded-full px-2 py-0.5 font-mono text-[11px] uppercase ${layerChip[selected.layer]}`}
            >
              {selected.layer}
            </span>
          </div>
          <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
            {selected.note}
          </p>
        </div>
      )}
    </div>
  );
}