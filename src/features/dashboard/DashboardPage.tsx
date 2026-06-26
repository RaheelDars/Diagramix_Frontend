import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router";
import svgPaths from "@/imports/DashboardDiagraMix/svg-cf9mndjtro";
import { useAuth } from "@/features/auth/AuthContext";
import { getProjects, deleteProject, updateProjectStatus, type SavedProject } from "@/lib/projectStore";

// ─── Detect diagram type from AI prompt ──────────────────────────────────────

function detectDiagramType(prompt: string): { route: string; type: string } {
  const p = prompt.toLowerCase();
  if (p.includes("sequence") || p.includes("interaction") || p.includes("message flow") || p.includes("call flow")) return { route: "/sequence", type: "Sequence" };
  if (p.includes("flowchart") || p.includes("flow chart") || p.includes("process") || p.includes("workflow") || p.includes("decision")) return { route: "/flowcharts", type: "Flowchart" };
  if (p.includes("er diagram") || p.includes("database") || p.includes("schema") || p.includes("entity") || p.includes("table") || p.includes("sql") || p.includes("db ")) return { route: "/er-diagrams", type: "ER Diagram" };
  if (p.includes("gantt") || p.includes("timeline") || p.includes("schedule") || p.includes("sprint") || p.includes("project plan")) return { route: "/gantt-charts", type: "Gantt Chart" };
  return { route: "/uml-generator", type: "UML" };
}

// ─── Type badge colors ────────────────────────────────────────────────────────

const TYPE_META: Record<string, { bg: string; text: string; color: string }> = {
  UML:          { bg: "#62fae3", text: "#007165", color: "#00685f" },
  Flowchart:    { bg: "#bfdbfe", text: "#1d4ed8", color: "#0369a1" },
  "ER Diagram": { bg: "#ddd6fe", text: "#6d28d9", color: "#7c3aed" },
  "Gantt Chart":{ bg: "#fde68a", text: "#92400e", color: "#b45309" },
  Sequence:     { bg: "#fecaca", text: "#991b1b", color: "#dc2626" },
};

const DIAGRAM_TYPES = [
  { label: "UML Class",   desc: "Classes, relationships, attributes", route: "/uml-generator",  type: "UML" },
  { label: "Flowchart",   desc: "Process flows and decision trees",   route: "/flowcharts",      type: "Flowchart" },
  { label: "ER Diagram",  desc: "Database schemas and entities",       route: "/er-diagrams",    type: "ER Diagram" },
  { label: "Gantt Chart", desc: "Project timelines and phases",        route: "/gantt-charts",   type: "Gantt Chart" },
  { label: "Sequence",    desc: "Actor interactions over time",        route: "/sequence",        type: "Sequence" },
];

// ─── New Project Modal ────────────────────────────────────────────────────────

function NewProjectModal({ onClose }: { onClose: () => void }) {
  const navigate = useNavigate();
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center" onClick={onClose}>
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" />
      <div
        className="relative bg-white rounded-2xl shadow-2xl p-8 w-[520px] max-w-[95vw] z-10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-[#131b2e] text-xl font-bold" style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}>
            New Project
          </h2>
          <button onClick={onClose} className="size-8 rounded-lg hover:bg-[#f2f3ff] flex items-center justify-center text-[#6d7a77] text-lg font-bold">✕</button>
        </div>
        <p className="text-[#6d7a77] text-sm mb-6" style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}>
          Choose a diagram type to start
        </p>
        <div className="grid grid-cols-2 gap-3">
          {DIAGRAM_TYPES.map((t) => {
            const meta = TYPE_META[t.type] || TYPE_META["UML"];
            return (
              <button
                key={t.route}
                onClick={() => { navigate(t.route); onClose(); }}
                className="flex flex-col items-start gap-1 p-4 rounded-xl border-2 border-[#bcc9c6] hover:shadow-md transition-all text-left"
                style={{}}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = meta.color)}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = "#bcc9c6")}
              >
                <div className="size-10 rounded-lg flex items-center justify-center mb-1" style={{ background: meta.bg }}>
                  <span style={{ color: meta.text, fontSize: 18, fontWeight: 800 }}>◈</span>
                </div>
                <span className="text-[#131b2e] text-sm font-bold" style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}>{t.label}</span>
                <span className="text-[#6d7a77] text-xs" style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}>{t.desc}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ─── Dynamic Project Card ─────────────────────────────────────────────────────

