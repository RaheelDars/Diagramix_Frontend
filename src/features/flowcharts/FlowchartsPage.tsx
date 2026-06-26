import { API_BASE } from "@/lib/api";
import { useState, useRef, useEffect, useCallback } from "react";
import svgPaths from "@/imports/FlowchartsDiagraMix/svg-xagpk2ecoa";
import { useAuth } from "@/features/auth/AuthContext";
import { saveProject } from "@/lib/projectStore";
import { useTheme } from "@/features/theme/ThemeContext";

// ─── Types ────────────────────────────────────────────────────────────────────

type NodeType = "start" | "end" | "process" | "decision" | "io";

type FlowNode = {
  id: string;
  type: NodeType;
  label: string;
  left?: number;
  top?: number;
};

type FlowEdge = {
  from: string;
  to: string;
  label?: string;
};

type FlowData = {
  title: string;
  nodes: FlowNode[];
  edges: FlowEdge[];
};

// ─── Layout ───────────────────────────────────────────────────────────────────

const NODE_W = 160;
const NODE_H: Record<NodeType, number> = { start: 40, end: 40, process: 52, decision: 100, io: 52 };
const LEVEL_GAP = 100;
const SIBLING_GAP = 60;
const OFFSET_X = 60;
const OFFSET_Y = 60;

function layoutNodes(nodes: FlowNode[], edges: FlowEdge[]): FlowNode[] {
  if (!nodes.length) return nodes;

  const adj = new Map<string, string[]>();
  const inDeg = new Map<string, number>(nodes.map((n) => [n.id, 0]));
  edges.forEach((e) => {
    if (!adj.has(e.from)) adj.set(e.from, []);
    adj.get(e.from)!.push(e.to);
    inDeg.set(e.to, (inDeg.get(e.to) ?? 0) + 1);
  });

  const startId =
    nodes.find((n) => n.type === "start")?.id ??
    nodes.find((n) => (inDeg.get(n.id) ?? 0) === 0)?.id ??
    nodes[0].id;

  // BFS level assignment
  const level = new Map<string, number>();
  const queue: string[] = [startId];
  level.set(startId, 0);
  while (queue.length) {
    const id = queue.shift()!;
    (adj.get(id) ?? []).forEach((child) => {
      if (!level.has(child)) {
        level.set(child, (level.get(id) ?? 0) + 1);
        queue.push(child);
      }
    });
  }
  // Assign unvisited nodes
  nodes.forEach((n, i) => { if (!level.has(n.id)) level.set(n.id, i + 1); });

  // Group by level
  const groups = new Map<number, string[]>();
  nodes.forEach((n) => {
    const lvl = level.get(n.id)!;
    if (!groups.has(lvl)) groups.set(lvl, []);
    groups.get(lvl)!.push(n.id);
  });

  // Calculate canvas width
  const maxPerRow = Math.max(...Array.from(groups.values()).map((g) => g.length));
  const canvasW = Math.max(600, maxPerRow * (NODE_W + SIBLING_GAP) + OFFSET_X * 2);

  // Assign positions
  const posMap = new Map<string, { left: number; top: number }>();
  let top = OFFSET_Y;
  Array.from(groups.entries())
    .sort(([a], [b]) => a - b)
    .forEach(([, ids]) => {
      const rowW = ids.length * NODE_W + (ids.length - 1) * SIBLING_GAP;
      const startLeft = (canvasW - rowW) / 2;
      const levelH = Math.max(...ids.map((id) => {
        const n = nodes.find((nn) => nn.id === id)!;
        return NODE_H[n.type] ?? 52;
      }));
      ids.forEach((id, i) => {
        posMap.set(id, { left: startLeft + i * (NODE_W + SIBLING_GAP), top });
      });
      top += levelH + LEVEL_GAP;
    });

  return nodes.map((n) => ({ ...n, ...posMap.get(n.id) }));
}

