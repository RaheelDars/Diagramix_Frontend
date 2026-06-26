import { useLocation, useNavigate } from "react-router";
import imgLogo from "@/imports/DashboardDiagraMix/13d4591944a2711c4b73442fa1f3ab42b28ef907.png";
import { useAuth } from "@/features/auth/AuthContext";
import { useTheme } from "@/features/theme/ThemeContext";

// ─── SVG icon paths ───────────────────────────────────────────────────────────

const ICONS = {
  newDiagram: "M6 8H0V6H6V0H8V6H14V8H8V14H6V8V8",
  dashboard:  "M10 6V0H18V6H10V6M0 10V0H8V10H0V10M10 18V8H18V18H10V18M0 18V12H8V18H0V18M2 8H6V2H2V8V8M12 16H16V10H12V16V16M12 4H16V2H12V4V4M2 16H6V14H2V16V16",
  uml:        "M13 18V15H9V5H7V8H0V0H7V3H13V0H20V8H13V5H11V13H13V10H20V18H13V18M2 2V6M15 12V16M15 2V6M15 6H18V2H15V6M15 16H18V12H15V16M2 6H5V2H2V6",
  flowcharts: "M13 18V15H9V5H7V8H0V0H7V3H13V0H20V8H13V5H11V13H13V10H20V18H13V18M2 2V6M15 12V16M15 2V6M15 6H18V2H15V6M15 16H18V12H15V16M2 6H5V2H2V6",
  er:         "M9 18C6.48333 18 4.35417 17.6125 2.6125 16.8375C0.870833 16.0625 0 15.1167 0 14V4C0 2.9 0.879167 1.95833 2.6375 1.175C4.39583 0.391667 6.51667 0 9 0C11.4833 0 13.6042 0.391667 15.3625 1.175C17.1208 1.95833 18 2.9 18 4V14C18 15.1167 17.1292 16.0625 15.3875 16.8375C13.6458 17.6125 11.5167 18 9 18V18M9 6.025C10.4833 6.025 11.975 5.8125 13.475 5.3875C14.975 4.9625 15.8167 4.50833 16 4.025C15.8167 3.54167 14.9792 3.08333 13.4875 2.65C11.9958 2.21667 10.5 2 9 2C7.48333 2 5.99583 2.2125 4.5375 2.6375C3.07917 3.0625 2.23333 3.525 2 4.025C2.23333 4.525 3.07917 4.98333 4.5375 5.4C5.99583 5.81667 7.48333 6.025 9 6.025V6.025M9 11C9.7 11 10.375 10.9667 11.025 10.9C11.675 10.8333 12.2958 10.7375 12.8875 10.6125C13.4792 10.4875 14.0375 10.3333 14.5625 10.15C15.0875 9.96667 15.5667 9.75833 16 9.525V6.525C15.5667 6.75833 15.0875 6.96667 14.5625 7.15C14.0375 7.33333 13.4792 7.4875 12.8875 7.6125C12.2958 7.7375 11.675 7.83333 11.025 7.9C10.375 7.96667 9.7 8 9 8C8.3 8 7.61667 7.96667 6.95 7.9C6.28333 7.83333 5.65417 7.7375 5.0625 7.6125C4.47083 7.4875 3.91667 7.33333 3.4 7.15C2.88333 6.96667 2.41667 6.75833 2 6.525V9.525C2.41667 9.75833 2.88333 9.96667 3.4 10.15C3.91667 10.3333 4.47083 10.4875 5.0625 10.6125C5.65417 10.7375 6.28333 10.8333 6.95 10.9C7.61667 10.9667 8.3 11 9 11V11M9 16C9.76667 16 10.5458 15.9417 11.3375 15.825C12.1292 15.7083 12.8583 15.5542 13.525 15.3625C14.1917 15.1708 14.75 14.9542 15.2 14.7125C15.65 14.4708 15.9167 14.225 16 13.975V11.525C15.5667 11.7583 15.0875 11.9667 14.5625 12.15C14.0375 12.3333 13.4792 12.4875 12.8875 12.6125C12.2958 12.7375 11.675 12.8333 11.025 12.9C10.375 12.9667 9.7 13 9 13C8.3 13 7.61667 12.9667 6.95 12.9C6.28333 12.8333 5.65417 12.7375 5.0625 12.6125C4.47083 12.4875 3.91667 12.3333 3.4 12.15C2.88333 11.9667 2.41667 11.7583 2 11.525V14C2.08333 14.25 2.34583 14.4917 2.7875 14.725C3.22917 14.9583 3.78333 15.1708 4.45 15.3625C5.11667 15.5542 5.85 15.7083 6.65 15.825C7.45 15.9417 8.23333 16 9 16V16",
  gantt:      "M2 20C1.45 20 0.979167 19.8042 0.5875 19.4125C0.195833 19.0208 0 18.55 0 18V4C0 3.45 0.195833 2.97917 0.5875 2.5875C0.979167 2.19583 1.45 2 2 2H3V0H5V2H13V0H15V2H16C16.55 2 17.0208 2.19583 17.4125 2.5875C17.8042 2.97917 18 3.45 18 4V18C18 18.55 17.8042 19.0208 17.4125 19.4125C17.0208 19.8042 16.55 20 16 20H2V20M2 18H16V8H2V18M2 6H16V4H2V6",
  sequence:   "M5 16L0 11L5 6L6.4 7.425L3.825 10H11V12H3.825L6.4 14.575L5 16V16M15 10L13.6 8.575L16.175 6H9V4H16.175L13.6 1.425L15 0L20 5L15 10V10",
  settings:   "M7.3 20L6.9 16.8C6.68333 16.7167 6.47917 16.6167 6.2875 16.5C6.09583 16.3833 5.90833 16.2583 5.725 16.125L2.75 17.375L0 12.625L2.575 10.675C2.55833 10.5583 2.55 10.4458 2.55 10.3375C2.55 10.2292 2.55 10.1167 2.55 10C2.55 9.88333 2.55 9.77083 2.55 9.6625C2.55 9.55417 2.55833 9.44167 2.575 9.325L0 7.375L2.75 2.625L5.725 3.875C5.90833 3.74167 6.1 3.61667 6.3 3.5C6.5 3.38333 6.7 3.28333 6.9 3.2L7.3 0H12.8L13.2 3.2C13.4167 3.28333 13.6208 3.38333 13.8125 3.5C14.0042 3.61667 14.1917 3.74167 14.375 3.875L17.35 2.625L20.1 7.375L17.525 9.325C17.5417 9.44167 17.55 9.55417 17.55 9.6625C17.55 9.77083 17.55 9.88333 17.55 10C17.55 10.1167 17.55 10.2292 17.55 10.3375C17.55 10.4458 17.5333 10.5583 17.5 10.675L20.075 12.625L17.325 17.375L14.375 16.125C14.1917 16.2583 14 16.3833 13.8 16.5C13.6 16.6167 13.4 16.7167 13.2 16.8L12.8 20H7.3V20M10.1 13.5C11.0667 13.5 11.8917 13.1583 12.575 12.475C13.2583 11.7917 13.6 10.9667 13.6 10C13.6 9.03333 13.2583 8.20833 12.575 7.525C11.8917 6.84167 11.0667 6.5 10.1 6.5C9.11667 6.5 8.2875 6.84167 7.6125 7.525C6.9375 8.20833 6.6 9.03333 6.6 10C6.6 10.9667 6.9375 11.7917 7.6125 12.475C8.2875 13.1583 9.11667 13.5 10.1 13.5V13.5",
  support:    "M9.95 16C10.3 16 10.5958 15.8792 10.8375 15.6375C11.0792 15.3958 11.2 15.1 11.2 14.75C11.2 14.4 11.0792 14.1042 10.8375 13.8625C10.5958 13.6208 10.3 13.5 9.95 13.5C9.6 13.5 9.30417 13.6208 9.0625 13.8625C8.82083 14.1042 8.7 14.4 8.7 14.75C8.7 15.1 8.82083 15.3958 9.0625 15.6375C9.30417 15.8792 9.6 16 9.95 16V16M9.05 12.15H10.9C10.9 11.6 10.9625 11.1667 11.0875 10.85C11.2125 10.5333 11.5667 10.1 12.15 9.55C12.5833 9.11667 12.925 8.70417 13.175 8.3125C13.425 7.92083 13.55 7.45 13.55 6.9C13.55 5.96667 13.2083 5.25 12.525 4.75C11.8417 4.25 11.0333 4 10.1 4C9.15 4 8.37917 4.25 7.7875 4.75C7.19583 5.25 6.78333 5.85 6.55 6.55L8.2 7.2C8.28333 6.9 8.47083 6.575 8.7625 6.225C9.05417 5.875 9.5 5.7 10.1 5.7C10.6333 5.7 11.0333 5.84583 11.3 6.1375C11.5667 6.42917 11.7 6.75 11.7 7.1C11.7 7.43333 11.6 7.74583 11.4 8.0375C11.2 8.32917 10.95 8.6 10.65 8.85C9.91667 9.5 9.46667 9.99167 9.3 10.325C9.13333 10.6583 9.05 11.2667 9.05 12.15V12.15M10 20C8.61667 20 7.31667 19.7375 6.1 19.2125C4.88333 18.6875 3.825 17.975 2.925 17.075C2.025 16.175 1.3125 15.1167 0.7875 13.9C0.2625 12.6833 0 11.3833 0 10C0 8.61667 0.2625 7.31667 0.7875 6.1C1.3125 4.88333 2.025 3.825 2.925 2.925C3.825 2.025 4.88333 1.3125 6.1 0.7875C7.31667 0.2625 8.61667 0 10 0C11.3833 0 12.6833 0.2625 13.9 0.7875C15.1167 1.3125 16.175 2.025 17.075 2.925C17.975 3.825 18.6875 4.88333 19.2125 6.1C19.7375 7.31667 20 8.61667 20 10C20 11.3833 19.7375 12.6833 19.2125 13.9C18.6875 15.1167 17.975 16.175 17.075 17.075C16.175 17.975 15.1167 18.6875 13.9 19.2125C12.6833 19.7375 11.3833 20 10 20V20M10 18C12.2333 18 14.125 17.225 15.675 15.675C17.225 14.125 18 12.2333 18 10C18 7.76667 17.225 5.875 15.675 4.325C14.125 2.775 12.2333 2 10 2C7.76667 2 5.875 2.775 4.325 4.325C2.775 5.875 2 7.76667 2 10C2 12.2333 2.775 14.125 4.325 15.675C5.875 17.225 7.76667 18 10 18V18",
};