function ProjectCard({ project, onClick }: { project: SavedProject; onClick: () => void }) {
  const meta = TYPE_META[project.type] || TYPE_META["UML"];
  const initials = project.name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || "")
    .join("");

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-2xl border border-[#bcc9c6] flex flex-col cursor-pointer hover:shadow-md transition-shadow overflow-hidden"
    >
      {/* Thumbnail placeholder */}
      <div className="h-[160px] w-full flex items-center justify-center relative shrink-0" style={{ background: meta.bg + "55" }}>
        <span style={{ fontSize: 56, color: meta.color, opacity: 0.3, fontWeight: 900 }}>◈</span>
        <div className="absolute inset-0 bg-gradient-to-t from-white/60 to-transparent" />
        <div className="absolute bottom-3 left-4">
          <span
            className="text-[10px] font-bold tracking-[0.5px] uppercase px-2 py-1 rounded"
            style={{ background: meta.bg, color: meta.text, fontFamily: "'Hanken Grotesk', sans-serif" }}
          >
            {project.type}
          </span>
        </div>
        <div className="absolute top-3 right-3">
          <span
            className="text-[10px] font-medium px-2 py-1 rounded-full"
            style={{
              background: project.status === "Finalized" ? "#d1fae5" : "#fef3c7",
              color: project.status === "Finalized" ? "#065f46" : "#92400e",
              fontFamily: "'Hanken Grotesk', sans-serif",
            }}
          >
            {project.status}
          </span>
        </div>
      </div>
      {/* Info */}
      <div className="flex flex-col gap-1 p-4">
        <span className="text-[#131b2e] text-base font-bold leading-6 truncate" style={{ fontFamily: "'Hanken Grotesk', sans-serif" }} title={project.name}>
          {project.name}
        </span>
        <span className="text-[#6d7a77] text-xs leading-4" style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}>
          Modified {project.modified}
        </span>
        <div className="flex items-center gap-2 pt-3">
          <div className="size-6 rounded-full flex items-center justify-center border-2 border-[#faf8ff]" style={{ background: meta.color }}>
            <span className="text-white text-[8px] font-bold" style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}>{initials}</span>
          </div>
          <span className="text-[#6d7a77] text-[10px]" style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}>
            {project.type} Diagram
          </span>
        </div>
      </div>
    </div>
  );
}

function ProjectCardNew({ onClick }: { onClick: () => void }) {
  return (
    <div
      onClick={onClick}
      className="bg-[#f2f3ff] rounded-2xl flex flex-col items-center justify-center cursor-pointer hover:bg-[#eaedff] transition-colors"
      style={{ border: "2px dashed #bcc9c6", minHeight: 278 }}
    >
      <div className="flex flex-col items-center justify-center px-8 py-12">
        <div className="bg-white rounded-full size-12 flex items-center justify-center mb-4 shadow-sm">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d={svgPaths.p2bb32400} fill="#6D7A77" />
          </svg>
        </div>
        <span className="text-[#3d4947] text-base font-bold leading-6 text-center" style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}>
          Create New Project
        </span>
        <span className="text-[#6d7a77] text-xs leading-4 text-center mt-1" style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}>
          Choose a diagram type
        </span>
      </div>
    </div>
  );
}

// ─── Action Menu ──────────────────────────────────────────────────────────────

