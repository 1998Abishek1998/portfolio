import { useState } from "react";
import Chips from "./Chips";
import { architecture, type NodeId } from "../content/work";

const { nodes, edges } = architecture;

// Node x/y are percentages of the diagram box. Lines share the same 100x100 space.
const Architecture = () => {
  const [activeId, setActiveId] = useState<NodeId>("services");
  const active = nodes[activeId];

  const isLinked = (id: NodeId) =>
    edges.some(
      ([from, to]) => (from === activeId && to === id) || (to === activeId && from === id),
    );

  return (
    <div className="mt-10 grid lg:grid-cols-[3fr_2fr] gap-6 rounded-xl bg-[#1d1836] p-4 sm:p-8 text-white-100">
      <div>
        <h3 className="text-2xl font-bold text-white">Platform architecture</h3>
        <p className="mt-2">A simplified view. Select a part to see what I did there.</p>

        <div className="relative mt-6 h-[380px] sm:h-[460px]">
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full"
            aria-hidden="true"
          >
            {edges.map(([from, to]) => (
              <line
                key={`${from}-${to}`}
                x1={nodes[from].x}
                y1={nodes[from].y}
                x2={nodes[to].x}
                y2={nodes[to].y}
                vectorEffect="non-scaling-stroke"
                className={from === activeId || to === activeId ? "flow-line" : "stroke-slate-600"}
              />
            ))}
          </svg>

          {(Object.keys(nodes) as NodeId[]).map((id) => (
            <button
              key={id}
              type="button"
              aria-pressed={id === activeId}
              onClick={() => setActiveId(id)}
              style={{ left: `${nodes[id].x}%`, top: `${nodes[id].y}%` }}
              className={`absolute w-[31%] h-14 -translate-x-1/2 -translate-y-1/2 rounded-lg border px-1 text-xs sm:text-sm leading-tight transition-colors hover:border-white ${
                id === activeId
                  ? "bg-blue-800 border-white text-white"
                  : `bg-black-500 ${isLinked(id) ? "border-blue-300" : "border-slate-600"}`
              }`}
            >
              {nodes[id].name}
            </button>
          ))}
        </div>
      </div>

      <div aria-live="polite" className="rounded-lg bg-black-500 p-6 min-h-[220px]">
        <h4 className="text-xl font-bold text-blue-300">{active.name}</h4>
        <p className="my-4">{active.detail}</p>
        <Chips items={active.tech} />
      </div>
    </div>
  );
};

export default Architecture;
