import { API_BASE } from "@/lib/api";
import { useState, useRef, useEffect, useCallback } from "react";
import svgPaths from "@/imports/UmlGeneratorDiagraMix/svg-n2wyijsoo7";
import { useAuth } from "@/features/auth/AuthContext";
import { saveProject } from "@/lib/projectStore";
import { useTheme } from "@/features/theme/ThemeContext";

// ─── Types ────────────────────────────────────────────────────────────────────

type RelationType = "1:1" | "1:N" | "N:1" | "N:M";

type UmlClass = {
  title: string;
  attributes: string[];
  methods: string[];
  left: number;
  top: number;
};

type UmlConnection = {
  from: string;
  to: string;
  label?: string;
  type?: string;
};

type UmlData = {
  classes: UmlClass[];
  connections: UmlConnection[];
};

// ─── Layout constants ─────────────────────────────────────────────────────────

const NODE_W = 180;
const NODE_H_BASE = 36; // header
const ATTR_H = 20;
const METHOD_H = 20;
const SECTION_PAD = 16;
const MAX_COLS = 3;
const GAP_X = 80;
const GAP_Y = 70;
const OFFSET_X = 40;
const OFFSET_Y = 100;

function estimateNodeHeight(cls: UmlClass): number {
  const attrH = Math.max(1, cls.attributes.length) * ATTR_H + SECTION_PAD;
  const methodH = Math.max(1, cls.methods.length) * METHOD_H + SECTION_PAD;
  return NODE_H_BASE + attrH + methodH;
}

function autoLayout(classes: UmlClass[]): UmlClass[] {
  return classes.map((cls, i) => ({
    ...cls,
    left: OFFSET_X + (i % MAX_COLS) * (NODE_W + GAP_X),
    top: OFFSET_Y + Math.floor(i / MAX_COLS) * (200 + GAP_Y),
  }));
}

function getCanvasSize(classes: UmlClass[]) {
  if (classes.length === 0) return { w: 700, h: 500 };
  const maxRight = Math.max(...classes.map((c) => c.left + NODE_W)) + OFFSET_X;
  const maxBottom = Math.max(...classes.map((c) => c.top + 220)) + OFFSET_Y;
  return { w: maxRight, h: maxBottom };
}

// ─── Relationship parsing ─────────────────────────────────────────────────────

function parseRelation(conn: UmlConnection): { fromMult: string; toMult: string; relType: RelationType } {
  const src = ((conn.type || "") + " " + (conn.label || "")).toLowerCase();

  if (src.includes("many to many") || src.includes("m:n") || src.includes("n:m") || src.includes("many-to-many"))
    return { fromMult: "*", toMult: "*", relType: "N:M" };
  if (src.includes("one to many") || src.includes("1:n") || src.includes("1:*") || src.includes("has many") || src.includes("one-to-many"))
    return { fromMult: "1", toMult: "*", relType: "1:N" };
  if (src.includes("many to one") || src.includes("n:1") || src.includes("*:1") || src.includes("belongs to") || src.includes("many-to-one"))
    return { fromMult: "*", toMult: "1", relType: "N:1" };
  return { fromMult: "1", toMult: "1", relType: "1:1" };
}

// ─── UML Node ─────────────────────────────────────────────────────────────────