function ActionMenu({ row, onDelete, onStatusChange }: { row: SavedProject; onDelete: (id: string) => void; onStatusChange: (id: string, s: "Finalized" | "Draft") => void }) {
  const [open, setOpen] = useState(false);
  const [menuPos, setMenuPos] = useState({ top: 0, right: 0 });
  const navigate = useNavigate();
  const btnRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const h = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node) &&
          btnRef.current && !btnRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, [open]);

  function handleToggle(e: React.MouseEvent) {
    e.stopPropagation();
    if (!open && btnRef.current) {
      const rect = btnRef.current.getBoundingClientRect();
      setMenuPos({ top: rect.bottom + 4, right: window.innerWidth - rect.right });
    }
    setOpen(v => !v);
  }

  function handleExport() {
    const blob = new Blob([JSON.stringify({ name: row.name, type: row.type, status: row.status, modified: row.modified }, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${row.name.replace(/[^a-z0-9]/gi, "_")}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setOpen(false);
  }

  const otherStatus = row.status === "Finalized" ? "Draft" : "Finalized";

  return (
    <>
      <button
        ref={btnRef}
        onClick={handleToggle}
        className="flex items-center justify-center size-8 rounded-lg hover:bg-[#eaedff] transition-colors"
      >
        <svg width="4" height="16" viewBox="0 0 4 16" fill="none">
          <path d={svgPaths.p3caf0c80} fill="#6D7A77" />
        </svg>
      </button>
      {open && createPortal(
        <div
          ref={menuRef}
          style={{ position: "fixed", top: menuPos.top, right: menuPos.right, zIndex: 9999 }}
          className="bg-white rounded-xl shadow-2xl border border-[#bcc9c6] w-48 py-1 overflow-hidden"
          onClick={e => e.stopPropagation()}
        >
          <button onClick={() => { navigate(row.route); setOpen(false); }} className="w-full text-left px-4 py-2.5 text-sm text-[#131b2e] hover:bg-[#f2f3ff] transition-colors" style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}>Open</button>
          <button onClick={handleExport} className="w-full text-left px-4 py-2.5 text-sm text-[#131b2e] hover:bg-[#f2f3ff] transition-colors" style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}>Export as JSON</button>
          <button onClick={() => { onStatusChange(row.id, otherStatus); setOpen(false); }} className="w-full text-left px-4 py-2.5 text-sm text-[#131b2e] hover:bg-[#f2f3ff] transition-colors" style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}>
            Mark as {otherStatus}
          </button>
          <div className="my-1 border-t border-[#e5e7eb]" />
          <button onClick={() => { onDelete(row.id); setOpen(false); }} className="w-full text-left px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors" style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}>Delete</button>
        </div>,
        document.body
      )}
    </>
  );
}

// ─── Top Bar ─────────────────────────────────────────────────────────────────

function TopBar({ searchValue, onSearchChange }: { searchValue: string; onSearchChange: (v: string) => void }) {
  const { user } = useAuth();
  return (
    <header className="bg-white absolute left-0 right-0 top-0 h-[62.75px] flex items-center justify-between px-6 z-10" style={{ borderBottom: "1px solid #bcc9c6" }}>
      <div className="relative max-w-[448px] flex-1">
        <input
          type="text"
          placeholder="Search projects and diagrams..."
          value={searchValue}
          onChange={(e) => onSearchChange(e.target.value)}
          className="bg-[#eaedff] rounded-full w-full pl-10 pr-4 py-[10px] text-sm text-[#131b2e] placeholder:text-[#6b7280] outline-none border border-[#bcc9c6] focus:border-[#00685f] focus:ring-2 focus:ring-[#00685f]/20 transition-all"
          style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}
        />
        <div className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d={svgPaths.p8a35e00} fill="#6D7A77" /></svg>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <button className="flex items-center justify-center rounded-full size-10 hover:bg-[#f2f3ff] transition-colors">
          <svg width="16" height="20" viewBox="0 0 16 20" fill="none"><path d={svgPaths.p164b49c0} fill="#3D4947" /></svg>
        </button>
        <button className="flex items-center justify-center rounded-full size-10 hover:bg-[#f2f3ff] transition-colors">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d={svgPaths.p22876fc0} fill="#3D4947" /></svg>
        </button>
        <div className="bg-[#bcc9c6] w-px h-8" />
        <div className="flex items-center gap-3">
          <div className="flex flex-col items-end max-w-[150px]">
            <span className="text-[#131b2e] text-sm font-bold leading-5 text-right truncate w-full" style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}>{user?.name || "User"}</span>
            <span className="text-[#6d7a77] text-[10px] font-medium tracking-[0.24px] text-right truncate w-full" style={{ fontFamily: "'JetBrains Mono', sans-serif" }}>{user?.email || "Workspace"}</span>
          </div>
          <div className="relative rounded-full size-10 shrink-0 bg-[#e2f7f4] flex items-center justify-center border border-[#bcc9c6]">
            <span className="text-[#00685f] text-sm font-bold uppercase">{(user?.name || "U").substring(0, 2)}</span>
          </div>
        </div>
      </div>
    </header>
  );
}

// ─── AI Bar ───────────────────────────────────────────────────────────────────