function getCanvasSize(nodes: FlowNode[]) {
  if (!nodes.length) return { w: 700, h: 500 };
  const w = Math.max(...nodes.map((n) => (n.left ?? 0) + NODE_W)) + OFFSET_X;
  const h = Math.max(...nodes.map((n) => (n.top ?? 0) + (NODE_H[n.type] ?? 52))) + OFFSET_Y;
  return { w, h };
}

// ─── Node anchor helpers ──────────────────────────────────────────────────────

function getAnchor(node: FlowNode, side: "top" | "bottom" | "left" | "right") {
  const h = NODE_H[node.type] ?? 52;
  const cx = (node.left ?? 0) + NODE_W / 2;
  const cy = (node.top ?? 0) + h / 2;
  switch (side) {
    case "top":    return { x: cx, y: (node.top ?? 0) };
    case "bottom": return { x: cx, y: (node.top ?? 0) + h };
    case "left":   return { x: (node.left ?? 0), y: cy };
    case "right":  return { x: (node.left ?? 0) + NODE_W, y: cy };
  }
}

function chooseSides(from: FlowNode, to: FlowNode): ["bottom" | "right", "top" | "left"] {
  const fcy = (from.top ?? 0) + (NODE_H[from.type] ?? 52) / 2;
  const tcy = (to.top ?? 0) + (NODE_H[to.type] ?? 52) / 2;
  const dy = tcy - fcy;
  const dx = ((to.left ?? 0) + NODE_W / 2) - ((from.left ?? 0) + NODE_W / 2);
  if (Math.abs(dy) >= Math.abs(dx)) return ["bottom", "top"];
  return ["right", "left"];
}

// ─── Node shapes ──────────────────────────────────────────────────────────────

function FlowNodeEl({ node }: { node: FlowNode }) {
  const { theme } = useTheme();
  const dk = theme === "dark";
  const nodeBg = dk ? "#1e2533" : "#fff";
  const nodeText = dk ? "#f1f5f9" : "#131b2e";
  const { type, label, left = 0, top = 0 } = node;
  const h = NODE_H[type];
  const base: React.CSSProperties = { position: "absolute", left, top, width: NODE_W, height: h, display: "flex", alignItems: "center", justifyContent: "center", zIndex: 2 };

  if (type === "start" || type === "end") {
    return (
      <div style={{ ...base, background: "#00685f", borderRadius: 40, boxShadow: "0 2px 8px rgba(0,104,95,0.3)" }}>
        <span style={{ color: "#fff", fontSize: 13, fontWeight: 700, fontFamily: "'Hanken Grotesk', sans-serif" }}>{label}</span>
      </div>
    );
  }

  if (type === "decision") {
    return (
      <div style={{ ...base, background: "transparent" }}>
        <div style={{ width: 72, height: 72, background: nodeBg, border: "2px solid #00685f", transform: "rotate(45deg)", position: "absolute", boxShadow: dk ? "0 2px 8px rgba(0,0,0,0.4)" : "0 2px 8px rgba(0,104,95,0.12)" }} />
        <span style={{ position: "relative", zIndex: 1, color: nodeText, fontSize: 11, fontWeight: 700, fontFamily: "'Hanken Grotesk', sans-serif", textAlign: "center", maxWidth: 80, lineHeight: 1.3 }}>{label}</span>
      </div>
    );
  }

  if (type === "io") {
    return (
      <div style={{ ...base }}>
        <div style={{ width: "100%", height: "100%", background: nodeBg, border: "2px solid #00685f", borderRadius: 6, clipPath: "polygon(8% 0%, 100% 0%, 92% 100%, 0% 100%)", position: "absolute", boxShadow: dk ? "0 2px 8px rgba(0,0,0,0.3)" : "0 2px 8px rgba(0,104,95,0.1)" }} />
        <span style={{ position: "relative", color: nodeText, fontSize: 11, fontWeight: 600, fontFamily: "'Hanken Grotesk', sans-serif", textAlign: "center", padding: "0 16px", zIndex: 1 }}>{label}</span>
      </div>
    );
  }

  return (
    <div style={{ ...base, background: nodeBg, border: "2px solid #00685f", borderRadius: 8, boxShadow: dk ? "0 2px 8px rgba(0,0,0,0.3)" : "0 2px 8px rgba(0,104,95,0.1)" }}>
      <span style={{ color: nodeText, fontSize: 11, fontWeight: 600, fontFamily: "'Hanken Grotesk', sans-serif", textAlign: "center", padding: "0 10px" }}>{label}</span>
    </div>
  );
}

