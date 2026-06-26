import { API_BASE } from "@/lib/api";
import { useState, useRef, useEffect, useCallback } from "react";
import svgPaths from "@/imports/ErDiagramsDiagraMix/svg-tcgphd2ww6";
import { useAuth } from "@/features/auth/AuthContext";
import { saveProject } from "@/lib/projectStore";
import { useTheme } from "@/features/theme/ThemeContext";

// ─── Types ────────────────────────────────────────────────────────────────────

type ErField = {
  name: string;
  type: string;
  isPK?: boolean;
  isFK?: boolean;
  references?: string;
};

type ErEntity = {
  name: string;
  fields: ErField[];
  left?: number;
  top?: number;
};

type ErRelation = {
  from: string;
  to: string;
  type: string;
  label?: string;
};

type ErData = {
  title: string;
  entities: ErEntity[];
  relations: ErRelation[];
};

// ─── Layout ───────────────────────────────────────────────────────────────────

const ENTITY_W = 210;
const FIELD_H = 30;
const HEADER_H = 40;
const MAX_COLS = 3;
const GAP_X = 90;
const GAP_Y = 70;
const OFFSET_X = 50;
const OFFSET_Y = 90;

function estimateEntityH(e: ErEntity) {
  return HEADER_H + e.fields.length * FIELD_H + 2;
}

function autoLayoutEntities(entities: ErEntity[]): ErEntity[] {
  return entities.map((e, i) => ({
    ...e,
    left: OFFSET_X + (i % MAX_COLS) * (ENTITY_W + GAP_X),
    top: OFFSET_Y + Math.floor(i / MAX_COLS) * (200 + GAP_Y),
  }));
}

function getCanvasSize(entities: ErEntity[]) {
  if (!entities.length) return { w: 700, h: 500 };
  const w = Math.max(...entities.map((e) => (e.left ?? 0) + ENTITY_W)) + OFFSET_X;
  const h = Math.max(...entities.map((e) => (e.top ?? 0) + estimateEntityH(e))) + OFFSET_Y;
  return { w, h };
}

// ─── Relation parsing ─────────────────────────────────────────────────────────

type Cardinality = { fromMult: string; toMult: string; relType: string };

function parseCardinality(rel: ErRelation): Cardinality {
  const src = (rel.type || "").toLowerCase();
  if (src.includes("many to many") || src.includes("m:n") || src.includes("n:m"))
    return { fromMult: "*", toMult: "*", relType: "N:M" };
  if (src.includes("one to many") || src.includes("1:n") || src.includes("1:*"))
    return { fromMult: "1", toMult: "*", relType: "1:N" };
  if (src.includes("many to one") || src.includes("n:1") || src.includes("*:1"))
    return { fromMult: "*", toMult: "1", relType: "N:1" };
  return { fromMult: "1", toMult: "1", relType: "1:1" };
}

const REL_COLORS: Record<string, string> = { "1:1": "#00685f", "1:N": "#0369a1", "N:1": "#b45309", "N:M": "#7c3aed" };

// ─── Entity Card ──────────────────────────────────────────────────────────────