function AiBar({ value, onChange, onGenerate, loading }: { value: string; onChange: (v: string) => void; onGenerate: () => void; loading: boolean }) {
  return (
    <div className="flex justify-center w-full mb-8">
      <div
        className="backdrop-blur-[4px] bg-[rgba(255,255,255,0.85)] rounded-2xl flex items-center gap-3 p-[9px] shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)] w-full max-w-[768px]"
        style={{ border: "1px solid rgba(255,255,255,1)" }}
      >
        <div className="bg-white flex-1 rounded-xl border border-[#bcc9c6] flex items-center px-[17px] py-[13px] gap-3">
          <svg width="34" height="22" viewBox="0 0 34 22" fill="none" className="shrink-0">
            <path d={svgPaths.p11c2d500} fill="#00685F" />
          </svg>
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter" && !loading) onGenerate(); }}
            placeholder="Describe the diagram you want (e.g. 'E-commerce database schema')"
            className="flex-1 text-sm text-[#131b2e] placeholder:text-[#6d7a77] outline-none bg-transparent"
            style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}
          />
        </div>
        <button
          onClick={onGenerate}
          disabled={loading || !value.trim()}
          className="bg-[#00685f] rounded-xl flex items-center gap-2 px-6 py-3 hover:bg-[#005a52] transition-colors shrink-0 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span className="text-white text-base font-bold leading-6" style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}>
            {loading ? "Detecting..." : "Generate"}
          </span>
          {!loading && (
            <svg width="16" height="20" viewBox="0 0 16 20" fill="none"><path d={svgPaths.p12df5c00} fill="white" /></svg>
          )}
        </button>
      </div>
    </div>
  );
}

// ─── Stats Bar ────────────────────────────────────────────────────────────────

function StatsBar({ total, finalized, draft }: { total: number; finalized: number; draft: number }) {
  return (
    <div className="grid grid-cols-3 gap-4">
      {[
        { label: "Total Diagrams", value: total, bg: "#e2f7f4", color: "#00685f" },
        { label: "Finalized",       value: finalized, bg: "#d1fae5", color: "#065f46" },
        { label: "Drafts",          value: draft,     bg: "#fef3c7", color: "#92400e" },
      ].map((s) => (
        <div key={s.label} className="bg-white rounded-2xl border border-[#bcc9c6] px-6 py-4 flex items-center gap-4">
          <div className="size-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: s.bg }}>
            <span className="text-base font-bold" style={{ color: s.color }}>{s.value}</span>
          </div>
          <span className="text-[#3d4947] text-sm font-medium" style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}>{s.label}</span>
        </div>
      ))}
    </div>
  );
}

// ─── Diagrams Table ───────────────────────────────────────────────────────────

