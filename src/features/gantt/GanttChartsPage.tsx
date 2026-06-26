import { API_BASE } from "@/lib/api";
import { useState, useRef, useEffect } from "react";
import svgPaths from "@/imports/GanttChartsDiagraMix/svg-tm1usxz4gr";
import { useAuth } from "@/features/auth/AuthContext";
import { saveProject } from "@/lib/projectStore";
import { useTheme } from "@/features/theme/ThemeContext";

// ─── Types ────────────────────────────────────────────────────────────────────

type GanttTask = { name: string; startWeek: number; durationWeeks: number; progress: number };
type GanttPhase = { name: string; color: string; tasks: GanttTask[] };
type GanttData = { title: string; totalWeeks: number; phases: GanttPhase[] };

// ─── Helpers ──────────────────────────────────────────────────────────────────

const TASK_ROW_H = 40;
const PHASE_HDR_H = 36;
const TIMELINE_HDR_H = 48;
const TASK_LIST_W = 220;
const SPIN = `@keyframes spin{to{transform:rotate(360deg)}}`;

function allTasks(data: GanttData) {
  return data.phases.flatMap((p) => p.tasks.map((t) => ({ ...t, phaseColor: p.color })));
}

// ─── AI Prompt Bar ────────────────────────────────────────────────────────────

function AiPromptBar({ value, onChange, onGenerate, loading, error }: {
  value: string; onChange: (v: string) => void; onGenerate: () => void; loading: boolean; error: string | null;
}) {
  const { theme } = useTheme();
  const dk = theme === "dark";
  return (
    <div style={{ padding: "10px 16px", background: dk ? "#1e2533" : "#fff", borderBottom: `1px solid ${dk ? "#2d3748" : "#e5e7eb"}` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, maxWidth: 800 }}>
        <div style={{ background: "rgba(98,250,227,0.25)", borderRadius: 10, padding: "6px 10px", display: "flex", alignItems: "center", gap: 6, flexShrink: 0 }}>
          <svg width="16" height="16" viewBox="0 0 22 22" fill="none">
            <path d={svgPaths.p27114680 || "M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z"} fill="#006B5F" />
          </svg>
          <span style={{ color: "#007165", fontSize: 11, fontWeight: 700, fontFamily: "'JetBrains Mono', monospace", whiteSpace: "nowrap" }}>AI Gantt</span>
        </div>
        <input
          type="text" value={value} onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter" && !loading) onGenerate(); }}
          disabled={loading}
          placeholder="Describe your project (e.g. 'E-commerce platform development — 12 weeks')..."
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

// ─── Empty State ──────────────────────────────────────────────────────────────

function EmptyState({ loading }: { loading: boolean }) {
  return (
    <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 16, padding: 40 }}>
      {loading ? (
        <>
          <div style={{ width: 40, height: 40, position: "relative" }}>
            <div style={{ position: "absolute", inset: 0, borderRadius: "50%", border: "3px solid rgba(0,104,95,0.15)" }} />
            <div style={{ position: "absolute", inset: 0, borderRadius: "50%", border: "3px solid transparent", borderTopColor: "#00685f", animation: "spin 0.8s linear infinite" }} />
          </div>
          <span style={{ color: "#131b2e", fontFamily: "'Hanken Grotesk', sans-serif", fontSize: 15, fontWeight: 600 }}>Generating Gantt Chart...</span>
          <span style={{ color: "#6d7a77", fontFamily: "'JetBrains Mono', monospace", fontSize: 11 }}>Groq AI is thinking...</span>
        </>
      ) : (
        <div style={{ background: "rgba(0,104,95,0.05)", borderRadius: 16, padding: "28px 36px", border: "2px dashed #bcc9c6", display: "flex", flexDirection: "column", alignItems: "center", gap: 12, maxWidth: 400 }}>
          <svg width="48" height="32" viewBox="0 0 48 32" fill="none">
            <rect x="0" y="4" width="20" height="8" rx="4" fill="#00685f" opacity="0.8" />
            <rect x="14" y="14" width="24" height="8" rx="4" fill="#0369a1" opacity="0.8" />
            <rect x="8" y="24" width="30" height="8" rx="4" fill="#7c3aed" opacity="0.8" />
          </svg>
          <span style={{ color: "#131b2e", fontFamily: "'Hanken Grotesk', sans-serif", fontSize: 13, fontWeight: 600, textAlign: "center" }}>Describe a project to generate a Gantt chart</span>
          <span style={{ color: "#6d7a77", fontFamily: "'Hanken Grotesk', sans-serif", fontSize: 11, textAlign: "center" }}>e.g. "Mobile app development with design, dev and testing phases"</span>
        </div>
      )}
    </div>
  );
}