// ─── Edge lines ───────────────────────────────────────────────────────────────

function EdgeLines({ nodes, edges }: { nodes: FlowNode[]; edges: FlowEdge[] }) {
  const nodeMap = new Map(nodes.map((n) => [n.id, n]));

  return (
    <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible", zIndex: 1, pointerEvents: "none" }}>
      <defs>
        <marker id="fc-arrow" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
          <path d="M0,0 L0,6 L8,3 z" fill="#00685f" />
        </marker>
      </defs>

      {edges.map((edge, i) => {
        const from = nodeMap.get(edge.from);
        const to = nodeMap.get(edge.to);
        if (!from || !to) return null;

        const [fSide, tSide] = chooseSides(from, to);
        const p1 = getAnchor(from, fSide);
        const p2 = getAnchor(to, tSide);

        // Bezier control points
        const isVertical = fSide === "bottom";
        const cp1x = isVertical ? p1.x : p1.x + (p2.x - p1.x) * 0.5;
        const cp1y = isVertical ? p1.y + (p2.y - p1.y) * 0.4 : p1.y;
        const cp2x = isVertical ? p2.x : p1.x + (p2.x - p1.x) * 0.5;
        const cp2y = isVertical ? p1.y + (p2.y - p1.y) * 0.6 : p2.y;

        const mx = (p1.x + p2.x) / 2;
        const my = (p1.y + p2.y) / 2;

        const isNo = edge.label?.toLowerCase() === "no" || edge.label?.toLowerCase() === "false";
        const isYes = edge.label?.toLowerCase() === "yes" || edge.label?.toLowerCase() === "true";
        const labelColor = isNo ? "#dc2626" : isYes ? "#059669" : "#6d7a77";
        const labelBg = isNo ? "#fef2f2" : isYes ? "#f0fdf4" : "#f9fafb";

        return (
          <g key={i}>
            <path
              d={`M${p1.x},${p1.y} C${cp1x},${cp1y} ${cp2x},${cp2y} ${p2.x},${p2.y}`}
              stroke="#00685f" strokeWidth={1.5} fill="none" markerEnd="url(#fc-arrow)"
            />
            {edge.label && (
              <>
                <rect x={mx - 16} y={my - 9} width={32} height={16} rx={4} fill={labelBg} stroke={labelColor} strokeWidth={0.8} />
                <text x={mx} y={my + 3} textAnchor="middle" fill={labelColor} fontSize={9} fontWeight="700" fontFamily="'JetBrains Mono', monospace">
                  {edge.label}
                </text>
              </>
            )}
          </g>
        );
      })}
    </svg>
  );
}

// ─── Empty canvas ─────────────────────────────────────────────────────────────

