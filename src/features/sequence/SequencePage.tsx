import { API_BASE } from "@/lib/api";
import { useState, useRef, useEffect, useCallback } from "react";
import svgPaths from "@/imports/SequenceDiagraMix/svg-8yjt9y0lln";
import { useAuth } from "@/features/auth/AuthContext";
import { saveProject } from "@/lib/projectStore";
import { useTheme } from "@/features/theme/ThemeContext";

// ─── Types ────────────────────────────────────────────────────────────────────

type MsgType = "sync" | "return" | "async" | "self";

type SeqMessage = { from: string; to: string; label: string; type: MsgType };
type SeqData = { title: string; actors: string[]; messages: SeqMessage[] };

// ─── Layout constants ─────────────────────────────────────────────────────────

const ACTOR_H = 44;
const ACTOR_MIN_W = 100;
const MSG_GAP = 56;
const CANVAS_PAD_X = 60;
const CANVAS_PAD_TOP = 20;
const LIFELINE_START = ACTOR_H;
const ACTIVATION_W = 12;
const SPIN = `@keyframes spin{to{transform:rotate(360deg)}}`;

function actorCX(index: number, spacing: number) {
  return CANVAS_PAD_X + index * spacing + spacing / 2;
}

function actorIdx(actors: string[], name: string) {
  return actors.indexOf(name);
}

// ─── Sequence Renderer ────────────────────────────────────────────────────────