type NavItem = { label: string; route: string; icon: string; viewBox: string; w: number; h: number };

const NAV_ITEMS: NavItem[] = [
  { label: "Dashboard",     route: "/dashboard",     icon: ICONS.dashboard,  viewBox: "0 0 18 18", w: 18, h: 18 },
  { label: "UML Generator", route: "/uml-generator", icon: ICONS.uml,        viewBox: "0 0 20 18", w: 20, h: 18 },
  { label: "Flowcharts",    route: "/flowcharts",    icon: ICONS.flowcharts, viewBox: "0 0 20 18", w: 20, h: 18 },
  { label: "ER Diagrams",   route: "/er-diagrams",   icon: ICONS.er,         viewBox: "0 0 18 18", w: 18, h: 18 },
  { label: "Gantt Charts",  route: "/gantt-charts",  icon: ICONS.gantt,      viewBox: "0 0 18 20", w: 18, h: 20 },
  { label: "Sequence",      route: "/sequence",      icon: ICONS.sequence,   viewBox: "0 0 20 16", w: 20, h: 16 },
];

const BOTTOM_ITEMS: NavItem[] = [
  { label: "Settings", route: "/settings", icon: ICONS.settings, viewBox: "0 0 20.1 20", w: 20, h: 20 },
  { label: "Support",  route: "/support",  icon: ICONS.support,  viewBox: "0 0 20 20",   w: 20, h: 20 },
];

