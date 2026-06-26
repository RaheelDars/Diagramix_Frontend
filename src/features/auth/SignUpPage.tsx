import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useGoogleLogin } from "@react-oauth/google";
import { useAuth } from "@/features/auth/AuthContext";
import { useTheme } from "@/features/theme/ThemeContext";
import svgPaths from "@/imports/SignUpDiagraMix/svg-v2ld0m3sx2";
import imgLogo from "@/imports/SignUpDiagraMix/13d4591944a2711c4b73442fa1f3ab42b28ef907.png";

const signUpSchema = z
  .object({
    email: z.string().email("Please enter a valid email address"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string(),
  })
  .refine(data => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type SignUpFormValues = z.infer<typeof signUpSchema>;

export default function SignUpPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [apiErrorMsg, setApiErrorMsg] = useState<string | null>(null);
  const { register: registerApi, loginWithGoogle } = useAuth();
  const navigate = useNavigate();
  const { theme } = useTheme();
  const dark = theme === "dark";
  const [googleLoading, setGoogleLoading] = useState(false);

  const handleGoogleSignUp = useGoogleLogin({
    onSuccess: async ({ access_token }) => {
      setGoogleLoading(true);
      setApiErrorMsg(null);
      try {
        await loginWithGoogle(access_token);
        navigate("/dashboard");
      } catch (err: any) {
        setApiErrorMsg(err.message || "Google sign-up failed. Please try again.");
      } finally {
        setGoogleLoading(false);
      }
    },
    onError: () => setApiErrorMsg("Google sign-in was cancelled or failed."),
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignUpFormValues>({ resolver: zodResolver(signUpSchema) });

  const onSubmit = async (data: SignUpFormValues) => {
    setApiErrorMsg(null);
    try {
      await registerApi(data.email, data.password);
      navigate("/dashboard");
    } catch (err: any) {
      setApiErrorMsg(err.message || "Something went wrong. Please try again.");
    }
  };

  const bg = dark
    ? "linear-gradient(135deg, #0f172a 0%, #111827 100%)"
    : "linear-gradient(135deg, rgb(244,255,252) 0%, rgb(234,237,255) 100%)";

  const cardBg = dark ? "#1e2533" : "#ffffff";
  const cardBorder = dark ? "#2d3748" : "#bcc9c6";
  const headingColor = dark ? "#f1f5f9" : "#131b2e";
  const subTextColor = dark ? "#94a3b8" : "#3d4947";
  const labelColor = dark ? "#94a3b8" : "#3d4947";
  const labelIconColor = dark ? "#94a3b8" : "#3D4947";
  const inputBg = dark ? "#111827" : "#faf8ff";
  const inputBorder = dark ? "#374151" : "#bcc9c6";
  const inputText = dark ? "#f1f5f9" : "#131b2e";
  const dividerColor = dark ? "#2d3748" : "#bcc9c6";

  return (
    <div
      className="relative flex flex-col h-screen w-full overflow-hidden"
      style={{ backgroundImage: bg, transition: "background 0.2s ease" }}
    >
      {/* Decorative blurs */}
      <div className="absolute blur-[32px] left-[-70px] rounded-full size-80 top-[-75px] pointer-events-none"
        style={{ background: dark ? "rgba(0,104,95,0.15)" : "rgba(0,104,95,0.1)" }} />
      <div className="absolute blur-[32px] bottom-[-75px] right-[-70px] rounded-full size-80 pointer-events-none"
        style={{ background: dark ? "rgba(0,107,95,0.15)" : "rgba(0,107,95,0.1)" }} />

      {/* Center content */}
      <div className="flex-1 flex items-center justify-center px-6 py-4 overflow-y-auto">
        <div className="flex flex-col gap-3 items-center w-[420px] max-w-[420px] pt-8">

          {/* Brand */}
          <div className="flex flex-col items-center gap-1 w-full">
            <div className="rounded-xl w-10 h-10 shadow-[0px_8px_12px_-2px_rgba(15,23,42,0.04)]"
              style={{ background: cardBg }}>
              <div className="flex items-center justify-center size-full rounded-xl overflow-hidden p-1.5">
                <img src={imgLogo} alt="DiagraMix Logo" className="size-full object-contain" />
              </div>
            </div>
            <h1 className="text-[#00685f] text-xl font-semibold tracking-[-0.4px]"
              style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}>
              DiagraMix
            </h1>
            <p className="text-xs" style={{ fontFamily: "'Hanken Grotesk', sans-serif", color: subTextColor }}>
              AI CASE Tool for High-Velocity Architecture
            </p>
          </div>

          {/* Card */}
          <div className="rounded-xl w-full shadow-[0px_8px_12px_-2px_rgba(15,23,42,0.04)]"
            style={{ background: cardBg, border: `1px solid ${cardBorder}` }}>
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="flex flex-col gap-4 p-5">

                {/* Header */}
                <div>
                  <h2 className="text-lg font-semibold tracking-[-0.2px]"
                    style={{ fontFamily: "'Hanken Grotesk', sans-serif", color: headingColor }}>
                    Create Account
                  </h2>
                  <p className="text-xs mt-0.5"
                    style={{ fontFamily: "'Hanken Grotesk', sans-serif", color: subTextColor }}>
                    Experience the future of diagramming.
                  </p>
                </div>

                {apiErrorMsg && (
                  <div className="text-red-400 text-xs px-3 py-2 rounded-lg w-full"
                    style={{
                      fontFamily: "'Hanken Grotesk', sans-serif",
                      background: dark ? "rgba(239,68,68,0.1)" : "#fef2f2",
                      border: `1px solid ${dark ? "rgba(239,68,68,0.3)" : "#fecaca"}`,
                    }}>
                    {apiErrorMsg}
                  </div>
                )}

                {/* Fields */}
                <div className="flex flex-col gap-3 w-full">

                  {/* Email */}
                  <div className="flex flex-col gap-1 w-full">
                    <div className="flex items-center gap-1.5">
                      <svg width="11" height="9" viewBox="0 0 11.6667 9.33333" fill="none">
                        <path d={svgPaths.p1c659f80} fill={labelIconColor} />
                      </svg>
                      <label htmlFor="email" className="text-[11px] font-medium tracking-[0.2px] uppercase"
                        style={{ fontFamily: "'JetBrains Mono', sans-serif", color: labelColor }}>
                        Email Address
                      </label>
                    </div>
                    <input id="email" type="email" placeholder="name@company.com"
                      {...register("email")}
                      className="h-9 w-full rounded-lg px-3 text-sm outline-none transition-all focus:ring-2 focus:ring-[#00685f]/20 focus:border-[#00685f]"
                      style={{ fontFamily: "'Hanken Grotesk', sans-serif", background: inputBg, border: `1px solid ${inputBorder}`, color: inputText }} />
                    {errors.email && <p className="text-red-400 text-xs">{errors.email.message}</p>}
                  </div>

                  {/* Password */}
                  <div className="flex flex-col gap-1 w-full">
                    <div className="flex items-center gap-1.5">
                      <svg width="9" height="12" viewBox="0 0 9.33333 12.25" fill="none">
                        <path d={svgPaths.p27c49100} fill={labelIconColor} />
                      </svg>
                      <label htmlFor="password" className="text-[11px] font-medium tracking-[0.2px] uppercase"
                        style={{ fontFamily: "'JetBrains Mono', sans-serif", color: labelColor }}>
                        Create Password
                      </label>
                    </div>
                    <div className="relative w-full">
                      <input id="password" type={showPassword ? "text" : "password"} placeholder="Min. 8 characters"
                        {...register("password")}
                        className="h-9 w-full rounded-lg px-3 pr-9 text-sm outline-none transition-all focus:ring-2 focus:ring-[#00685f]/20 focus:border-[#00685f]"
                        style={{ fontFamily: "'Hanken Grotesk', sans-serif", background: inputBg, border: `1px solid ${inputBorder}`, color: inputText }} />
                      <button type="button" onClick={() => setShowPassword(v => !v)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 hover:text-[#00685f] transition-colors"
                        style={{ color: labelIconColor }} tabIndex={-1}>
                        <svg width="13" height="9" viewBox="0 0 12.8333 8.75" fill="none">
                          <path d={svgPaths.p1b1e2a00} fill="currentColor" />
                        </svg>
                      </button>
                    </div>
                    {errors.password && <p className="text-red-400 text-xs">{errors.password.message}</p>}
                  </div>

                  {/* Confirm Password */}
                  <div className="flex flex-col gap-1 w-full">
                    <div className="flex items-center gap-1.5">
                      <svg width="9" height="11" viewBox="0 0 9.33333 11.6667" fill="none">
                        <path d={svgPaths.pf270e00} fill={labelIconColor} />
                      </svg>
                      <label htmlFor="confirmPassword" className="text-[11px] font-medium tracking-[0.2px] uppercase"
                        style={{ fontFamily: "'JetBrains Mono', sans-serif", color: labelColor }}>
                        Confirm Password
                      </label>
                    </div>
                    <div className="relative w-full">
                      <input id="confirmPassword" type={showConfirmPassword ? "text" : "password"} placeholder="Repeat password"
                        {...register("confirmPassword")}
                        className="h-9 w-full rounded-lg px-3 pr-9 text-sm outline-none transition-all focus:ring-2 focus:ring-[#00685f]/20 focus:border-[#00685f]"
                        style={{ fontFamily: "'Hanken Grotesk', sans-serif", background: inputBg, border: `1px solid ${inputBorder}`, color: inputText }} />
                      <button type="button" onClick={() => setShowConfirmPassword(v => !v)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 hover:text-[#00685f] transition-colors"
                        style={{ color: labelIconColor }} tabIndex={-1}>
                        <svg width="13" height="9" viewBox="0 0 12.8333 8.75" fill="none">
                          <path d={svgPaths.p1b1e2a00} fill="currentColor" />
                        </svg>
                      </button>
                    </div>
                    {errors.confirmPassword && <p className="text-red-400 text-xs">{errors.confirmPassword.message}</p>}
                  </div>

                  {/* Submit */}
                  <button type="submit" disabled={isSubmitting}
                    className="bg-[#00685f] h-10 w-full rounded-xl flex items-center justify-center gap-2 hover:bg-[#005a52] active:bg-[#004d47] transition-colors disabled:opacity-70 disabled:cursor-not-allowed">
                    <span className="text-white text-sm font-semibold"
                      style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}>
                      {isSubmitting ? "Creating account..." : "Sign Up"}
                    </span>
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                      <path d={svgPaths.p1a406200} fill="white" />
                    </svg>
                  </button>
                </div>

                {/* OR divider + Google */}
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-px" style={{ background: dividerColor }} />
                    <span className="text-[10px] font-medium tracking-[0.2px] whitespace-nowrap"
                      style={{ fontFamily: "'JetBrains Mono', sans-serif", color: subTextColor }}>
                      OR SIGN UP WITH
                    </span>
                    <div className="flex-1 h-px" style={{ background: dividerColor }} />
                  </div>
                  <button
                    type="button"
                    onClick={() => handleGoogleSignUp()}
                    disabled={googleLoading}
                    className="w-full h-9 rounded-xl flex items-center justify-center gap-2.5 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                    style={{ background: dark ? "#111827" : "#ffffff", border: `1px solid ${dark ? "#374151" : "#d1d5db"}` }}
                  >
                    {googleLoading ? (
                      <div className="size-4 border-2 border-[#00685f] border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <svg width="16" height="16" viewBox="0 0 48 48">
                        <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
                        <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
                        <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
                        <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
                      </svg>
                    )}
                    <span className="text-sm font-medium" style={{ fontFamily: "'Hanken Grotesk', sans-serif", color: headingColor }}>
                      {googleLoading ? "Signing up..." : "Continue with Google"}
                    </span>
                  </button>
                </div>

                {/* Login link */}
                <div className="text-center">
                  <p className="text-xs" style={{ fontFamily: "'Hanken Grotesk', sans-serif", color: subTextColor }}>
                    {"Already have an account? "}
                    <Link to="/" className="text-[#00685f] hover:underline">Log in</Link>
                  </p>
                </div>

              </div>
            </form>
          </div>

          {/* Footer */}
          <div className="flex gap-4 flex-wrap justify-center">
            {["Documentation", "Privacy Policy", "Support"].map(label => (
              <a key={label} href="#"
                className="text-[11px] font-medium hover:text-[#00685f] transition-colors"
                style={{ fontFamily: "'JetBrains Mono', sans-serif", color: subTextColor }}>
                {label}
              </a>
            ))}
          </div>
          <span className="text-[11px] font-medium -mt-1"
            style={{ fontFamily: "'JetBrains Mono', sans-serif", color: dark ? "#4b5563" : "#6d7a77" }}>
            © 2024 DiagraMix AI. Engine: v2.4.0
          </span>

        </div>
      </div>
    </div>
  );
}