function UmlNode({ title, attributes, methods, left, top }: UmlClass) {
  const { theme } = useTheme();
  const dark = theme === "dark";
  const nodeBg   = dark ? "#1e2533" : "#fff";
  const divider  = dark ? "#2d3748" : "#d1e5e2";
  const textCol  = dark ? "#cbd5e1" : "#3d4947";
  const dimCol   = dark ? "#4b5563" : "#bcc9c6";
  return (
    <div
      className="absolute select-none"
      style={{
        left,
        top,
        width: NODE_W,
        border: "1.5px solid #00685f",
        borderRadius: 8,
        background: nodeBg,
        boxShadow: dark ? "0 2px 8px rgba(0,0,0,0.4)" : "0 2px 8px rgba(0,104,95,0.12)",
        zIndex: 2,
        fontSize: 11,
      }}
    >
      <div style={{ background: dark ? "rgba(0,104,95,0.2)" : "rgba(0,104,95,0.08)", borderBottom: `1.5px solid #00685f`, borderRadius: "6px 6px 0 0", padding: "5px 8px", textAlign: "center" }}>
        <div style={{ color: "#00685f", fontWeight: 700, fontSize: 12, fontFamily: "'Hanken Grotesk', sans-serif", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
          {title}
        </div>
      </div>
      <div style={{ borderBottom: `1px solid ${divider}`, padding: "5px 8px", minHeight: 28 }}>
        {attributes.length === 0 ? (
          <div style={{ color: dimCol, fontStyle: "italic", fontSize: 10 }}>(no attributes)</div>
        ) : (
          attributes.map((attr, i) => (
            <div key={i} style={{ color: textCol, fontFamily: "'JetBrains Mono', monospace", fontSize: 10, lineHeight: "18px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{attr}</div>
          ))
        )}
      </div>
      <div style={{ padding: "5px 8px", minHeight: 28 }}>
        {methods.length === 0 ? (
          <div style={{ color: dimCol, fontStyle: "italic", fontSize: 10 }}>(no methods)</div>
        ) : (
          methods.map((method, i) => (
            <div key={i} style={{ color: textCol, fontFamily: "'JetBrains Mono', monospace", fontSize: 10, lineHeight: "18px", fontStyle: "italic", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{method}</div>
          ))
        )}
      </div>
    </div>
  );
}

// ─── Connection Lines ─────────────────────────────────────────────────────────

function ConnectionLines({ classes, connections }: { classes: UmlClass[]; connections: UmlConnection[] }) {
  const classMap = new Map(classes.map((c) => [c.title, c]));

  // Arrowhead marker
  const markerId = "arrowhead";
  const diamondId = "diamond";

  return (
    <svg
      className="absolute pointer-events-none"
      style={{ left: 0, top: 0, width: "100%", height: "100%", overflow: "visible", zIndex: 1 }}
    >
      <defs>
        <marker id={markerId} markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L0,6 L8,3 z" fill="#00685f" />
        </marker>
        <marker id={diamondId} markerWidth="10" markerHeight="10" refX="5" refY="5" orient="auto">
          <path d="M5,0 L10,5 L5,10 L0,5 z" fill="#00685f" />
        </marker>
      </defs>

      {connections.map((conn, i) => {
        const from = classMap.get(conn.from);
        const to = classMap.get(conn.to);
        if (!from || !to) return null;

        const { fromMult, toMult, relType } = parseRelation(conn);

        // Connect from right/left edge based on relative position
        const fromCX = from.left + NODE_W / 2;
        const fromCY = from.top + estimateNodeHeight(from) / 2;
        const toCX = to.left + NODE_W / 2;
        const toCY = to.top + estimateNodeHeight(to) / 2;

        // Choose edge points
        let x1: number, y1: number, x2: number, y2: number;
        const dx = toCX - fromCX;
        const dy = toCY - fromCY;

        if (Math.abs(dx) > Math.abs(dy)) {
          // Horizontal connection
          x1 = dx > 0 ? from.left + NODE_W : from.left;
          y1 = fromCY;
          x2 = dx > 0 ? to.left : to.left + NODE_W;
          y2 = toCY;
        } else {
          // Vertical connection
          x1 = fromCX;
          y1 = dy > 0 ? from.top + estimateNodeHeight(from) : from.top;
          x2 = toCX;
          y2 = dy > 0 ? to.top : to.top + estimateNodeHeight(to);
        }

        const mx = (x1 + x2) / 2;
        const my = (y1 + y2) / 2;

        // Bezier curve control points
        const cpx1 = x1 + (x2 - x1) * 0.4;
        const cpy1 = y1;
        const cpx2 = x1 + (x2 - x1) * 0.6;
        const cpy2 = y2;

        // Rel type color badge
        const badgeColor = relType === "N:M" ? "#7c3aed" : relType === "1:N" ? "#0369a1" : relType === "N:1" ? "#b45309" : "#00685f";

        return (
          <g key={i}>
            {/* Connection line */}
            <path
              d={`M${x1},${y1} C${cpx1},${cpy1} ${cpx2},${cpy2} ${x2},${y2}`}
              stroke="#00685f"
              strokeWidth={1.5}
              fill="none"
              strokeDasharray={relType === "1:1" ? "none" : "5,3"}
              markerEnd={`url(#${markerId})`}
            />

            {/* FROM multiplicity */}
            <text
              x={x1}
              y={y1 - 7}
              textAnchor="middle"
              fill={badgeColor}
              fontSize={10}
              fontWeight="700"
              fontFamily="'JetBrains Mono', monospace"
            >
              {fromMult}
            </text>

            {/* TO multiplicity */}
            <text
              x={x2}
              y={y2 - 7}
              textAnchor="middle"
              fill={badgeColor}
              fontSize={10}
              fontWeight="700"
              fontFamily="'JetBrains Mono', monospace"
            >
              {toMult}
            </text>

            {/* Relation type badge in middle */}
            <rect
              x={mx - 18}
              y={my - 10}
              width={36}
              height={16}
              rx={4}
              fill={badgeColor}
              opacity={0.12}
            />
            <rect
              x={mx - 18}
              y={my - 10}
              width={36}
              height={16}
              rx={4}
              fill="none"
              stroke={badgeColor}
              strokeWidth={0.8}
            />
            <text
              x={mx}
              y={my + 2}
              textAnchor="middle"
              fill={badgeColor}
              fontSize={9}
              fontWeight="700"
              fontFamily="'JetBrains Mono', monospace"
            >
              {relType}
            </text>

            {/* Optional label below badge */}
            {conn.label && (
              <text
                x={mx}
                y={my + 20}
                textAnchor="middle"
                fill="#6d7a77"
                fontSize={9}
                fontFamily="'Hanken Grotesk', sans-serif"
              >
                {conn.label.length > 20 ? conn.label.slice(0, 20) + "…" : conn.label}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

// ─── Empty / Loading canvas ───────────────────────────────────────────────────

function EmptyCanvas({ loading }: { loading: boolean }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 pointer-events-none" style={{ top: 80 }}>
      {loading ? (
        <>
          <div className="relative w-12 h-12">
            <div className="absolute inset-0 rounded-full border-4 border-[#00685f]/20" />
            <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-[#00685f] animate-spin" />
          </div>
          <div className="flex flex-col items-center gap-1">
            <span className="text-[#131b2e] text-base font-semibold" style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}>
              Generating UML Diagram...
            </span>
            <span className="text-[#6d7a77] text-xs" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
              Groq AI is thinking...
            </span>
          </div>
        </>
      ) : (
        <div className="bg-[rgba(0,104,95,0.06)] rounded-2xl p-6 border-2 border-dashed border-[#bcc9c6] flex flex-col items-center gap-3 max-w-sm mx-4">
          <svg width="40" height="40" viewBox="0 0 48 48" fill="none">
            <rect x="4" y="4" width="16" height="12" rx="2" fill="rgba(0,104,95,0.15)" stroke="#00685f" strokeWidth="1.5" />
            <rect x="28" y="4" width="16" height="12" rx="2" fill="rgba(0,104,95,0.15)" stroke="#00685f" strokeWidth="1.5" />
            <rect x="16" y="30" width="16" height="12" rx="2" fill="rgba(0,104,95,0.15)" stroke="#00685f" strokeWidth="1.5" />
            <line x1="12" y1="16" x2="24" y2="30" stroke="#00685f" strokeWidth="1.5" strokeDasharray="4,2" />
            <line x1="36" y1="16" x2="24" y2="30" stroke="#00685f" strokeWidth="1.5" strokeDasharray="4,2" />
          </svg>
          <span className="text-[#131b2e] text-sm font-semibold text-center" style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}>
            Describe your system above
          </span>
          <span className="text-[#6d7a77] text-xs text-center" style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}>
            e.g. "E-commerce with Users, Orders and Payments" or "Banking app with Account, Transaction, Customer"
          </span>
        </div>
      )}
    </div>
  );
}

// ─── AI Prompt Bar ────────────────────────────────────────────────────────────

function AiPromptBar({
  value, onChange, onGenerate, loading, error,
}: {
  value: string;
  onChange: (v: string) => void;
  onGenerate: () => void;
  loading: boolean;
  error: string | null;
}) {
  return (
    <div className="absolute top-4 left-0 right-0 flex flex-col items-center gap-2 px-4 z-10 pointer-events-none">
      <div className="w-full max-w-2xl pointer-events-auto">
        <div
          className="backdrop-blur-sm bg-white/90 rounded-2xl flex items-center gap-2 p-2 shadow-lg"
          style={{ border: "1px solid rgba(0,104,95,0.2)" }}
        >
          <div className="bg-[rgba(98,250,227,0.25)] rounded-xl flex items-center gap-1.5 px-2.5 py-1.5 shrink-0">
            <svg width="16" height="16" viewBox="0 0 18.3333 18.3333" fill="none">
              <path d={svgPaths.p8ea3400} fill="#006B5F" />
            </svg>
            <span className="text-[#007165] text-xs font-bold whitespace-nowrap hidden sm:block" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
              AI UML
            </span>
          </div>

          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter" && !loading) onGenerate(); }}
            disabled={loading}
            placeholder="Describe your system (e.g. 'E-commerce with Users, Orders, Payments')..."
            className="flex-1 text-sm text-[#3d4947] placeholder:text-[#bcc9c6] outline-none bg-transparent py-2 px-2 disabled:opacity-50 min-w-0"
            style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}
          />

          <button
            onClick={onGenerate}
            disabled={loading || !value.trim()}
            className="bg-[#00685f] rounded-xl flex items-center justify-center gap-1.5 px-4 py-2 hover:bg-[#005a52] active:bg-[#004d47] transition-colors shrink-0 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="white" />
              </svg>
            )}
            <span className="text-white text-sm font-semibold hidden sm:block" style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}>
              {loading ? "Generating..." : "Generate"}
            </span>
          </button>
        </div>

        {error && (
          <div className="mt-1.5 bg-red-50 border border-red-200 text-red-600 text-xs px-3 py-1.5 rounded-xl" style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}>
            ⚠️ {error}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Floating Toolbar ─────────────────────────────────────────────────────────

function FloatingToolbar({ zoom, onZoomIn, onZoomOut, onFit }: { zoom: number; onZoomIn: () => void; onZoomOut: () => void; onFit: () => void }) {
  return (
    <div
      className="absolute bottom-6 backdrop-blur-sm bg-white/85 flex items-center gap-1 px-3 py-2 rounded-full shadow-lg"
      style={{ left: "50%", transform: "translateX(-50%)", border: "1px solid #bcc9c6", zIndex: 10 }}
    >
      <button onClick={onFit} title="Fit to screen" className="rounded-lg p-1.5 hover:bg-[#f2f3ff] transition-colors text-[#6d7a77]">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
        </svg>
      </button>

      <div className="bg-[#bcc9c6] h-4 w-px mx-0.5" />

      <button onClick={onZoomOut} className="rounded-lg p-1.5 hover:bg-[#f2f3ff] transition-colors">
        <svg width="12" height="2" viewBox="0 0 12 2" fill="none">
          <rect width="12" height="2" fill="#3D4947" />
        </svg>
      </button>
      <div className="w-10 flex justify-center">
        <span className="text-[#6d7a77] text-xs font-medium" style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}>
          {zoom}%
        </span>
      </div>
      <button onClick={onZoomIn} className="rounded-lg p-1.5 hover:bg-[#f2f3ff] transition-colors">
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <path d="M6 1V11M1 6H11" stroke="#3D4947" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  );
}

// ─── Legend ───────────────────────────────────────────────────────────────────

function Legend() {
  const items = [
    { label: "1:1  One-to-One", color: "#00685f", dash: false },
    { label: "1:N  One-to-Many", color: "#0369a1", dash: true },
    { label: "N:1  Many-to-One", color: "#b45309", dash: true },
    { label: "N:M  Many-to-Many", color: "#7c3aed", dash: true },
  ];
  return (
    <div
      className="absolute bottom-6 right-4 bg-white/90 backdrop-blur-sm rounded-xl p-3 shadow-md flex flex-col gap-1.5"
      style={{ border: "1px solid #bcc9c6", zIndex: 10 }}
    >
      <div className="text-[10px] font-bold text-[#131b2e] mb-1" style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}>
        Relationships
      </div>
      {items.map((item) => (
        <div key={item.label} className="flex items-center gap-2">
          <svg width="28" height="8" viewBox="0 0 28 8">
            <line
              x1="0" y1="4" x2="22" y2="4"
              stroke={item.color}
              strokeWidth="1.5"
              strokeDasharray={item.dash ? "4,2" : "none"}
            />
            <path d="M22,4 L18,2 L18,6 Z" fill={item.color} />
          </svg>
          <span className="text-[9px] font-semibold whitespace-nowrap" style={{ color: item.color, fontFamily: "'JetBrains Mono', monospace" }}>
            {item.label}
          </span>
        </div>
      ))}
    </div>
  );
}

// ─── Top Bar ──────────────────────────────────────────────────────────────────

function TopBar({ diagramTitle, classCount, connectionCount }: { diagramTitle: string; classCount: number; connectionCount: number }) {
  const { user } = useAuth();
  return (
    <div
      className="absolute left-0 right-0 top-0 h-14 bg-white flex items-center justify-between px-4 z-20"
      style={{ borderBottom: "1px solid #bcc9c6" }}
    >
      <div className="flex items-center gap-2 min-w-0">
        <span className="text-[#131b2e] text-sm font-bold truncate" style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}>
          {diagramTitle || "UML Generator"}
        </span>
        {classCount > 0 && (
          <span className="bg-[#e2f7f4] text-[#00685f] text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0" style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}>
            {classCount} classes
          </span>
        )}
        {connectionCount > 0 && (
          <span className="bg-purple-50 text-purple-600 text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 hidden sm:inline" style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}>
            {connectionCount} relations
          </span>
        )}
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <span className="text-[#131b2e] text-xs font-bold hidden sm:block" style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}>
          {user?.name || "User"}
        </span>
        <div className="rounded-full size-8 shrink-0 bg-[#e2f7f4] flex items-center justify-center border border-[#bcc9c6]">
          <span className="text-[#00685f] text-xs font-bold uppercase">
            {(user?.name || "U").substring(0, 2)}
          </span>
        </div>
      </div>
    </div>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <div
      className="absolute left-0 right-0 bottom-0 bg-[#f2f3ff] flex items-center justify-between px-4 py-1.5"
      style={{ borderTop: "1px solid #bcc9c6" }}
    >
      <span className="text-[#006b5f] text-[11px] font-bold tracking-wide" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
        Powered by Groq AI
      </span>
      <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full" style={{ backgroundColor: "#f0fdf4", border: "1px solid #bbf7d0" }}>
        <div className="size-1.5 rounded-full bg-[#22c55e]" />
        <span className="text-[#15803d] text-[9px] font-bold tracking-widest uppercase" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
          AI READY
        </span>
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function UmlGeneratorPage() {
  const [prompt, setPrompt] = useState("");
  const [zoom, setZoom] = useState(100);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [umlData, setUmlData] = useState<UmlData | null>(null);
  const [diagramTitle, setDiagramTitle] = useState("");
  const { token } = useAuth();
  const { theme } = useTheme();
  const dark = theme === "dark";
  const canvasRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem("dashboardAiPrompt");
    if (saved) { setPrompt(saved); localStorage.removeItem("dashboardAiPrompt"); }
  }, []);

  // Lay out classes using auto-grid
  const layoutedClasses = umlData ? autoLayout(umlData.classes) : [];
  const canvasSize = getCanvasSize(layoutedClasses);

  const handleFit = useCallback(() => {
    if (!canvasRef.current || !umlData?.classes?.length) return;
    const containerW = canvasRef.current.clientWidth;
    const containerH = canvasRef.current.clientHeight;
    const scaleX = (containerW - 20) / canvasSize.w;
    const scaleY = (containerH - 20) / canvasSize.h;
    const fit = Math.min(scaleX, scaleY, 1.5);
    setZoom(Math.round(fit * 100));
  }, [canvasSize, umlData]);

  // Auto-fit when new diagram loads
  useEffect(() => {
    if (umlData?.classes?.length) {
      setTimeout(handleFit, 50);
    }
  }, [umlData]);

  const handleGenerate = async () => {
    if (!prompt.trim() || loading) return;
    setLoading(true);
    setError(null);

    try {
      const vRes = await fetch(`${API_BASE}/api/gemini/validate-prompt`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ prompt, type: "UML class" }),
      });
      const vData = await vRes.json();
      if (!vData.valid) {
        setError(`Invalid prompt: ${vData.reason || "Please describe a software system or domain."}`);
        setLoading(false);
        return;
      }

      const response = await fetch(`${API_BASE}/api/gemini/generate-uml`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ prompt }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Failed to generate UML diagram");

      setUmlData(data);
      setDiagramTitle(prompt.length > 45 ? prompt.substring(0, 45) + "…" : prompt);
      saveProject({ name: prompt.length > 50 ? prompt.substring(0, 50) + "…" : prompt, type: "UML", route: "/uml-generator", status: "Draft" });
    } catch (err: any) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const hasData = umlData && umlData.classes && umlData.classes.length > 0;

  return (
    <main className="flex flex-col" style={{ height: "100vh", overflow: "hidden" }}>
      {/* Top bar */}
      <TopBar
        diagramTitle={diagramTitle}
        classCount={umlData?.classes?.length || 0}
        connectionCount={umlData?.connections?.length || 0}
      />

      {/* Canvas area between topbar and footer */}
      <div
        ref={canvasRef}
        className="flex-1 relative"
        style={{
          marginTop: 56,
          marginBottom: 32,
          overflow: "hidden",
          backgroundImage:
            `radial-gradient(circle, ${dark ? "#2d3748" : "#bcc9c6"} 1px, transparent 1px)`,
          backgroundSize: "24px 24px",
          backgroundColor: dark ? "#0f172a" : "#f9fafb",
        }}
      >
        {/* Prompt bar */}
        <AiPromptBar
          value={prompt}
          onChange={setPrompt}
          onGenerate={handleGenerate}
          loading={loading}
          error={error}
        />

        {/* Zoomable diagram container */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              transform: `scale(${zoom / 100})`,
              transformOrigin: "center center",
              position: "relative",
              width: canvasSize.w,
              height: canvasSize.h,
              flexShrink: 0,
            }}
          >
            {hasData ? (
              <>
                <ConnectionLines classes={layoutedClasses} connections={umlData.connections || []} />
                {layoutedClasses.map((cls, i) => (
                  <UmlNode key={i} {...cls} />
                ))}
              </>
            ) : (
              <EmptyCanvas loading={loading} />
            )}
          </div>
        </div>

        {/* Toolbar */}
        <FloatingToolbar
          zoom={zoom}
          onZoomIn={() => setZoom((z) => Math.min(200, z + 10))}
          onZoomOut={() => setZoom((z) => Math.max(20, z - 10))}
          onFit={handleFit}
        />

        {/* Legend */}
        {hasData && <Legend />}
      </div>

      {/* Footer */}
      <Footer />
    </main>
  );
}