function EmptyCanvas({ loading }: { loading: boolean }) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16, pointerEvents: "none", paddingTop: 80 }}>
      {loading ? (
        <>
          <div style={{ position: "relative", width: 44, height: 44 }}>
            <div style={{ position: "absolute", inset: 0, borderRadius: "50%", border: "3px solid rgba(0,104,95,0.15)" }} />
            <div style={{ position: "absolute", inset: 0, borderRadius: "50%", border: "3px solid transparent", borderTopColor: "#00685f", animation: "spin 0.8s linear infinite" }} />
          </div>
          <span style={{ color: "#131b2e", fontFamily: "'Hanken Grotesk', sans-serif", fontSize: 15, fontWeight: 600 }}>Generating Flowchart...</span>
          <span style={{ color: "#6d7a77", fontFamily: "'JetBrains Mono', monospace", fontSize: 11 }}>Groq AI is thinking...</span>
        </>
      ) : (
        <div style={{ background: "rgba(0,104,95,0.05)", borderRadius: 16, padding: "24px 32px", border: "2px dashed #bcc9c6", display: "flex", flexDirection: "column", alignItems: "center", gap: 12, maxWidth: 360, margin: "0 16px" }}>
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
            <rect x="14" y="2" width="12" height="8" rx="2" fill="rgba(0,104,95,0.15)" stroke="#00685f" strokeWidth="1.5" />
            <rect x="2" y="18" width="12" height="8" rx="2" fill="rgba(0,104,95,0.15)" stroke="#00685f" strokeWidth="1.5" />
            <rect x="26" y="18" width="12" height="8" rx="2" fill="rgba(0,104,95,0.15)" stroke="#00685f" strokeWidth="1.5" />
            <rect x="14" y="30" width="12" height="8" rx="2" fill="rgba(0,104,95,0.15)" stroke="#00685f" strokeWidth="1.5" />
            <line x1="20" y1="10" x2="8" y2="18" stroke="#00685f" strokeWidth="1.5" strokeDasharray="3,2" />
            <line x1="20" y1="10" x2="32" y2="18" stroke="#00685f" strokeWidth="1.5" strokeDasharray="3,2" />
            <line x1="8" y1="26" x2="20" y2="30" stroke="#00685f" strokeWidth="1.5" strokeDasharray="3,2" />
            <line x1="32" y1="26" x2="20" y2="30" stroke="#00685f" strokeWidth="1.5" strokeDasharray="3,2" />
          </svg>
          <span style={{ color: "#131b2e", fontFamily: "'Hanken Grotesk', sans-serif", fontSize: 13, fontWeight: 600, textAlign: "center" }}>Describe a process to generate a flowchart</span>
          <span style={{ color: "#6d7a77", fontFamily: "'Hanken Grotesk', sans-serif", fontSize: 11, textAlign: "center" }}>e.g. "User login and authentication flow" or "Order processing from cart to delivery"</span>
        </div>
      )}
    </div>
  );
}

// ─── Legend ───────────────────────────────────────────────────────────────────

function Legend() {
  const items = [
    { label: "Start / End", bg: "#00685f", color: "#fff", radius: 20 },
    { label: "Process", bg: "#fff", color: "#131b2e", border: "#00685f", radius: 6 },
    { label: "Decision", bg: "#fff", color: "#131b2e", border: "#00685f", isDiamond: true },
    { label: "Input / Output", bg: "#fff", color: "#131b2e", border: "#00685f", isSlant: true },
  ];

  return (
    <div style={{
      position: "absolute", bottom: 24, right: 16, background: "rgba(255,255,255,0.92)",
      backdropFilter: "blur(6px)", borderRadius: 12, padding: "10px 14px",
      border: "1px solid #bcc9c6", boxShadow: "0 2px 8px rgba(0,0,0,0.08)", zIndex: 10,
    }}>
      <div style={{ fontSize: 9, fontWeight: 700, color: "#131b2e", fontFamily: "'Hanken Grotesk', sans-serif", marginBottom: 8 }}>SHAPES</div>
      {items.map((item) => (
        <div key={item.label} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 5 }}>
          <div style={{
            width: 28, height: 16, background: item.bg,
            border: item.border ? `1.5px solid ${item.border}` : "none",
            borderRadius: item.isDiamond ? 0 : item.isSlant ? 2 : item.radius,
            flexShrink: 0,
            transform: item.isDiamond ? "rotate(45deg) scale(0.7)" : item.isSlant ? "skewX(-12deg)" : "none",
          }} />
          <span style={{ fontSize: 9, color: "#3d4947", fontFamily: "'JetBrains Mono', monospace", fontWeight: 600 }}>{item.label}</span>
        </div>
      ))}
      <div style={{ marginTop: 8, paddingTop: 8, borderTop: "1px solid #e5e7eb" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
          <svg width="28" height="10"><line x1="0" y1="5" x2="22" y2="5" stroke="#059669" strokeWidth="1.5" /><path d="M22,5 L18,3 L18,7 Z" fill="#059669" /></svg>
          <span style={{ fontSize: 9, color: "#059669", fontFamily: "'JetBrains Mono', monospace", fontWeight: 700 }}>Yes / True</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <svg width="28" height="10"><line x1="0" y1="5" x2="22" y2="5" stroke="#dc2626" strokeWidth="1.5" /><path d="M22,5 L18,3 L18,7 Z" fill="#dc2626" /></svg>
          <span style={{ fontSize: 9, color: "#dc2626", fontFamily: "'JetBrains Mono', monospace", fontWeight: 700 }}>No / False</span>
        </div>
      </div>
    </div>
  );
}

