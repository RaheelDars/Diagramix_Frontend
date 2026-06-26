import { useState } from "react";
import { useTheme } from "@/features/theme/ThemeContext";

const FAQS = [
  {
    q: "How do I generate a diagram?",
    a: "Type a description in the AI prompt bar on any diagram page (e.g. User login flow with JWT auth) and click Generate. DiagraMix will build the diagram automatically.",
  },
  {
    q: "What types of diagrams are supported?",
    a: "DiagraMix supports UML Class Diagrams, Flowcharts, ER Diagrams, Gantt Charts, and Sequence Diagrams with more coming soon.",
  },
  {
    q: "Why is my prompt not generating anything?",
    a: "Make sure your prompt is relevant to the diagram type you selected. Vague or off-topic prompts are flagged by the AI validator. Try being more specific, e.g. E-commerce database with users, products, and orders tables.",
  },
  {
    q: "How do I save and access my diagrams later?",
    a: "Every successful generation is automatically saved as a Draft project. You can view, open, and manage all your diagrams from the Dashboard.",
  },
  {
    q: "How do I export a diagram?",
    a: "Open any project from the Dashboard, then use the Export button in the top toolbar. Diagrams can be exported as JSON.",
  },
  {
    q: "How do I change my password?",
    a: "Go to Settings then Change Password. Enter your current password and a new one. The change is saved to your account immediately.",
  },
  {
    q: "Does dark mode apply everywhere?",
    a: "Yes. Toggle dark mode in Settings > Appearance. It applies to all pages including diagrams, dashboard, and auth pages.",
  },
  {
    q: "What AI model powers the diagram generation?",
    a: "DiagraMix uses Llama 3.3 70B via the Groq inference engine, giving you fast and accurate diagram outputs.",
  },
];

const RESOURCES = [
  { icon: "📄", label: "Documentation", desc: "Full guide on all diagram types and features", href: "#" },
  { icon: "🎬", label: "Video Tutorials", desc: "Step-by-step walkthroughs for getting started", href: "#" },
  { icon: "🐛", label: "Report a Bug", desc: "Found an issue? Let us know and we will fix it fast", href: "#" },
  { icon: "💡", label: "Feature Requests", desc: "Suggest new diagram types or improvements", href: "#" },
];