// ─── Gantt Chart ──────────────────────────────────────────────────────────────

function GanttChart({ data, containerW, dark }: { data: GanttData; containerW: number; dark?: boolean }) {
  const timelineW = Math.max(containerW - TASK_LIST_W, 400);
  const colW = timelineW / data.totalWeeks;
  const today = Math.ceil(data.totalWeeks * 0.35); // simulated "today" marker at 35%

  // Build row entries
  type Row = { type: "phase"; label: string; color: string } | { type: "task"; task: GanttTask; color: string };
  const rows: Row[] = [];
  data.phases.forEach((ph) => {
    rows.push({ type: "phase", label: ph.name, color: ph.color });
    ph.tasks.forEach((t) => rows.push({ type: "task", task: t, color: ph.color }));
  });

  const totalH = rows.reduce((h, r) => h + (r.type === "phase" ? PHASE_HDR_H : TASK_ROW_H), 0);

  return (
    <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
      {/* Left: Task list */}
      <div style={{ width: TASK_LIST_W, flexShrink: 0, borderRight: `1px solid ${dark ? "#2d3748" : "#bcc9c6"}`, background: dark ? "#1e2533" : "#fff", display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {/* Header spacer */}
        <div style={{ height: TIMELINE_HDR_H, borderBottom: `1px solid ${dark ? "#2d3748" : "#bcc9c6"}`, background: dark ? "#111827" : "#f8fafc", display: "flex", alignItems: "center", padding: "0 16px" }}>
          <span style={{ fontSize: 11, fontWeight: 700, color: dark ? "#94a3b8" : "#6d7a77", fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.5px" }}>TASKS</span>
        </div>
        {/* Rows */}
        <div style={{ overflowY: "auto", flex: 1 }}>
          {rows.map((row, i) => (
            row.type === "phase" ? (
              <div key={i} style={{ height: PHASE_HDR_H, display: "flex", alignItems: "center", padding: "0 12px", background: `${row.color}12`, borderBottom: "1px solid #e5e7eb", gap: 8 }}>
                <div style={{ width: 8, height: 8, borderRadius: 2, background: row.color, flexShrink: 0 }} />
                <span style={{ fontSize: 11, fontWeight: 700, color: row.color, fontFamily: "'Hanken Grotesk', sans-serif", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{row.label}</span>
              </div>
            ) : (
              <div key={i} style={{ height: TASK_ROW_H, display: "flex", alignItems: "center", padding: "0 12px 0 24px", borderBottom: "1px solid rgba(188,201,198,0.3)" }}>
                <span style={{ fontSize: 12, color: "#3d4947", fontFamily: "'Hanken Grotesk', sans-serif", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{row.task.name}</span>
              </div>
            )
          ))}
        </div>
      </div>

      {/* Right: Timeline */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden", position: "relative" }}>
        {/* Timeline header */}
        <div style={{ height: TIMELINE_HDR_H, borderBottom: "1px solid #bcc9c6", background: "#f8fafc", display: "flex", alignItems: "stretch", flexShrink: 0, overflowX: "hidden" }}>
          {Array.from({ length: data.totalWeeks }, (_, i) => (
            <div key={i} style={{ width: colW, flexShrink: 0, borderRight: "1px solid rgba(188,201,198,0.3)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: i + 1 === today ? "rgba(0,104,95,0.05)" : undefined }}>
              <span style={{ fontSize: 9, fontWeight: 700, color: i + 1 === today ? "#00685f" : "#9ca3af", fontFamily: "'JetBrains Mono', monospace" }}>W{i + 1}</span>
            </div>
          ))}
        </div>

        {/* Timeline body */}
        <div style={{ flex: 1, overflowY: "auto", overflowX: "hidden", position: "relative" }}>
          {/* Today marker */}
          <div style={{ position: "absolute", top: 0, bottom: 0, left: (today - 0.5) * colW, width: 1.5, background: "#00685f", opacity: 0.6, zIndex: 5, pointerEvents: "none" }} />

          {/* Grid */}
          <div style={{ position: "absolute", inset: 0, display: "flex", pointerEvents: "none" }}>
            {Array.from({ length: data.totalWeeks }, (_, i) => (
              <div key={i} style={{ width: colW, flexShrink: 0, borderRight: "1px solid rgba(188,201,198,0.15)", background: i + 1 === today ? "rgba(0,104,95,0.02)" : undefined }} />
            ))}
          </div>

          {/* Rows + bars */}
          {rows.map((row, i) => (
            row.type === "phase" ? (
              <div key={i} style={{ height: PHASE_HDR_H, borderBottom: "1px solid #e5e7eb", background: `${row.color}08` }} />
            ) : (
              <div key={i} style={{ height: TASK_ROW_H, borderBottom: "1px solid rgba(188,201,198,0.2)", position: "relative", display: "flex", alignItems: "center" }}>
                {/* Bar background (full duration) */}
                <div style={{
                  position: "absolute",
                  left: (row.task.startWeek - 1) * colW,
                  width: row.task.durationWeeks * colW,
                  height: 22, borderRadius: 11,
                  background: `${row.color}22`,
                  border: `1px solid ${row.color}44`,
                }}>
                  {/* Progress fill */}
                  <div style={{
                    width: `${row.task.progress}%`, height: "100%", borderRadius: 11,
                    background: row.color, opacity: 0.85,
                    display: "flex", alignItems: "center", justifyContent: "flex-end", paddingRight: 6, minWidth: row.task.progress > 0 ? 20 : 0,
                  }}>
                    {row.task.progress > 20 && (
                      <span style={{ color: "#fff", fontSize: 9, fontWeight: 700, fontFamily: "'JetBrains Mono', monospace", whiteSpace: "nowrap" }}>{row.task.progress}%</span>
                    )}
                  </div>
                </div>
              </div>
            )
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Top Bar ──────────────────────────────────────────────────────────────────

function TopBar({ title, phaseCount, taskCount }: { title: string; phaseCount: number; taskCount: number }) {
  const { user } = useAuth();
  const { theme } = useTheme();
  const dk = theme === "dark";
  return (
    <div style={{ height: 56, background: dk ? "#1e2533" : "#fff", borderBottom: `1px solid ${dk ? "#2d3748" : "#bcc9c6"}`, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 20px", flexShrink: 0 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#00685f" strokeWidth="2">
          <rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
        </svg>
        <span style={{ color: dk ? "#f1f5f9" : "#131b2e", fontSize: 14, fontWeight: 700, fontFamily: "'Hanken Grotesk', sans-serif", maxWidth: 300, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
          {title || "Gantt Chart Generator"}
        </span>
        {phaseCount > 0 && <span style={{ background: dk ? "#0d2e2a" : "#e2f7f4", color: "#00685f", fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 20, fontFamily: "'Hanken Grotesk', sans-serif" }}>{phaseCount} phases</span>}
        {taskCount > 0 && <span style={{ background: dk ? "#1e1a2e" : "#ede9fe", color: "#7c3aed", fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 20, fontFamily: "'Hanken Grotesk', sans-serif" }} className="hidden sm:inline">{taskCount} tasks</span>}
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

export default function GanttChartsPage() {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [ganttData, setGanttData] = useState<GanttData | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerW, setContainerW] = useState(900);
  const { token } = useAuth();
  const { theme } = useTheme();
  const dark = theme === "dark";

  useEffect(() => {
    const saved = localStorage.getItem("dashboardAiPrompt");
    if (saved) { setPrompt(saved); localStorage.removeItem("dashboardAiPrompt"); }
  }, []);

  useEffect(() => {
    const obs = new ResizeObserver(([e]) => setContainerW(e.contentRect.width));
    if (containerRef.current) obs.observe(containerRef.current);
    return () => obs.disconnect();
  }, []);

  const handleGenerate = async () => {
    if (!prompt.trim() || loading) return;
    setLoading(true); setError(null);
    try {
      const vRes = await fetch(`${API_BASE}/api/gemini/validate-prompt`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ prompt, type: "Gantt chart" }),
      });
      const vData = await vRes.json();
      if (!vData.valid) {
        setError(`Invalid prompt: ${vData.reason || "Please describe a project or timeline."}`);
        setLoading(false);
        return;
      }

      const res = await fetch(`${API_BASE}/api/gemini/generate-gantt`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ prompt }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed");
      setGanttData(data);
      saveProject({ name: prompt.length > 50 ? prompt.substring(0, 50) + "…" : prompt, type: "Gantt Chart", route: "/gantt-charts", status: "Draft" });
    } catch (e: any) {
      setError(e.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const phaseCount = ganttData?.phases?.length || 0;
  const taskCount = ganttData?.phases?.reduce((n, p) => n + p.tasks.length, 0) || 0;

  return (
    <main style={{ height: "100vh", overflow: "hidden", display: "flex", flexDirection: "column" }}>
      <style>{SPIN}</style>
      <TopBar title={ganttData?.title || ""} phaseCount={phaseCount} taskCount={taskCount} />
      <AiPromptBar value={prompt} onChange={setPrompt} onGenerate={handleGenerate} loading={loading} error={error} />

      <div ref={containerRef} style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden", background: dark ? "#0f172a" : "#f9fafb" }}>
        {ganttData ? (
          <GanttChart data={ganttData} containerW={containerW} dark={dark} />
        ) : (
          <EmptyState loading={loading} />
        )}
      </div>

      <Footer />
    </main>
  );
}