function SequenceDiagram({ data, availW, availH }: { data: SeqData; availW: number; availH: number }) {
  const n = data.actors.length;
  const spacing = Math.max(ACTOR_MIN_W + 40, Math.floor((availW - CANVAS_PAD_X * 2) / n));
  const actorW = Math.min(spacing - 20, 140);
  const diagramW = CANVAS_PAD_X * 2 + n * spacing;
  const lifelineH = data.messages.length * MSG_GAP + 60;
  const diagramH = CANVAS_PAD_TOP + ACTOR_H + lifelineH + 40;

  // Which actors are "active" (have at least one message to/from them)
  const activeSet = new Set<string>();
  data.messages.forEach((m) => { activeSet.add(m.from); activeSet.add(m.to); });

  // Activation bar extents per actor
  const activations = new Map<string, { start: number; end: number }>();
  data.messages.forEach((m, i) => {
    const y = LIFELINE_START + i * MSG_GAP + MSG_GAP / 2;
    [m.from, m.to].forEach((actor) => {
      if (!activations.has(actor)) activations.set(actor, { start: y, end: y });
      else {
        const a = activations.get(actor)!;
        a.start = Math.min(a.start, y);
        a.end = Math.max(a.end, y);
      }
    });
  });

  return (
    <svg
      width={diagramW}
      height={diagramH}
      style={{ overflow: "visible", display: "block" }}
    >
      <defs>
        <marker id="seq-arrow" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
          <path d="M0,0 L0,6 L8,3 z" fill="#00685f" />
        </marker>
        <marker id="seq-arrow-open" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
          <path d="M0,0 L8,3 L0,6" fill="none" stroke="#00685f" strokeWidth="1.5" />
        </marker>
        <marker id="seq-arrow-return" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
          <path d="M0,0 L0,6 L8,3 z" fill="#6d7a77" />
        </marker>
      </defs>

      {/* Actor boxes */}
      {data.actors.map((actor, i) => {
        const cx = actorCX(i, spacing);
        const x = cx - actorW / 2;
        return (
          <g key={actor}>
            <rect x={x} y={CANVAS_PAD_TOP} width={actorW} height={ACTOR_H} rx={8}
              fill="#00685f" stroke="#008378" strokeWidth={1.5}
              style={{ filter: "drop-shadow(0 2px 4px rgba(0,104,95,0.25))" }} />
            <text x={cx} y={CANVAS_PAD_TOP + ACTOR_H / 2 + 5} textAnchor="middle"
              fill="#fff" fontSize={12} fontWeight="700" fontFamily="'Hanken Grotesk', sans-serif">
              {actor}
            </text>
          </g>
        );
      })}

      {/* Lifelines */}
      {data.actors.map((actor, i) => {
        const cx = actorCX(i, spacing);
        const lifeY = CANVAS_PAD_TOP + ACTOR_H;
        return (
          <line key={actor} x1={cx} y1={lifeY} x2={cx} y2={lifeY + lifelineH}
            stroke="#bcc9c6" strokeWidth={1.5} strokeDasharray="6,4" />
        );
      })}

      {/* Activation bars */}
      {data.actors.map((actor, i) => {
        const cx = actorCX(i, spacing);
        const a = activations.get(actor);
        if (!a) return null;
        const barY = CANVAS_PAD_TOP + a.start - 10;
        const barH = (a.end - a.start) + 20;
        return (
          <rect key={actor} x={cx - ACTIVATION_W / 2} y={barY} width={ACTIVATION_W} height={barH}
            rx={2} fill="#e2f7f4" stroke="#bcc9c6" strokeWidth={1} />
        );
      })}

      {/* Messages */}
      {data.messages.map((msg, i) => {
        const y = CANVAS_PAD_TOP + LIFELINE_START + i * MSG_GAP + MSG_GAP / 2;
        const fromIdx = actorIdx(data.actors, msg.from);
        const toIdx = actorIdx(data.actors, msg.to);
        if (fromIdx < 0 || toIdx < 0) return null;

        const isSelf = msg.type === "self" || fromIdx === toIdx;
        const isReturn = msg.type === "return";
        const isAsync = msg.type === "async";

        const fromX = actorCX(fromIdx, spacing) + (fromIdx <= toIdx ? ACTIVATION_W / 2 : -ACTIVATION_W / 2);
        const toX = actorCX(toIdx, spacing) + (toIdx >= fromIdx ? -ACTIVATION_W / 2 : ACTIVATION_W / 2);
        const goingRight = toX > fromX;

        const color = isReturn ? "#6d7a77" : "#00685f";
        const markerId = isReturn ? "seq-arrow-return" : isAsync ? "seq-arrow-open" : "seq-arrow";
        const dash = isReturn ? "5,3" : "none";

        const labelX = isSelf ? fromX + 30 : (fromX + toX) / 2;
        const labelY = y - 6;

        if (isSelf) {
          const loopW = 40;
          return (
            <g key={i}>
              <path d={`M${fromX},${y} H${fromX + loopW} V${y + 20} H${fromX}`}
                fill="none" stroke={color} strokeWidth={1.5} markerEnd={`url(#${markerId})`} strokeDasharray={dash} />
              <text x={fromX + loopW + 4} y={y + 14} fill={color} fontSize={10} fontFamily="'Hanken Grotesk', sans-serif" fontWeight="600">{msg.label}</text>
            </g>
          );
        }

        return (
          <g key={i}>
            {/* Arrow line */}
            <line x1={fromX} y1={y} x2={toX} y2={y}
              stroke={color} strokeWidth={1.5} strokeDasharray={dash} markerEnd={`url(#${markerId})`} />

            {/* Label background */}
            <rect x={labelX - 60} y={labelY - 10} width={120} height={14} rx={3} fill="rgba(255,255,255,0.85)" />

            {/* Label */}
            <text x={labelX} y={labelY} textAnchor="middle" fill={color} fontSize={10} fontWeight="600" fontFamily="'Hanken Grotesk', sans-serif">
              {msg.label.length > 22 ? msg.label.slice(0, 22) + "…" : msg.label}
            </text>
          </g>
        );
      })}

      {/* Bottom actor labels */}
      {data.actors.map((actor, i) => {
        const cx = actorCX(i, spacing);
        const y = CANVAS_PAD_TOP + ACTOR_H + lifelineH;
        const x = cx - actorW / 2;
        return (
          <g key={`bottom-${actor}`}>
            <rect x={x} y={y} width={actorW} height={ACTOR_H} rx={8} fill="#00685f" stroke="#008378" strokeWidth={1.5} opacity={0.8} />
            <text x={cx} y={y + ACTOR_H / 2 + 5} textAnchor="middle" fill="#fff" fontSize={12} fontWeight="700" fontFamily="'Hanken Grotesk', sans-serif">{actor}</text>
          </g>
        );
      })}

      {/* Message type legend (bottom-right) */}
      <g transform={`translate(${diagramW - 140}, ${CANVAS_PAD_TOP + 4})`}>
        <rect width={130} height={72} rx={8} fill="rgba(255,255,255,0.92)" stroke="#bcc9c6" strokeWidth={0.8} />
        <text x={8} y={14} fill="#131b2e" fontSize={9} fontWeight="700" fontFamily="'Hanken Grotesk', sans-serif">MESSAGE TYPES</text>
        {[
          { y: 28, dash: "none", color: "#00685f", label: "Synchronous" },
          { y: 42, dash: "5,3", color: "#6d7a77", label: "Return" },
          { y: 56, dash: "none", color: "#00685f", label: "Async / Self", open: true },
        ].map((item, idx) => (
          <g key={idx}>
            <line x1={10} y1={item.y} x2={36} y2={item.y} stroke={item.color} strokeWidth={1.5} strokeDasharray={item.dash} />
            <path d={`M32,${item.y - 3} L38,${item.y} L32,${item.y + 3}${item.open ? "" : " Z"}`}
              fill={item.open ? "none" : item.color} stroke={item.color} strokeWidth={item.open ? 1.5 : 0} />
            <text x={44} y={item.y + 4} fill="#3d4947" fontSize={9} fontFamily="'JetBrains Mono', monospace">{item.label}</text>
          </g>
        ))}
      </g>
    </svg>
  );
}