function FaqItem({ q, a, dark }: { q: string; a: string; dark: boolean }) {
  const [open, setOpen] = useState(false);
  const borderColor = dark ? "#2d3748" : "#e5e7eb";
  const textColor = dark ? "#f1f5f9" : "#131b2e";
  const subColor = dark ? "#94a3b8" : "#6d7a77";
  const hoverBg = dark ? "#1e293b" : "#f9fafb";

  return (
    <div
      className="rounded-xl overflow-hidden cursor-pointer"
      style={{ border: `1px solid ${borderColor}`, background: open ? hoverBg : "transparent" }}
      onClick={() => setOpen(v => !v)}
    >
      <div className="flex items-center justify-between px-5 py-4 gap-4">
        <span className="text-sm font-medium" style={{ fontFamily: "Hanken Grotesk, sans-serif", color: textColor }}>
          {q}
        </span>
        <svg
          className="shrink-0"
          style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.2s" }}
          width="16" height="16" viewBox="0 0 24 24" fill="none"
        >
          <path d="M6 9l6 6 6-6" stroke={dark ? "#94a3b8" : "#6d7a77"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      {open && (
        <div className="px-5 pb-4">
          <p className="text-sm leading-relaxed" style={{ fontFamily: "Hanken Grotesk, sans-serif", color: subColor }}>
            {a}
          </p>
        </div>
      )}
    </div>
  );
}

export default function SupportPage() {
  const { theme } = useTheme();
  const dark = theme === "dark";

  const pageBg = dark ? "#0f172a" : "#faf8ff";
  const cardBg = dark ? "#1e2533" : "#ffffff";
  const cardBorder = dark ? "#2d3748" : "#e5e7eb";
  const headingColor = dark ? "#f1f5f9" : "#131b2e";
  const subColor = dark ? "#94a3b8" : "#6d7a77";
  const accentBg = dark ? "rgba(0,104,95,0.12)" : "rgba(0,104,95,0.06)";
  const accentBorder = dark ? "rgba(0,104,95,0.3)" : "rgba(0,104,95,0.2)";

  return (
    <main
      className="flex-1 w-full h-full overflow-y-auto"
      style={{ background: pageBg, fontFamily: "Hanken Grotesk, sans-serif" }}
    >
      <div className="max-w-3xl mx-auto px-6 py-10 flex flex-col gap-10">

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
            style={{ background: accentBg, border: `1px solid ${accentBorder}` }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="#00685f" strokeWidth="2"/>
              <path d="M12 16v-4M12 8h.01" stroke="#00685f" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </div>
          <div>
            <h1 className="text-2xl font-semibold tracking-tight" style={{ color: headingColor }}>
              Support Center
            </h1>
            <p className="text-sm" style={{ color: subColor }}>
              Get help, find answers, and reach the DiagraMix team
            </p>
          </div>
        </div>

        <div className="rounded-xl px-5 py-3 flex items-center gap-3"
          style={{ background: accentBg, border: `1px solid ${accentBorder}` }}>
          <div className="relative size-2 shrink-0">
            <div className="absolute inset-0 bg-[#00685f] opacity-75 rounded-full animate-ping" />
            <div className="bg-[#00685f] rounded-full size-2" />
          </div>
          <p className="text-sm font-medium" style={{ color: "#00685f", fontFamily: "JetBrains Mono, monospace" }}>
            All systems operational — Engine v2.4.0 running normally
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-base font-semibold" style={{ color: headingColor }}>Quick Resources</h2>
          <div className="grid grid-cols-2 gap-3">
            {RESOURCES.map(({ icon, label, desc, href }) => (
              <a key={label} href={href}
                className="rounded-xl p-4 flex flex-col gap-1.5"
                style={{ background: cardBg, border: `1px solid ${cardBorder}`, textDecoration: "none" }}>
                <span className="text-xl">{icon}</span>
                <span className="text-sm font-semibold" style={{ color: headingColor }}>{label}</span>
                <span className="text-xs leading-relaxed" style={{ color: subColor }}>{desc}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-base font-semibold" style={{ color: headingColor }}>Frequently Asked Questions</h2>
          <div className="flex flex-col gap-2">
            {FAQS.map((item) => (
              <FaqItem key={item.q} q={item.q} a={item.a} dark={dark} />
            ))}
          </div>
        </div>

        <div className="rounded-xl p-6 flex flex-col gap-4"
          style={{ background: cardBg, border: `1px solid ${cardBorder}` }}>
          <div>
            <h2 className="text-base font-semibold" style={{ color: headingColor }}>Still need help?</h2>
            <p className="text-sm mt-0.5" style={{ color: subColor }}>
              Our team typically responds within 24 hours on business days.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <a href="mailto:support@diagramix.ai"
              className="flex items-center gap-3 rounded-lg px-4 py-3"
              style={{ background: accentBg, border: `1px solid ${accentBorder}`, textDecoration: "none" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"
                  stroke="#00685f" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <polyline points="22,6 12,13 2,6"
                  stroke="#00685f" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <div>
                <p className="text-xs font-medium" style={{ color: subColor, fontFamily: "JetBrains Mono, monospace" }}>EMAIL SUPPORT</p>
                <p className="text-sm font-medium" style={{ color: "#00685f" }}>support@diagramix.ai</p>
              </div>
            </a>
            <a href="#"
              className="flex items-center gap-3 rounded-lg px-4 py-3"
              style={{ background: dark ? "#111827" : "#f9fafb", border: `1px solid ${cardBorder}`, textDecoration: "none" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill={dark ? "#94a3b8" : "#6d7a77"}>
                <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.866-.013-1.7-2.782.604-3.369-1.34-3.369-1.34-.454-1.155-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.532 1.03 1.532 1.03.891 1.529 2.341 1.087 2.912.832.091-.647.349-1.087.635-1.337-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.03-2.682-.103-.254-.447-1.27.098-2.646 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.376.202 2.394.1 2.646.64.698 1.026 1.591 1.026 2.682 0 3.841-2.337 4.687-4.565 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.741 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
              </svg>
              <div>
                <p className="text-xs font-medium" style={{ color: subColor, fontFamily: "JetBrains Mono, monospace" }}>GITHUB ISSUES</p>
                <p className="text-sm font-medium" style={{ color: headingColor }}>Report bugs and request features</p>
              </div>
            </a>
          </div>
        </div>

        <p className="text-xs text-center pb-2" style={{ color: subColor, fontFamily: "JetBrains Mono, monospace" }}>
          DiagraMix AI · Engine v2.4.0 · © 2024 All rights reserved
        </p>

      </div>
    </main>
  );
}