export default function AppSidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();
  const { theme } = useTheme();

  const dark = theme === "dark";
  const isActive = (route: string) => location.pathname === route;

  // ── Colors based on theme ────────────────────────────────────────────────
  const sidebarBg    = dark ? "#111827" : "#faf8ff";
  const borderColor  = dark ? "#2d3748" : "#bcc9c6";
  const activeBg     = dark ? "#1e293b" : "#f2f3ff";
  const hoverBg      = dark ? "#1a2535" : "#f2f3ff99";
  const textActive   = "#00685f";
  const textNormal   = dark ? "#cbd5e1" : "#3d4947";
  const iconNormal   = dark ? "#94a3b8" : "#3D4947";
  const subtextColor = dark ? "#64748b" : "#6d7a77";

  return (
    <aside
      className="flex flex-col h-screen items-start py-6 pl-4 pr-[17px] shrink-0 w-[216px] z-[2] transition-colors duration-200"
      style={{ background: sidebarBg, borderRight: `1px solid ${borderColor}` }}
    >
      {/* Brand */}
      <div
        className="flex items-center gap-3 px-2 w-full pb-8 cursor-pointer"
        onClick={() => navigate("/dashboard")}
      >
        <div
          className="rounded-md flex items-center justify-center overflow-clip size-10 shrink-0"
          style={{ background: dark ? "#1e293b" : "#ffffff" }}
        >
          <img src={imgLogo} alt="DiagraMix" className="size-full object-contain" />
        </div>
        <div className="flex flex-col">
          <span className="text-[#00685f] text-[18px] font-bold leading-6" style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}>
            DiagraMix
          </span>
          <span className="text-[12px] font-medium tracking-[0.24px]" style={{ fontFamily: "'JetBrains Mono', sans-serif", color: subtextColor }}>
            AI CASE Tool
          </span>
        </div>
      </div>

      {/* New Diagram Button */}
      <div className="w-full pb-8">
        <button
          onClick={() => navigate("/new-diagram")}
          className="bg-[#00685f] rounded-xl w-full flex items-center justify-center gap-2 px-4 py-3 shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1)] hover:bg-[#005a52] active:bg-[#004d47] transition-colors"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d={ICONS.newDiagram} fill="white" />
          </svg>
          <span className="text-white text-base font-normal leading-6" style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}>
            New Diagram
          </span>
        </button>
      </div>

      {/* Primary Nav */}
      <nav className="flex flex-col gap-1 w-full flex-1">
        {NAV_ITEMS.map((item) => {
          const active = isActive(item.route);
          return (
            <button
              key={item.route}
              onClick={() => navigate(item.route)}
              className="relative rounded-lg w-full flex items-center gap-3 pl-3 pr-[14px] py-[10px] transition-colors text-left"
              style={{ background: active ? activeBg : "transparent" }}
              onMouseEnter={(e) => { if (!active) e.currentTarget.style.background = hoverBg; }}
              onMouseLeave={(e) => { if (!active) e.currentTarget.style.background = "transparent"; }}
            >
              {active && (
                <span className="absolute right-0 top-0 bottom-0 w-0.5 bg-[#00685f] rounded-r-lg" />
              )}
              <svg width={item.w} height={item.h} viewBox={item.viewBox} fill="none" className="shrink-0">
                <path d={item.icon} fill={active ? "#00685F" : iconNormal} />
              </svg>
              <span
                className="text-base leading-6"
                style={{
                  fontFamily: "'Hanken Grotesk', sans-serif",
                  color: active ? textActive : textNormal,
                  fontWeight: active ? 700 : 400,
                }}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Bottom Nav */}
      <div className="w-full" style={{ borderTop: `1px solid ${borderColor}` }}>
        <div className="flex flex-col gap-1 pt-6">
          {BOTTOM_ITEMS.map((item) => {
            const active = isActive(item.route);
            return (
              <button
                key={item.route}
                onClick={() => navigate(item.route)}
                className="relative rounded-lg w-full flex items-center gap-3 px-3 py-[10px] transition-colors text-left"
                style={{ background: active ? activeBg : "transparent" }}
                onMouseEnter={(e) => { if (!active) e.currentTarget.style.background = hoverBg; }}
                onMouseLeave={(e) => { if (!active) e.currentTarget.style.background = "transparent"; }}
              >
                {active && (
                  <span className="absolute right-0 top-0 bottom-0 w-0.5 bg-[#00685f] rounded-r-lg" />
                )}
                <svg width={item.w} height={item.h} viewBox={item.viewBox} fill="none" className="shrink-0">
                  <path d={item.icon} fill={active ? "#00685F" : iconNormal} />
                </svg>
                <span
                  className="text-base font-normal leading-6"
                  style={{ fontFamily: "'Hanken Grotesk', sans-serif", color: active ? textActive : textNormal }}
                >
                  {item.label}
                </span>
              </button>
            );
          })}

          {/* Logout */}
          <button
            onClick={logout}
            className="relative rounded-lg w-full flex items-center gap-3 px-3 py-[10px] transition-colors text-left mt-2"
            style={{ color: "#ef4444" }}
            onMouseEnter={(e) => { e.currentTarget.style.background = dark ? "#2d1515" : "#fef2f2"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            <span className="text-base font-normal leading-6" style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}>
              Logout
            </span>
          </button>
        </div>
      </div>
    </aside>
  );
}