// ─── Empty State ──────────────────────────────────────────────────────────────

function EmptyState({ loading }: { loading: boolean }) {
  return (
    <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 16 }}>
      {loading ? (
        <>
          <div style={{ width: 40, height: 40, position: "relative" }}>
            <div style={{ position: "absolute", inset: 0, borderRadius: "50%", border: "3px solid rgba(0,104,95,0.15)" }} />
            <div style={{ position: "absolute", inset: 0, borderRadius: "50%", border: "3px solid transparent", borderTopColor: "#00685f", animation: "spin 0.8s linear infinite" }} />
          </div>
          <span style={{ color: "#131b2e", fontFamily: "'Hanken Grotesk', sans-serif", fontSize: 15, fontWeight: 600 }}>Generating Sequence Diagram...</span>
          <span style={{ color: "#6d7a77", fontFamily: "'JetBrains Mono', monospace", fontSize: 11 }}>Groq AI is thinking...</span>
        </>
      ) : (
        <div style={{ background: "rgba(0,104,95,0.05)", borderRadius: 16, padding: "28px 36px", border: "2px dashed #bcc9c6", display: "flex", flexDirection: "column", alignItems: "center", gap: 12, maxWidth: 400, margin: "0 16px" }}>
          <svg width="64" height="40" viewBox="0 0 64 40" fill="none">
            <rect x="0" y="0" width="16" height="12" rx="3" fill="#00685f" opacity="0.8" />
            <rect x="24" y="0" width="16" height="12" rx="3" fill="#00685f" opacity="0.8" />
            <rect x="48" y="0" width="16" height="12" rx="3" fill="#00685f" opacity="0.8" />
            <line x1="8" y1="12" x2="8" y2="40" stroke="#bcc9c6" strokeWidth="1.5" strokeDasharray="4,3" />
            <line x1="32" y1="12" x2="32" y2="40" stroke="#bcc9c6" strokeWidth="1.5" strokeDasharray="4,3" />
            <line x1="56" y1="12" x2="56" y2="40" stroke="#bcc9c6" strokeWidth="1.5" strokeDasharray="4,3" />
            <line x1="8" y1="22" x2="30" y2="22" stroke="#00685f" strokeWidth="1.5" markerEnd="url(#tmp)" />
            <line x1="32" y1="30" x2="54" y2="30" stroke="#00685f" strokeWidth="1.5" />
          </svg>
          <span style={{ color: "#131b2e", fontFamily: "'Hanken Grotesk', sans-serif", fontSize: 13, fontWeight: 600, textAlign: "center" }}>Describe an interaction to generate a sequence diagram</span>
          <span style={{ color: "#6d7a77", fontFamily: "'Hanken Grotesk', sans-serif", fontSize: 11, textAlign: "center" }}>e.g. "User login flow with Client, Server and Database" or "Payment processing with Customer, API, Payment Gateway"</span>
        </div>
      )}
    </div>
  );
}

