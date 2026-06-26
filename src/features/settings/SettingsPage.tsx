import { API_BASE } from "@/lib/api";
import { useState } from "react";
import { useAuth } from "@/features/auth/AuthContext";
import { useTheme } from "@/features/theme/ThemeContext";

// ─── Reusable input ───────────────────────────────────────────────────────────

function Field({
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  hint,
}: {
  label: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  hint?: string;
}) {
  const [show, setShow] = useState(false);
  const isPassword = type === "password";
  return (
    <div className="flex flex-col gap-1.5">
      <label
        className="text-[#131b2e] dark:text-white text-sm font-semibold"
        style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}
      >
        {label}
      </label>
      <div className="relative">
        <input
          type={isPassword && show ? "text" : type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full rounded-xl border border-[#bcc9c6] dark:border-[#374151] bg-white dark:bg-[#1f2937] text-[#131b2e] dark:text-white placeholder:text-[#9ca3af] px-4 py-3 text-sm outline-none focus:border-[#00685f] focus:ring-2 focus:ring-[#00685f]/20 transition-all pr-10"
          style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShow((v) => !v)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6d7a77] dark:text-[#9ca3af] hover:text-[#00685f] transition-colors text-xs font-medium select-none"
            style={{ fontFamily: "'JetBrains Mono', sans-serif" }}
          >
            {show ? "HIDE" : "SHOW"}
          </button>
        )}
      </div>
      {hint && (
        <p className="text-[#6d7a77] dark:text-[#9ca3af] text-xs" style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}>
          {hint}
        </p>
      )}
    </div>
  );
}

// ─── Section card ─────────────────────────────────────────────────────────────

function Section({ title, desc, children }: { title: string; desc: string; children: React.ReactNode }) {
  return (
    <div className="bg-white dark:bg-[#1f2937] rounded-2xl border border-[#bcc9c6] dark:border-[#374151] overflow-hidden">
      <div className="px-6 py-5 border-b border-[#bcc9c6] dark:border-[#374151]">
        <h2 className="text-[#131b2e] dark:text-white text-base font-bold" style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}>
          {title}
        </h2>
        <p className="text-[#6d7a77] dark:text-[#9ca3af] text-sm mt-0.5" style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}>
          {desc}
        </p>
      </div>
      <div className="px-6 py-6">{children}</div>
    </div>
  );
}

// ─── Toast ────────────────────────────────────────────────────────────────────

function Toast({ msg, type }: { msg: string; type: "success" | "error" }) {
  return (
    <div
      className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-5 py-3 rounded-xl shadow-2xl text-white text-sm font-medium animate-fade-in"
      style={{
        background: type === "success" ? "#00685f" : "#dc2626",
        fontFamily: "'Hanken Grotesk', sans-serif",
      }}
    >
      <span>{type === "success" ? "✓" : "✕"}</span>
      {msg}
    </div>
  );
}

// ─── Toggle switch ────────────────────────────────────────────────────────────

function Toggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#00685f]/30"
      style={{ background: checked ? "#00685f" : "#bcc9c6" }}
    >
      <span
        className="inline-block size-5 rounded-full bg-white shadow-sm transition-transform duration-200"
        style={{ transform: checked ? "translateX(20px)" : "translateX(2px)" }}
      />
    </button>
  );
}

// ─── Settings Page ────────────────────────────────────────────────────────────

