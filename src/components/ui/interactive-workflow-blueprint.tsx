"use client";

import "@xyflow/react/dist/style.css";
import { useMemo, useState } from "react";
import {
  Handle,
  Position,
  ReactFlow,
  applyNodeChanges,
  type Edge,
  type Node,
  type NodeChange,
  type NodeProps,
} from "@xyflow/react";
import styles from "./workflow-blueprint.module.css";

type Step = Node<{ label: string; index: number }, "step">;

function StepNode({ data, selected }: NodeProps<Step>) {
  return (
    <div className={styles.node} data-selected={selected || undefined}>
      <Handle type="target" position={Position.Left} isConnectable={false} />
      <span className={styles.num}>{String(data.index + 1).padStart(2, "0")}</span>
      <span className={styles.label}>{data.label}</span>
      <Handle type="source" position={Position.Right} isConnectable={false} />
    </div>
  );
}

const nodeTypes = { step: StepNode };

const layout = (stages: string[]): Step[] =>
  stages.map((label, i) => ({
    id: `s${i}`,
    type: "step",
    position: { x: i * 230, y: i % 2 ? 90 : 0 },
    data: { label, index: i },
  }));

/**
 * The stages of a system as a draggable flow. Stages come from the project's own `architecture`
 * list, so it shows only components already named on the site. Read-only wiring: nodes can be
 * moved and focused with the keyboard, but not rewired.
 */
export default function WorkflowBlueprint({ stages, title }: { stages: string[]; title: string }) {
  const initial = useMemo(() => layout(stages), [stages]);
  const [nodes, setNodes] = useState<Step[]>(initial);
  const edges = useMemo<Edge[]>(
    () => stages.slice(1).map((_, i) => ({ id: `e${i}`, source: `s${i}`, target: `s${i + 1}`, animated: true })),
    [stages],
  );
  const onNodesChange = (changes: NodeChange<Step>[]) => setNodes((n) => applyNodeChanges(changes, n));

  return (
    <div className={styles.root}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        onNodesChange={onNodesChange}
        fitView
        fitViewOptions={{ padding: 0.08, maxZoom: 1.5 }}
        minZoom={0.3}
        maxZoom={1.6}
        zoomOnScroll={false}
        zoomOnDoubleClick={false}
        panOnDrag={false}
        preventScrolling={false}
        nodesConnectable={false}
        elementsSelectable
        aria-label={`${title}: stages of the system, draggable`}
      />
      <button type="button" className={styles.reset} onClick={() => setNodes(initial)}>
        Reset layout
      </button>
    </div>
  );
}