function DiagramsTable({ rows, onDelete, onStatusChange }: { rows: SavedProject[]; onDelete: (id: string) => void; onStatusChange: (id: string, s: "Finalized" | "Draft") => void }) {
  const navigate = useNavigate();
  return (
    <div className="rounded-2xl border border-[#bcc9c6] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] w-full overflow-x-auto">
      <div className="min-w-[620px]">
        {/* Header */}
        <div className="bg-[#eaedff] border-b border-[#bcc9c6] flex items-center rounded-t-2xl">
          <div className="flex-[2] min-w-[180px] px-6 py-4"><span className="text-[#3d4947] text-[12px] font-bold tracking-[1.2px] uppercase" style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}>NAME</span></div>
          <div className="w-[140px] shrink-0 px-4 py-4"><span className="text-[#3d4947] text-[12px] font-bold tracking-[1.2px] uppercase" style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}>TYPE</span></div>
          <div className="w-[110px] shrink-0 px-4 py-4"><span className="text-[#3d4947] text-[12px] font-bold tracking-[1.2px] uppercase" style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}>STATUS</span></div>
          <div className="w-[140px] shrink-0 px-4 py-4"><span className="text-[#3d4947] text-[12px] font-bold tracking-[1.2px] uppercase" style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}>MODIFIED</span></div>
          <div className="w-[56px] shrink-0" />
        </div>

        {rows.length === 0 && (
          <div className="bg-white flex flex-col items-center justify-center py-16 gap-2 text-[#6d7a77] rounded-b-2xl">
            <span className="text-4xl">🗂️</span>
            <span className="text-sm font-medium" style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}>No diagrams yet — generate one above!</span>
          </div>
        )}

        {rows.map((row, i) => {
          const statusColor = row.status === "Finalized" ? "#008378" : "#fbbf24";
          const isLast = i === rows.length - 1;
          return (
            <div
              key={row.id}
              className="bg-white flex items-center hover:bg-[#faf8ff] transition-colors cursor-pointer"
              style={{
                borderTop: i > 0 ? "1px solid #e5e7eb" : undefined,
                borderRadius: isLast ? "0 0 16px 16px" : undefined,
              }}
              onClick={() => navigate(row.route)}
            >
              <div className="flex-[2] min-w-[180px] flex items-center gap-3 px-6 py-4">
                <svg width="14" height="18" viewBox="0 0 16 20" fill="none" className="shrink-0"><path d={svgPaths.pc679c40} fill="#00685F" /></svg>
                <span className="text-[#131b2e] text-sm font-semibold truncate" style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}>{row.name}</span>
              </div>
              <div className="w-[140px] shrink-0 px-4 py-4">
                <span className="text-[#3d4947] text-sm" style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}>{row.type}</span>
              </div>
              <div className="w-[110px] shrink-0 flex items-center gap-2 px-4 py-4">
                <div className="size-2 rounded-full shrink-0" style={{ backgroundColor: statusColor }} />
                <span className="text-xs font-medium whitespace-nowrap" style={{ fontFamily: "'Hanken Grotesk', sans-serif", color: row.status === "Finalized" ? "#00685f" : "#3d4947" }}>{row.status}</span>
              </div>
              <div className="w-[140px] shrink-0 px-4 py-4">
                <span className="text-[#3d4947] text-xs whitespace-nowrap" style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}>{row.modified}</span>
              </div>
              <div className="w-[56px] shrink-0 flex items-center justify-center py-4" onClick={e => e.stopPropagation()}>
                <ActionMenu row={row} onDelete={onDelete} onStatusChange={onStatusChange} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="absolute left-0 right-0 bottom-0 bg-[#f2f3ff] flex items-center justify-between px-6 py-2" style={{ borderTop: "1px solid #bcc9c6" }}>
      <div className="flex items-center gap-4">
        <span className="text-[#006b5f] text-[12px] font-medium tracking-[0.24px]" style={{ fontFamily: "'JetBrains Mono', sans-serif" }}>DiagraMix AI</span>
        <span className="text-[#3d4947] text-[12px] font-medium tracking-[0.24px]" style={{ fontFamily: "'JetBrains Mono', sans-serif" }}>© 2024 DiagraMix AI. Engine: v2.4.0</span>
      </div>
      <div className="flex items-center gap-6">
        {["Documentation", "Privacy Policy"].map((label) => (
          <a key={label} href="#" className="text-[#3d4947] text-[12px] font-medium tracking-[0.24px] hover:text-[#00685f] transition-colors" style={{ fontFamily: "'JetBrains Mono', sans-serif" }}>{label}</a>
        ))}
        <div className="flex items-center gap-1">
          <div className="size-[6px] rounded-full bg-[#22c55e]" />
          <span className="text-[#3d4947] text-[12px] font-medium tracking-[0.24px]" style={{ fontFamily: "'JetBrains Mono', sans-serif" }}>System Online</span>
        </div>
      </div>
    </footer>
  );
}

// ─── Dashboard Page ───────────────────────────────────────────────────────────