function EntityCard({ entity }: { entity: ErEntity }) {
  const { theme } = useTheme();
  const dk = theme === "dark";
  const h = estimateEntityH(entity);
  return (
    <div style={{
      position: "absolute", left: entity.left, top: entity.top,
      width: ENTITY_W, height: h, zIndex: 2,
      borderRadius: 10, overflow: "hidden",
      border: `1px solid ${dk ? "#2d3748" : "#bcc9c6"}`, boxShadow: dk ? "0 3px 10px rgba(0,0,0,0.4)" : "0 3px 10px rgba(0,0,0,0.08)",
      background: dk ? "#1e2533" : "#fff",
    }}>
      {/* Header */}
      <div style={{ background: "#00685f", height: HEADER_H, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 14px" }}>
        <span style={{ color: "#fff", fontSize: 13, fontWeight: 700, fontFamily: "'Hanken Grotesk', sans-serif" }}>{entity.name}</span>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="2">
          <rect x="2" y="3" width="20" height="14" rx="2" />
          <path d="M8 21h8M12 17v4" />
        </svg>
      </div>

      {/* Fields */}
      {entity.fields.map((f, i) => (
        <div key={i} style={{
          height: FIELD_H, display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "0 12px",
          background: f.isPK ? (dk ? "rgba(0,104,95,0.15)" : "rgba(0,104,95,0.05)") : i % 2 === 0 ? (dk ? "#1e2533" : "#fff") : (dk ? "#19202e" : "#fafafa"),
          borderBottom: i < entity.fields.length - 1 ? "1px solid rgba(188,201,198,0.4)" : "none",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            {f.isPK && (
              <span style={{ fontSize: 9, fontWeight: 700, color: "#00685f", background: "rgba(0,104,95,0.1)", padding: "1px 4px", borderRadius: 3, fontFamily: "'JetBrains Mono', monospace" }}>PK</span>
            )}
            {f.isFK && (
              <span style={{ fontSize: 9, fontWeight: 700, color: "#0369a1", background: "rgba(3,105,161,0.1)", padding: "1px 4px", borderRadius: 3, fontFamily: "'JetBrains Mono', monospace" }}>FK</span>
            )}
            <span style={{
              fontSize: 11, fontFamily: "'Hanken Grotesk', sans-serif",
              color: f.isPK ? "#131b2e" : f.isFK ? "#0369a1" : "#3d4947",
              fontWeight: f.isPK ? 700 : 400,
              maxWidth: 110, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
            }}>{f.name}</span>
          </div>
          <span style={{ fontSize: 10, color: "#6d7a77", fontFamily: "'JetBrains Mono', monospace", fontStyle: "italic" }}>{f.type}</span>
        </div>
      ))}
    </div>
  );
}

// ─── Relation Lines ───────────────────────────────────────────────────────────

function RelationLines({ entities, relations }: { entities: ErEntity[]; relations: ErRelation[] }) {
  const entityMap = new Map(entities.map((e) => [e.name, e]));

  return (
    <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible", zIndex: 1, pointerEvents: "none" }}>
      <defs>
        <marker id="er-arrow" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
          <path d="M0,0 L0,6 L8,3 z" fill="#00685f" />
        </marker>
      </defs>

      {relations.map((rel, i) => {
        const from = entityMap.get(rel.from);
        const to = entityMap.get(rel.to);
        if (!from || !to) return null;

        const { fromMult, toMult, relType } = parseCardinality(rel);
        const color = REL_COLORS[relType] || "#00685f";

        const fH = estimateEntityH(from);
        const tH = estimateEntityH(to);
        const fromCX = (from.left ?? 0) + ENTITY_W / 2;
        const fromCY = (from.top ?? 0) + fH / 2;
        const toCX = (to.left ?? 0) + ENTITY_W / 2;
        const toCY = (to.top ?? 0) + tH / 2;

        const dx = toCX - fromCX;
        const dy = toCY - fromCY;

        let x1: number, y1: number, x2: number, y2: number;
        if (Math.abs(dx) > Math.abs(dy)) {
          x1 = dx > 0 ? (from.left ?? 0) + ENTITY_W : (from.left ?? 0);
          y1 = fromCY;
          x2 = dx > 0 ? (to.left ?? 0) : (to.left ?? 0) + ENTITY_W;
          y2 = toCY;
        } else {
          x1 = fromCX;
          y1 = dy > 0 ? (from.top ?? 0) + fH : (from.top ?? 0);
          x2 = toCX;
          y2 = dy > 0 ? (to.top ?? 0) : (to.top ?? 0) + tH;
        }

        const mx = (x1 + x2) / 2;
        const my = (y1 + y2) / 2;
        const cp1x = x1 + (x2 - x1) * 0.4;
        const cp2x = x1 + (x2 - x1) * 0.6;

        return (
          <g key={i}>
            <path d={`M${x1},${y1} C${cp1x},${y1} ${cp2x},${y2} ${x2},${y2}`}
              stroke={color} strokeWidth={1.5} fill="none" strokeDasharray={relType === "1:1" ? "none" : "5,3"}
              markerEnd="url(#er-arrow)" />

            {/* From multiplicity */}
            <rect x={x1 - 10} y={y1 - 10} width={20} height={16} rx={4} fill={color} opacity={0.15} />
            <text x={x1} y={y1 + 3} textAnchor="middle" fill={color} fontSize={10} fontWeight="700" fontFamily="'JetBrains Mono', monospace">{fromMult}</text>

            {/* To multiplicity */}
            <rect x={x2 - 10} y={y2 - 10} width={20} height={16} rx={4} fill={color} opacity={0.15} />
            <text x={x2} y={y2 + 3} textAnchor="middle" fill={color} fontSize={10} fontWeight="700" fontFamily="'JetBrains Mono', monospace">{toMult}</text>

            {/* Center badge */}
            <rect x={mx - 18} y={my - 9} width={36} height={16} rx={4} fill="white" stroke={color} strokeWidth={0.8} />
            <text x={mx} y={my + 3} textAnchor="middle" fill={color} fontSize={9} fontWeight="700" fontFamily="'JetBrains Mono', monospace">{relType}</text>

            {rel.label && (
              <text x={mx} y={my + 20} textAnchor="middle" fill="#6d7a77" fontSize={9} fontFamily="'Hanken Grotesk', sans-serif">
                {rel.label.length > 18 ? rel.label.slice(0, 18) + "…" : rel.label}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

// ─── Empty Canvas ─────────────────────────────────────────────────────────────

function EmptyCanvas({ loading }: { loading: boolean }) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16, pointerEvents: "none", paddingTop: 80 }}>
      {loading ? (
        <>
          <div style={{ position: "relative", width: 44, height: 44 }}>
            <div style={{ position: "absolute", inset: 0, borderRadius: "50%", border: "3px solid rgba(0,104,95,0.15)" }} />
            <div style={{ position: "absolute", inset: 0, borderRadius: "50%", border: "3px solid transparent", borderTopColor: "#00685f", animation: "spin 0.8s linear infinite" }} />
          </div>
          <span style={{ color: "#131b2e", fontFamily: "'Hanken Grotesk', sans-serif", fontSize: 15, fontWeight: 600 }}>Generating ER Diagram...</span>
          <span style={{ color: "#6d7a77", fontFamily: "'JetBrains Mono', monospace", fontSize: 11 }}>Groq AI is thinking...</span>
        </>
      ) : (
        <div style={{ background: "rgba(0,104,95,0.05)", borderRadius: 16, padding: "24px 32px", border: "2px dashed #bcc9c6", display: "flex", flexDirection: "column", alignItems: "center", gap: 12, maxWidth: 380, margin: "0 16px" }}>
          <svg width="44" height="36" viewBox="0 0 44 36" fill="none">
            <rect x="1" y="1" width="18" height="12" rx="2" fill="rgba(0,104,95,0.12)" stroke="#00685f" strokeWidth="1.5" />
            <rect x="25" y="1" width="18" height="12" rx="2" fill="rgba(0,104,95,0.12)" stroke="#00685f" strokeWidth="1.5" />
            <rect x="13" y="23" width="18" height="12" rx="2" fill="rgba(0,104,95,0.12)" stroke="#00685f" strokeWidth="1.5" />
            <line x1="10" y1="13" x2="22" y2="23" stroke="#00685f" strokeWidth="1.5" strokeDasharray="3,2" />
            <line x1="34" y1="13" x2="22" y2="23" stroke="#00685f" strokeWidth="1.5" strokeDasharray="3,2" />
          </svg>
          <span style={{ color: "#131b2e", fontFamily: "'Hanken Grotesk', sans-serif", fontSize: 13, fontWeight: 600, textAlign: "center" }}>Describe your database schema</span>
          <span style={{ color: "#6d7a77", fontFamily: "'Hanken Grotesk', sans-serif", fontSize: 11, textAlign: "center" }}>e.g. "E-commerce with Users, Products, Orders and Payments" or "Hospital system with Patients, Doctors and Appointments"</span>
        </div>
      )}
    </div>
  );
}

// ─── Relation Legend ──────────────────────────────────────────────────────────

function RelationLegend() {
  const items = [
    { type: "1:1", color: REL_COLORS["1:1"], dash: false },
    { type: "1:N", color: REL_COLORS["1:N"], dash: true },
    { type: "N:1", color: REL_COLORS["N:1"], dash: true },
    { type: "N:M", color: REL_COLORS["N:M"], dash: true },
  ];
  return (
    <div style={{
      position: "absolute", bottom: 24, right: 16, background: "rgba(255,255,255,0.92)",
      backdropFilter: "blur(6px)", borderRadius: 12, padding: "10px 14px",
      border: "1px solid #bcc9c6", boxShadow: "0 2px 8px rgba(0,0,0,0.08)", zIndex: 10,
    }}>
      <div style={{ fontSize: 9, fontWeight: 700, color: "#131b2e", fontFamily: "'Hanken Grotesk', sans-serif", marginBottom: 8 }}>RELATIONSHIPS</div>
      {items.map((item) => (
        <div key={item.type} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 5 }}>
          <svg width="30" height="10">
            <line x1="0" y1="5" x2="24" y2="5" stroke={item.color} strokeWidth="1.5" strokeDasharray={item.dash ? "4,2" : "none"} />
            <path d="M24,5 L20,3 L20,7 Z" fill={item.color} />
          </svg>
          <span style={{ fontSize: 9, color: item.color, fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, minWidth: 60 }}>{item.type}</span>
        </div>
      ))}
      <div style={{ marginTop: 8, paddingTop: 8, borderTop: "1px solid #e5e7eb" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
          <span style={{ fontSize: 9, background: "rgba(0,104,95,0.1)", color: "#00685f", padding: "1px 4px", borderRadius: 3, fontFamily: "'JetBrains Mono', monospace", fontWeight: 700 }}>PK</span>
          <span style={{ fontSize: 9, color: "#3d4947", fontFamily: "'JetBrains Mono', monospace" }}>Primary Key</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <span style={{ fontSize: 9, background: "rgba(3,105,161,0.1)", color: "#0369a1", padding: "1px 4px", borderRadius: 3, fontFamily: "'JetBrains Mono', monospace", fontWeight: 700 }}>FK</span>
          <span style={{ fontSize: 9, color: "#3d4947", fontFamily: "'JetBrains Mono', monospace" }}>Foreign Key</span>
        </div>
      </div>
    </div>
  );
}

// ─── Top Bar ──────────────────────────────────────────────────────────────────

function TopBar({ title, entityCount, relCount }: { title: string; entityCount: number; relCount: number }) {
  const { user } = useAuth();
  const { theme } = useTheme();
  const dk = theme === "dark";
  return (
    <div style={{ height: 56, background: dk ? "#1e2533" : "#fff", borderBottom: `1px solid ${dk ? "#2d3748" : "#bcc9c6"}`, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 20px", position: "absolute", left: 0, right: 0, top: 0, zIndex: 20 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#00685f" strokeWidth="2">
          <rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8M12 17v4" />
        </svg>
        <span style={{ color: dk ? "#f1f5f9" : "#131b2e", fontSize: 14, fontWeight: 700, fontFamily: "'Hanken Grotesk', sans-serif", maxWidth: 280, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
          {title || "ER Diagram Generator"}
        </span>
        {entityCount > 0 && (
          <span style={{ background: "#e2f7f4", color: "#00685f", fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 20, fontFamily: "'Hanken Grotesk', sans-serif" }}>
            {entityCount} tables
          </span>
        )}
        {relCount > 0 && (
          <span style={{ background: "#ede9fe", color: "#7c3aed", fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 20, fontFamily: "'Hanken Grotesk', sans-serif" }} className="hidden sm:inline">
            {relCount} relations
          </span>
        )}
        {entityCount > 0 && (
          <div style={{ display: "flex", alignItems: "center", gap: 6, background: "rgba(98,250,227,0.25)", border: "1px solid rgba(0,107,95,0.2)", borderRadius: 99, padding: "2px 10px" }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#00685f" }} />
            <span style={{ color: "#007165", fontSize: 10, fontWeight: 600, fontFamily: "'Hanken Grotesk', sans-serif" }}>AI Generated</span>
          </div>
        )}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <span style={{ color: dk ? "#cbd5e1" : "#131b2e", fontSize: 12, fontWeight: 600, fontFamily: "'Hanken Grotesk', sans-serif" }} className="hidden sm:block">{user?.name}</span>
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
      <div style={{ width: "100%", maxWidth: 700, pointerEvents: "auto" }}>
        <div style={{
          background: "rgba(255,255,255,0.92)", backdropFilter: "blur(6px)", borderRadius: 16,
          display: "flex", alignItems: "center", gap: 8, padding: 6,
          border: "1px solid rgba(0,104,95,0.2)", boxShadow: "0 8px 24px rgba(0,0,0,0.1)",
        }}>
          <div style={{ background: "rgba(98,250,227,0.25)", borderRadius: 10, padding: "6px 10px", display: "flex", alignItems: "center", gap: 6, flexShrink: 0 }}>
            <svg width="16" height="16" viewBox="0 0 22 22" fill="none">
              <path d={svgPaths.p11c2d500} fill="#006B5F" />
            </svg>
            <span style={{ color: "#007165", fontSize: 11, fontWeight: 700, fontFamily: "'JetBrains Mono', monospace", whiteSpace: "nowrap" }} className="hidden sm:block">AI Schema</span>
          </div>
          <input
            type="text" value={value} onChange={(e) => onChange(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter" && !loading) onGenerate(); }}
            disabled={loading}
            placeholder="Describe your database (e.g. 'E-commerce with Users, Products, Orders and Reviews')..."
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
                <path d={svgPaths.p11c2d500} fill="white" />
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
  const btnStyle: React.CSSProperties = { background: "none", border: "none", cursor: "pointer", padding: 6, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", color: "#3d4947" };
  return (
    <div style={{
      position: "absolute", bottom: 24, left: "50%", transform: "translateX(-50%)",
      background: "rgba(255,255,255,0.9)", backdropFilter: "blur(6px)", borderRadius: 99,
      display: "flex", alignItems: "center", gap: 2, padding: "6px 12px",
      border: "1px solid #bcc9c6", boxShadow: "0 2px 12px rgba(0,0,0,0.1)", zIndex: 10,
    }}>
      <button onClick={onFit} style={btnStyle} title="Fit to screen">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
        </svg>
      </button>
      <div style={{ width: 1, height: 16, background: "#bcc9c6", margin: "0 4px" }} />
      <button onClick={onZoomOut} style={btnStyle}><svg width="12" height="2" viewBox="0 0 12 2"><rect width="12" height="2" fill="#3D4947" /></svg></button>
      <span style={{ minWidth: 40, textAlign: "center", fontSize: 11, color: "#6d7a77", fontFamily: "'Hanken Grotesk', sans-serif", fontWeight: 600 }}>{zoom}%</span>
      <button onClick={onZoomIn} style={btnStyle}><svg width="12" height="12" viewBox="0 0 12 12"><path d="M6 1V11M1 6H11" stroke="#3D4947" strokeWidth="2" strokeLinecap="round" /></svg></button>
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

export default function ErDiagramsPage() {
  const [prompt, setPrompt] = useState("");
  const [zoom, setZoom] = useState(100);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [erData, setErData] = useState<ErData | null>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const { token } = useAuth();
  const { theme } = useTheme();
  const dark = theme === "dark";

  useEffect(() => {
    const saved = localStorage.getItem("dashboardAiPrompt");
    if (saved) { setPrompt(saved); localStorage.removeItem("dashboardAiPrompt"); }
  }, []);

  const laidOut = erData ? autoLayoutEntities(erData.entities) : [];
  const canvasSize = getCanvasSize(laidOut);

  const handleFit = useCallback(() => {
    if (!canvasRef.current || !laidOut.length) return;
    const cw = canvasRef.current.clientWidth - 32;
    const ch = canvasRef.current.clientHeight - 32;
    const fit = Math.min(cw / canvasSize.w, ch / canvasSize.h, 1.5);
    setZoom(Math.round(fit * 100));
  }, [canvasSize, laidOut.length]);

  useEffect(() => { if (erData?.entities?.length) setTimeout(handleFit, 50); }, [erData]);

  const handleGenerate = async () => {
    if (!prompt.trim() || loading) return;
    setLoading(true); setError(null);
    try {
      const vRes = await fetch(`${API_BASE}/api/gemini/validate-prompt`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ prompt, type: "ER diagram" }),
      });
      const vData = await vRes.json();
      if (!vData.valid) {
        setError(`Invalid prompt: ${vData.reason || "Please describe a database or system domain."}`);
        setLoading(false);
        return;
      }

      const res = await fetch(`${API_BASE}/api/gemini/generate-er`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ prompt }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed");
      setErData(data);
      saveProject({ name: prompt.length > 50 ? prompt.substring(0, 50) + "…" : prompt, type: "ER Diagram", route: "/er-diagrams", status: "Draft" });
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
      <TopBar title={erData?.title || ""} entityCount={erData?.entities?.length || 0} relCount={erData?.relations?.length || 0} />

      <div
        ref={canvasRef}
        style={{
          flex: 1, marginTop: 56, marginBottom: 32, position: "relative", overflow: "hidden",
          backgroundImage: `radial-gradient(circle, ${dark ? "#2d3748" : "#bcc9c6"} 1px, transparent 1px)`,
          backgroundSize: "24px 24px", backgroundColor: dark ? "#0f172a" : "#f9fafb",
        }}
      >
        <AiPromptBar value={prompt} onChange={setPrompt} onGenerate={handleGenerate} loading={loading} error={error} />

        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
          <div style={{
            transform: `scale(${zoom / 100})`, transformOrigin: "center center",
            position: "relative", width: canvasSize.w, height: canvasSize.h, flexShrink: 0,
          }}>
            {hasData ? (
              <>
                <RelationLines entities={laidOut} relations={erData!.relations || []} />
                {laidOut.map((e, i) => <EntityCard key={i} entity={e} />)}
              </>
            ) : (
              <EmptyCanvas loading={loading} />
            )}
          </div>
        </div>

        <ZoomControls zoom={zoom} onZoomIn={() => setZoom((z) => Math.min(200, z + 10))} onZoomOut={() => setZoom((z) => Math.max(20, z - 10))} onFit={handleFit} />
        {hasData && <RelationLegend />}
      </div>

      <Footer />
    </main>
  );
}