export default function SettingsPage() {
  const { user, token } = useAuth();
  const { theme, setTheme } = useTheme();

  // Password form state
  const [currentPwd, setCurrentPwd] = useState("");
  const [newPwd, setNewPwd] = useState("");
  const [confirmPwd, setConfirmPwd] = useState("");
  const [pwdLoading, setPwdLoading] = useState(false);

  // Toast state
  const [toast, setToast] = useState<{ msg: string; type: "success" | "error" } | null>(null);

  function showToast(msg: string, type: "success" | "error") {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  }

  async function handlePasswordChange(e: React.FormEvent) {
    e.preventDefault();
    if (!currentPwd || !newPwd || !confirmPwd) {
      showToast("Please fill in all password fields", "error");
      return;
    }
    if (newPwd.length < 6) {
      showToast("New password must be at least 6 characters", "error");
      return;
    }
    if (newPwd !== confirmPwd) {
      showToast("New passwords do not match", "error");
      return;
    }
    if (newPwd === currentPwd) {
      showToast("New password must be different from current", "error");
      return;
    }

    setPwdLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/auth/change-password`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ currentPassword: currentPwd, newPassword: newPwd }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to update password");
      showToast("Password updated successfully!", "success");
      setCurrentPwd("");
      setNewPwd("");
      setConfirmPwd("");
    } catch (err: any) {
      showToast(err.message || "Something went wrong", "error");
    } finally {
      setPwdLoading(false);
    }
  }

  const isDark = theme === "dark";

  return (
    <main
      className="flex-1 relative w-full h-full overflow-y-auto"
      style={{ background: isDark ? "#111827" : "#f9fafb" }}
    >
      {toast && <Toast msg={toast.msg} type={toast.type} />}

      <div className="max-w-2xl mx-auto px-6 py-10 flex flex-col gap-8">
        {/* Page header */}
        <div>
          <h1
            className="text-[#131b2e] dark:text-white text-3xl font-bold tracking-tight"
            style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}
          >
            Settings
          </h1>
          <p
            className="text-[#6d7a77] dark:text-[#9ca3af] text-sm mt-1"
            style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}
          >
            Manage your account preferences and security
          </p>
        </div>

        {/* Account info (read-only) */}
        <Section title="Account" desc="Your account details">
          <div className="flex items-center gap-4">
            <div
              className="size-14 rounded-full flex items-center justify-center shrink-0 border-2 border-[#bcc9c6] dark:border-[#374151]"
              style={{ background: "#e2f7f4" }}
            >
              <span className="text-[#00685f] text-lg font-bold uppercase">
                {(user?.name || "U").substring(0, 2)}
              </span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span
                className="text-[#131b2e] dark:text-white text-base font-bold"
                style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}
              >
                {user?.name || "—"}
              </span>
              <span
                className="text-[#6d7a77] dark:text-[#9ca3af] text-sm"
                style={{ fontFamily: "'JetBrains Mono', sans-serif" }}
              >
                {user?.email || "—"}
              </span>
            </div>
          </div>
        </Section>

        {/* Change Password */}
        <Section title="Change Password" desc="Update your password to keep your account secure">
          <form onSubmit={handlePasswordChange} className="flex flex-col gap-5">
            <Field
              label="Current Password"
              type="password"
              value={currentPwd}
              onChange={setCurrentPwd}
              placeholder="Enter current password"
            />
            <Field
              label="New Password"
              type="password"
              value={newPwd}
              onChange={setNewPwd}
              placeholder="Enter new password"
              hint="Minimum 6 characters"
            />
            <Field
              label="Confirm New Password"
              type="password"
              value={confirmPwd}
              onChange={setConfirmPwd}
              placeholder="Re-enter new password"
            />
            <div className="flex justify-end pt-1">
              <button
                type="submit"
                disabled={pwdLoading}
                className="bg-[#00685f] hover:bg-[#005a52] disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-bold px-6 py-3 rounded-xl transition-colors"
                style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}
              >
                {pwdLoading ? "Updating..." : "Update Password"}
              </button>
            </div>
          </form>
        </Section>

        {/* Appearance */}
        <Section title="Appearance" desc="Customize how DiagraMix looks on your device">
          <div className="flex flex-col gap-4">
            {/* Dark mode toggle */}
            <div className="flex items-center justify-between py-3 border-b border-[#bcc9c6] dark:border-[#374151]">
              <div className="flex flex-col gap-0.5">
                <span
                  className="text-[#131b2e] dark:text-white text-sm font-semibold"
                  style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}
                >
                  Dark Mode
                </span>
                <span
                  className="text-[#6d7a77] dark:text-[#9ca3af] text-xs"
                  style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}
                >
                  Switch between light and dark interface
                </span>
              </div>
              <Toggle checked={isDark} onChange={(v) => setTheme(v ? "dark" : "light")} />
            </div>

            {/* Theme picker */}
            <div className="flex flex-col gap-3">
              <span
                className="text-[#131b2e] dark:text-white text-sm font-semibold"
                style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}
              >
                Theme
              </span>
              <div className="grid grid-cols-2 gap-3">
                {[
                  {
                    id: "light",
                    label: "Light",
                    preview: { bg: "#ffffff", sidebar: "#f2f3ff", accent: "#00685f" },
                  },
                  {
                    id: "dark",
                    label: "Dark",
                    preview: { bg: "#111827", sidebar: "#1f2937", accent: "#00685f" },
                  },
                ].map((t) => {
                  const active = theme === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTheme(t.id as "light" | "dark")}
                      className="flex flex-col gap-2 p-3 rounded-xl border-2 transition-all text-left"
                      style={{
                        borderColor: active ? "#00685f" : "#bcc9c6",
                        background: active ? "#e2f7f4" : "transparent",
                      }}
                    >
                      {/* Mini preview */}
                      <div
                        className="w-full h-14 rounded-lg overflow-hidden flex"
                        style={{ background: t.preview.bg, border: "1px solid #bcc9c6" }}
                      >
                        <div className="w-8 h-full shrink-0" style={{ background: t.preview.sidebar }} />
                        <div className="flex-1 flex flex-col gap-1 p-1.5">
                          <div className="h-1.5 rounded-full w-3/4" style={{ background: t.preview.accent + "60" }} />
                          <div className="h-1.5 rounded-full w-1/2" style={{ background: t.preview.accent + "40" }} />
                          <div className="h-1.5 rounded-full w-2/3" style={{ background: t.preview.accent + "40" }} />
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div
                          className="size-3.5 rounded-full border-2 flex items-center justify-center"
                          style={{ borderColor: active ? "#00685f" : "#bcc9c6" }}
                        >
                          {active && <div className="size-1.5 rounded-full bg-[#00685f]" />}
                        </div>
                        <span
                          className="text-sm font-medium"
                          style={{
                            fontFamily: "'Hanken Grotesk', sans-serif",
                            color: active ? "#00685f" : "#3d4947",
                          }}
                        >
                          {t.label}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </Section>

        {/* Danger zone */}
        <Section title="Danger Zone" desc="Irreversible actions — proceed with caution">
          <div className="flex items-center justify-between">
            <div className="flex flex-col gap-0.5">
              <span
                className="text-[#131b2e] dark:text-white text-sm font-semibold"
                style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}
              >
                Clear All Saved Diagrams
              </span>
              <span
                className="text-[#6d7a77] dark:text-[#9ca3af] text-xs"
                style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}
              >
                Remove all locally saved diagrams from this browser
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                if (window.confirm("Are you sure? This will remove all saved diagrams.")) {
                  localStorage.removeItem("diagrAmix_projects");
                  showToast("All diagrams cleared", "success");
                }
              }}
              className="text-red-600 border border-red-300 hover:bg-red-50 text-sm font-semibold px-4 py-2 rounded-xl transition-colors shrink-0"
              style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}
            >
              Clear Data
            </button>
          </div>
        </Section>

        <p
          className="text-center text-[#bcc9c6] text-xs pb-4"
          style={{ fontFamily: "'JetBrains Mono', sans-serif" }}
        >
          DiagraMix AI — Engine v2.4.0
        </p>
      </div>
    </main>
  );
}