// ─── Top Bar ──────────────────────────────────────────────────────────────────

function TopBar({ title, nodeCount }: { title: string; nodeCount: number }) {
  const { user } = useAuth();
  const { theme } = useTheme();
  const dk = theme === "dark";
  return (
    <div style={{ height: 56, background: dk ? "#1e2533" : "#fff", borderBottom: `1px solid ${dk ? "#2d3748" : "#bcc9c6"}`, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 20px", position: "absolute", left: 0, right: 0, top: 0, zIndex: 20 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <svg width="18" height="18" viewBox="0 0 22 22" fill="none"><path d={svgPaths.p27114680} fill="#00685F" /></svg>
        <span style={{ color: dk ? "#f1f5f9" : "#131b2e", fontSize: 14, fontWeight: 700, fontFamily: "'Hanken Grotesk', sans-serif", maxWidth: 300, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
          {title || "Flowchart Generator"}
        </span>
        {nodeCount > 0 && (
          <span style={{ background: dk ? "#0d2e2a" : "#e2f7f4", color: "#00685f", fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 20, fontFamily: "'Hanken Grotesk', sans-serif" }}>{nodeCount} nodes</span>
        )}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <span style={{ color: dk ? "#cbd5e1" : "#131b2e", fontSize: 12, fontWeight: 600, fontFamily: "'Hanken Grotesk', sans-serif" }}>{user?.name}</span>
        <div style={{ width: 32, height: 32, borderRadius: "50%", background: dk ? "#0d2e2a" : "#e2f7f4", display: "flex", alignItems: "center", justifyContent: "center", border: `1px solid ${dk ? "#2d3748" : "#bcc9c6"}` }}>
          <span style={{ color: "#00685f", fontSize: 12, fontWeight: 700 }}>{(user?.name || "U").substring(0, 2).toUpperCase()}</span>
        </div>
      </div>
    </div>
  );
}

// ─── AI Prompt Bar ────────────────────────────────────────────────────────────

function AiPromptBar({ value, onChange, onGenerate, loading, error }: {
  value: string; onChange: (v: string) => void; onGenerate: () => void; loading: boolean; error: string | null;
}) {
  return (
    <div style={{ position: "absolute", top: 16, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 6, padding: "0 16px", zIndex: 10, pointerEvents: "none" }}>
      <div style={{ width: "100%", maxWidth: 680, pointerEvents: "auto" }}>
        <div style={{
          background: "rgba(255,255,255,0.92)", backdropFilter: "blur(6px)", borderRadius: 16,
          display: "flex", alignItems: "center", gap: 8, padding: 6,
          border: "1px solid rgba(0,104,95,0.2)", boxShadow: "0 8px 24px rgba(0,0,0,0.1)",
        }}>
          <div style={{ background: "rgba(98,250,227,0.25)", borderRadius: 10, padding: "6px 10px", display: "flex", alignItems: "center", gap: 6, flexShrink: 0 }}>
            <svg width="16" height="16" viewBox="0 0 22 22" fill="none">
              <path d={svgPaths.p27114680} fill="#006B5F" />
            </svg>
            <span style={{ color: "#007165", fontSize: 11, fontWeight: 700, fontFamily: "'JetBrains Mono', monospace", whiteSpace: "nowrap" }} className="hidden sm:block">AI Flow</span>
          </div>
          <input
            type="text" value={value} onChange={(e) => onChange(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter" && !loading) onGenerate(); }}
            disabled={loading}
            placeholder="Describe a process (e.g. 'User registration flow with email verification')..."
            style={{ flex: 1, fontSize: 13, color: "#3d4947", background: "transparent", outline: "none", padding: "8px 6px", fontFamily: "'Hanken Grotesk', sans-serif", minWidth: 0 }}
          />
          <button
            onClick={onGenerate} disabled={loading || !value.trim()}
            style={{
              background: loading || !value.trim() ? "#bcc9c6" : "#00685f",
              borderRadius: 10, display: "flex", alignItems: "center", gap: 6,
              padding: "8px 16px", border: "none", cursor: loading || !value.trim() ? "not-allowed" : "pointer",
              flexShrink: 0, transition: "background 0.2s",
            }}
          >
            {loading ? (
              <div style={{ width: 14, height: 14, border: "2px solid #fff", borderTopColor: "transparent", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
            ) : (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="white" />
              </svg>
            )}
            <span style={{ color: "#fff", fontSize: 13, fontWeight: 600, fontFamily: "'Hanken Grotesk', sans-serif" }}>
              {loading ? "Generating..." : "Generate"}
            </span>
          </button>
        </div>
        {error && (
          <div style={{ marginTop: 6, background: "#fef2f2", border: "1px solid #fca5a5", color: "#dc2626", fontSize: 12, padding: "6px 12px", borderRadius: 10, fontFamily: "'Hanken Grotesk', sans-serif" }}>
            ⚠️ {error}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Zoom Controls ────────────────────────────────────────────────────────────

function ZoomControls({ zoom, onZoomIn, onZoomOut, onFit }: { zoom: number; onZoomIn: () => void; onZoomOut: () => void; onFit: () => void }) {
  const btnStyle: React.CSSProperties = { background: "none", border: "none", cursor: "pointer", padding: 6, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", color: "#3d4947", transition: "background 0.15s" };
  return (
    <div style={{
      position: "absolute", bottom: 24, left: "50%", transform: "translateX(-50%)",
      background: "rgba(255,255,255,0.9)", backdropFilter: "blur(6px)", borderRadius: 99,
      display: "flex", alignItems: "center", gap: 2, padding: "6px 12px",
      border: "1px solid #bcc9c6", boxShadow: "0 2px 12px rgba(0,0,0,0.1)", zIndex: 10,
    }}>
      <button onClick={onFit} style={btnStyle} title="Fit">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
        </svg>
      </button>
      <div style={{ width: 1, height: 16, background: "#bcc9c6", margin: "0 4px" }} />
      <button onClick={onZoomOut} style={btnStyle}>
        <svg width="12" height="2" viewBox="0 0 12 2"><rect width="12" height="2" fill="#3D4947" /></svg>
      </button>
      <span style={{ minWidth: 40, textAlign: "center", fontSize: 11, color: "#6d7a77", fontFamily: "'Hanken Grotesk', sans-serif", fontWeight: 600 }}>{zoom}%</span>
      <button onClick={onZoomIn} style={btnStyle}>
        <svg width="12" height="12" viewBox="0 0 12 12"><path d="M6 1V11M1 6H11" stroke="#3D4947" strokeWidth="2" strokeLinecap="round" /></svg>
      </button>
    </div>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <div style={{ height: 32, background: "#f2f3ff", borderTop: "1px solid #bcc9c6", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 16px", position: "absolute", left: 0, right: 0, bottom: 0 }}>
      <span style={{ color: "#006b5f", fontSize: 11, fontWeight: 700, fontFamily: "'JetBrains Mono', monospace" }}>Powered by Groq AI</span>
      <div style={{ display: "flex", alignItems: "center", gap: 6, background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: 99, padding: "2px 8px" }}>
        <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#22c55e" }} />
        <span style={{ color: "#15803d", fontSize: 9, fontWeight: 700, fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.5px" }}>AI READY</span>
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function FlowchartsPage() {
  const [prompt, setPrompt] = useState("");
  const [zoom, setZoom] = useState(100);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [flowData, setFlowData] = useState<FlowData | null>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const { token } = useAuth();
  const { theme } = useTheme();
  const dark = theme === "dark";

  useEffect(() => {
    const saved = localStorage.getItem("dashboardAiPrompt");
    if (saved) { setPrompt(saved); localStorage.removeItem("dashboardAiPrompt"); }
  }, []);

  const laidOut = flowData ? layoutNodes(flowData.nodes, flowData.edges) : [];
  const canvasSize = getCanvasSize(laidOut);

  const handleFit = useCallback(() => {
    if (!canvasRef.current || !laidOut.length) return;
    const cw = canvasRef.current.clientWidth - 32;
    const ch = canvasRef.current.clientHeight - 32;
    const fit = Math.min(cw / canvasSize.w, ch / canvasSize.h, 1.5);
    setZoom(Math.round(fit * 100));
  }, [canvasSize, laidOut.length]);

  useEffect(() => { if (flowData?.nodes?.length) setTimeout(handleFit, 50); }, [flowData]);

  const handleGenerate = async () => {
    if (!prompt.trim() || loading) return;
    setLoading(true); setError(null);
    try {
      const vRes = await fetch(`${API_BASE}/api/gemini/validate-prompt`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ prompt, type: "flowchart" }),
      });
      const vData = await vRes.json();
      if (!vData.valid) {
        setError(`Invalid prompt: ${vData.reason || "Please describe a process or workflow."}`);
        setLoading(false);
        return;
      }

      const res = await fetch(`${API_BASE}/api/gemini/generate-flowchart`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ prompt }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed");
      setFlowData(data);
      saveProject({ name: prompt.length > 50 ? prompt.substring(0, 50) + "…" : prompt, type: "Flowchart", route: "/flowcharts", status: "Draft" });
    } catch (e: any) {
      setError(e.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const hasData = laidOut.length > 0;

  return (
    <main style={{ height: "100vh", overflow: "hidden", display: "flex", flexDirection: "column" }}>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      <TopBar title={flowData?.title || ""} nodeCount={flowData?.nodes?.length || 0} />

      <div
        ref={canvasRef}
        style={{
          flex: 1, marginTop: 56, marginBottom: 32, position: "relative", overflow: "hidden",
          backgroundImage: `radial-gradient(circle, ${dark ? "#2d3748" : "#bcc9c6"} 1px, transparent 1px)`,
          backgroundSize: "24px 24px", backgroundColor: dark ? "#0f172a" : "#f9fafb",
        }}
      >
        <AiPromptBar value={prompt} onChange={setPrompt} onGenerate={handleGenerate} loading={loading} error={error} />

        {/* Diagram canvas */}
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
          <div style={{
            transform: `scale(${zoom / 100})`, transformOrigin: "center center",
            position: "relative", width: canvasSize.w, height: canvasSize.h, flexShrink: 0,
          }}>
            {hasData ? (
              <>
                <EdgeLines nodes={laidOut} edges={flowData!.edges} />
                {laidOut.map((n) => <FlowNodeEl key={n.id} node={n} />)}
              </>
            ) : (
              <EmptyCanvas loading={loading} />
            )}
          </div>
        </div>

        <ZoomControls zoom={zoom} onZoomIn={() => setZoom((z) => Math.min(200, z + 10))} onZoomOut={() => setZoom((z) => Math.max(20, z - 10))} onFit={handleFit} />
        {hasData && <Legend />}
      </div>

      <Footer />
    </main>
  );
}