// ─── AI Prompt Bar ────────────────────────────────────────────────────────────

function AiPromptBar({ value, onChange, onGenerate, loading, error }: {
  value: string; onChange: (v: string) => void; onGenerate: () => void; loading: boolean; error: string | null;
}) {
  const { theme } = useTheme();
  const dk = theme === "dark";
  return (
    <div style={{ padding: "10px 16px", background: dk ? "#1e2533" : "#fff", borderBottom: `1px solid ${dk ? "#2d3748" : "#e5e7eb"}`, flexShrink: 0 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, maxWidth: 800 }}>
        <div style={{ background: "rgba(98,250,227,0.25)", borderRadius: 10, padding: "6px 10px", display: "flex", alignItems: "center", gap: 6, flexShrink: 0 }}>
          <svg width="16" height="16" viewBox="0 0 16.5 16.5" fill="none">
            <path d={svgPaths.p3260dd80} fill="#006B5F" />
          </svg>
          <span style={{ color: "#007165", fontSize: 11, fontWeight: 700, fontFamily: "'JetBrains Mono', monospace", whiteSpace: "nowrap" }}>AI Sequence</span>
        </div>
        <input
          type="text" value={value} onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter" && !loading) onGenerate(); }}
          disabled={loading}
          placeholder="Describe an interaction (e.g. 'User login flow with authentication and JWT token')..."
          style={{ flex: 1, fontSize: 13, color: "#3d4947", background: "#f9fafb", border: "1px solid #e5e7eb", borderRadius: 10, outline: "none", padding: "8px 12px", fontFamily: "'Hanken Grotesk', sans-serif", minWidth: 0 }}
        />
        <button onClick={onGenerate} disabled={loading || !value.trim()}
          style={{ background: loading || !value.trim() ? "#bcc9c6" : "#00685f", borderRadius: 10, display: "flex", alignItems: "center", gap: 6, padding: "8px 18px", border: "none", cursor: loading || !value.trim() ? "not-allowed" : "pointer", flexShrink: 0 }}>
          {loading
            ? <div style={{ width: 14, height: 14, border: "2px solid #fff", borderTopColor: "transparent", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
            : <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="white" /></svg>
          }
          <span style={{ color: "#fff", fontSize: 13, fontWeight: 600, fontFamily: "'Hanken Grotesk', sans-serif" }}>{loading ? "Generating..." : "Generate"}</span>
        </button>
      </div>
      {error && <div style={{ marginTop: 6, color: "#dc2626", fontSize: 12, fontFamily: "'Hanken Grotesk', sans-serif" }}>⚠️ {error}</div>}
    </div>
  );
}

// ─── Top Bar ──────────────────────────────────────────────────────────────────

function TopBar({ title, actorCount, msgCount }: { title: string; actorCount: number; msgCount: number }) {
  const { user } = useAuth();
  const { theme } = useTheme();
  const dk = theme === "dark";
  return (
    <div style={{ height: 56, background: dk ? "#1e2533" : "#fff", borderBottom: `1px solid ${dk ? "#2d3748" : "#bcc9c6"}`, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 20px", flexShrink: 0 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#00685f" strokeWidth="2">
          <line x1="17" y1="12" x2="3" y2="12" /><polyline points="9 18 3 12 9 6" />
          <line x1="7" y1="12" x2="21" y2="12" style={{ display: "none" }} />
        </svg>
        <span style={{ color: dk ? "#f1f5f9" : "#131b2e", fontSize: 14, fontWeight: 700, fontFamily: "'Hanken Grotesk', sans-serif", maxWidth: 300, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
          {title || "Sequence Diagram Generator"}
        </span>
        {actorCount > 0 && <span style={{ background: "#e2f7f4", color: "#00685f", fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 20, fontFamily: "'Hanken Grotesk', sans-serif" }}>{actorCount} actors</span>}
        {msgCount > 0 && <span style={{ background: "#ede9fe", color: "#7c3aed", fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 20, fontFamily: "'Hanken Grotesk', sans-serif" }} className="hidden sm:inline">{msgCount} messages</span>}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6, background: "rgba(98,250,227,0.2)", border: "1px solid #62fae3", borderRadius: 99, padding: "3px 10px" }}>
          <svg width="10" height="10" viewBox="0 0 16.5 16.5" fill="none">
            <path d={svgPaths.p3260dd80} fill="#006B5F" />
          </svg>
          <span style={{ color: "#006b5f", fontSize: 10, fontWeight: 700, fontFamily: "'JetBrains Mono', monospace" }}>AI ACTIVE</span>
        </div>
        <div style={{ width: 32, height: 32, borderRadius: "50%", background: "#e2f7f4", display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid #bcc9c6" }}>
          <span style={{ color: "#00685f", fontSize: 12, fontWeight: 700 }}>{(user?.name || "U").substring(0, 2).toUpperCase()}</span>
        </div>
      </div>
    </div>
  );
}

// ─── Zoom Controls ────────────────────────────────────────────────────────────

function ZoomControls({ zoom, onIn, onOut, onFit }: { zoom: number; onIn: () => void; onOut: () => void; onFit: () => void }) {
  const btn: React.CSSProperties = { background: "none", border: "none", cursor: "pointer", padding: 6, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", color: "#3d4947" };
  return (
    <div style={{ position: "absolute", bottom: 16, left: "50%", transform: "translateX(-50%)", background: "rgba(255,255,255,0.9)", backdropFilter: "blur(6px)", borderRadius: 99, display: "flex", alignItems: "center", gap: 2, padding: "5px 10px", border: "1px solid #bcc9c6", boxShadow: "0 2px 8px rgba(0,0,0,0.1)", zIndex: 10 }}>
      <button onClick={onFit} style={btn} title="Fit"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" /></svg></button>
      <div style={{ width: 1, height: 14, background: "#bcc9c6", margin: "0 2px" }} />
      <button onClick={onOut} style={btn}><svg width="11" height="2" viewBox="0 0 11 2"><rect width="11" height="2" fill="#3D4947" /></svg></button>
      <span style={{ minWidth: 38, textAlign: "center", fontSize: 11, color: "#6d7a77", fontFamily: "'Hanken Grotesk', sans-serif", fontWeight: 600 }}>{zoom}%</span>
      <button onClick={onIn} style={btn}><svg width="11" height="11" viewBox="0 0 11 11"><path d="M5.5 1V10M1 5.5H10" stroke="#3D4947" strokeWidth="2" strokeLinecap="round" /></svg></button>
    </div>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <div style={{ height: 32, background: "#f2f3ff", borderTop: "1px solid #bcc9c6", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 16px", flexShrink: 0 }}>
      <span style={{ color: "#006b5f", fontSize: 11, fontWeight: 700, fontFamily: "'JetBrains Mono', monospace" }}>Powered by Groq AI</span>
      <div style={{ display: "flex", alignItems: "center", gap: 6, background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: 99, padding: "2px 8px" }}>
        <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#22c55e" }} />
        <span style={{ color: "#15803d", fontSize: 9, fontWeight: 700, fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.5px" }}>AI READY</span>
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function SequencePage() {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [seqData, setSeqData] = useState<SeqData | null>(null);
  const [zoom, setZoom] = useState(100);
  const canvasRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 800, h: 600 });
  const { token } = useAuth();
  const { theme } = useTheme();
  const dark = theme === "dark";

  useEffect(() => {
    const saved = localStorage.getItem("dashboardAiPrompt");
    if (saved) { setPrompt(saved); localStorage.removeItem("dashboardAiPrompt"); }
  }, []);

  useEffect(() => {
    const obs = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, h: e.contentRect.height }));
    if (canvasRef.current) obs.observe(canvasRef.current);
    return () => obs.disconnect();
  }, []);

  const handleFit = useCallback(() => {
    if (!seqData) return;
    const n = seqData.actors.length;
    const spacing = Math.max(140, Math.floor((size.w - 120) / n));
    const diagramW = 120 + n * spacing;
    const diagramH = 20 + ACTOR_H + seqData.messages.length * MSG_GAP + 100;
    const scale = Math.min((size.w - 32) / diagramW, (size.h - 32) / diagramH, 1.5);
    setZoom(Math.round(scale * 100));
  }, [seqData, size]);

  useEffect(() => { if (seqData) setTimeout(handleFit, 60); }, [seqData, size.w]);

  const handleGenerate = async () => {
    if (!prompt.trim() || loading) return;
    setLoading(true); setError(null);
    try {
      const vRes = await fetch(`${API_BASE}/api/gemini/validate-prompt`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ prompt, type: "sequence diagram" }),
      });
      const vData = await vRes.json();
      if (!vData.valid) {
        setError(`Invalid prompt: ${vData.reason || "Please describe a system interaction or flow."}`);
        setLoading(false);
        return;
      }

      const res = await fetch(`${API_BASE}/api/gemini/generate-sequence`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ prompt }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed");
      setSeqData(data);
      saveProject({ name: prompt.length > 50 ? prompt.substring(0, 50) + "…" : prompt, type: "Sequence", route: "/sequence", status: "Draft" });
    } catch (e: any) {
      setError(e.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main style={{ height: "100vh", overflow: "hidden", display: "flex", flexDirection: "column" }}>
      <style>{SPIN}</style>
      <TopBar title={seqData?.title || ""} actorCount={seqData?.actors?.length || 0} msgCount={seqData?.messages?.length || 0} />
      <AiPromptBar value={prompt} onChange={setPrompt} onGenerate={handleGenerate} loading={loading} error={error} />

      <div ref={canvasRef} style={{
        flex: 1, position: "relative", overflow: "hidden",
        backgroundImage: `radial-gradient(circle, ${dark ? "#2d3748" : "#bcc9c6"} 1px, transparent 1px)`,
        backgroundSize: "24px 24px", backgroundColor: dark ? "#0f172a" : "#f9fafb",
      }}>
        {seqData ? (
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
            <div style={{ transform: `scale(${zoom / 100})`, transformOrigin: "center center", flexShrink: 0, background: dark ? "rgba(30,37,51,0.97)" : "rgba(255,255,255,0.92)", borderRadius: 16, padding: 28, boxShadow: dark ? "0 8px 32px rgba(0,0,0,0.5)" : "0 8px 32px rgba(0,0,0,0.08)", border: `1px solid ${dark ? "#2d3748" : "#e5e7eb"}` }}>
              <SequenceDiagram data={seqData} availW={size.w - 80} availH={size.h - 80} />
              <div style={{ marginTop: 12, display: "flex", alignItems: "center", gap: 6, opacity: 0.4 }}>
                <svg width="12" height="12" viewBox="0 0 14.6667 14.6667" fill="none">
                  <path d={svgPaths.p310f7d80} fill={dark ? "#f1f5f9" : "#131B2E"} />
                </svg>
                <span style={{ fontSize: 10, color: dark ? "#f1f5f9" : "#131b2e", fontFamily: "'Hanken Grotesk', sans-serif" }}>AI GENERATED · {seqData.title}</span>
              </div>
            </div>
          </div>
        ) : (
          <EmptyState loading={loading} />
        )}

        {seqData && (
          <ZoomControls zoom={zoom} onIn={() => setZoom(z => Math.min(200, z + 10))} onOut={() => setZoom(z => Math.max(20, z - 10))} onFit={handleFit} />
        )}
      </div>

      <Footer />
    </main>
  );
}