export default function DashboardPage() {
  const navigate = useNavigate();
  const [searchValue, setSearchValue] = useState("");
  const [aiPrompt, setAiPrompt] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [showNewProject, setShowNewProject] = useState(false);
  const [projects, setProjects] = useState<SavedProject[]>(() => getProjects());

  // Refresh projects when coming back to dashboard
  useEffect(() => {
    const refresh = () => setProjects(getProjects());
    window.addEventListener("focus", refresh);
    return () => window.removeEventListener("focus", refresh);
  }, []);

  const finalized = projects.filter((p) => p.status === "Finalized").length;
  const draft = projects.filter((p) => p.status === "Draft").length;

  const q = searchValue.toLowerCase();
  const filtered = projects.filter((p) => p.name.toLowerCase().includes(q) || p.type.toLowerCase().includes(q));

  // Recent 2 for cards (all projects, newest first — already ordered by saveProject)
  const recentCards = projects.slice(0, 2);

  function handleAiGenerate() {
    if (!aiPrompt.trim()) return;
    setAiLoading(true);
    const { route } = detectDiagramType(aiPrompt);
    localStorage.setItem("dashboardAiPrompt", aiPrompt);
    setTimeout(() => { setAiLoading(false); navigate(route); }, 400);
  }

  function handleDelete(id: string) {
    deleteProject(id);
    setProjects(getProjects());
  }

  function handleStatusChange(id: string, status: "Finalized" | "Draft") {
    updateProjectStatus(id, status);
    setProjects(getProjects());
  }

  return (
    <>
      {showNewProject && <NewProjectModal onClose={() => setShowNewProject(false)} />}
      <main className="flex-1 relative min-h-screen overflow-clip">
        <div
          className="absolute inset-0 opacity-30 pointer-events-none"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 1000 928.25' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(70.711 0 0 65.637 500 464.13)'><stop stop-color='rgba(188,201,198,1)' offset='0.029463'/><stop stop-color='rgba(188,201,198,0)' offset='0.029463'/></radialGradient></defs></svg>\")",
          }}
        />

        <TopBar searchValue={searchValue} onSearchChange={setSearchValue} />

        <div className="absolute inset-[62.75px_0_33px_0] overflow-y-auto">
          <div className="flex flex-col gap-10 p-6 pb-20">

            {/* AI Bar */}
            <AiBar value={aiPrompt} onChange={setAiPrompt} onGenerate={handleAiGenerate} loading={aiLoading} />

            {/* Stats */}
            <StatsBar total={projects.length} finalized={finalized} draft={draft} />

            {/* Recent Projects */}
            <section className="flex flex-col gap-6 w-full">
              <div className="flex items-end justify-between w-full">
                <div className="flex flex-col">
                  <h2 className="text-[#131b2e] text-[32px] font-semibold tracking-[-0.32px] leading-10" style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}>Recent Projects</h2>
                  <p className="text-[#3d4947] text-base font-normal leading-6" style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}>Continue where you left off</p>
                </div>
                <button onClick={() => setShowNewProject(true)} className="flex items-center gap-1 hover:opacity-70 transition-opacity">
                  <span className="text-[#00685f] text-base font-bold leading-6" style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}>New Project</span>
                  <svg width="9.333" height="9.333" viewBox="0 0 9.33333 9.33333" fill="none"><path d={svgPaths.pce77c00} fill="#00685F" /></svg>
                </button>
              </div>

              {recentCards.length === 0 ? (
                /* No projects yet — show empty state + create card */
                <div className="grid grid-cols-3 gap-6 w-full" style={{ gridTemplateRows: "278px" }}>
                  <ProjectCardNew onClick={() => setShowNewProject(true)} />
                  <div className="col-span-2 rounded-2xl border-2 border-dashed border-[#bcc9c6] flex items-center justify-center">
                    <div className="flex flex-col items-center gap-2 text-[#6d7a77]">
                      <span className="text-5xl">📊</span>
                      <span className="text-sm font-medium" style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}>Your generated diagrams will appear here</span>
                    </div>
                  </div>
                </div>
              ) : recentCards.length === 1 ? (
                <div className="grid grid-cols-3 gap-6 w-full" style={{ gridTemplateRows: "278px" }}>
                  <ProjectCard project={recentCards[0]} onClick={() => navigate(recentCards[0].route)} />
                  <ProjectCardNew onClick={() => setShowNewProject(true)} />
                </div>
              ) : (
                <div className="grid grid-cols-3 gap-6 w-full" style={{ gridTemplateRows: "278px" }}>
                  <ProjectCard project={recentCards[0]} onClick={() => navigate(recentCards[0].route)} />
                  <ProjectCard project={recentCards[1]} onClick={() => navigate(recentCards[1].route)} />
                  <ProjectCardNew onClick={() => setShowNewProject(true)} />
                </div>
              )}
            </section>

            {/* Saved Diagrams */}
            <section className="flex flex-col gap-6 w-full">
              <div className="flex items-center gap-2 w-full">
                <h2 className="text-[#131b2e] text-[32px] font-semibold tracking-[-0.32px] leading-10" style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}>Saved Diagrams</h2>
                <span className="bg-[#e2e7ff] text-[#00685f] text-[12px] font-bold px-2 py-[2px] rounded-full" style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}>
                  {projects.length} Total
                </span>
              </div>
              <DiagramsTable rows={filtered} onDelete={handleDelete} onStatusChange={handleStatusChange} />
            </section>

          </div>
        </div>

        <Footer />
      </main>
    </>
  );
}
