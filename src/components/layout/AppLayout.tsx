import { type ReactNode } from "react";
import AppSidebar from "./AppSidebar";
import { useTheme } from "@/features/theme/ThemeContext";

interface AppLayoutProps {
  children: ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps) {
  const { theme } = useTheme();
  const dark = theme === "dark";
  return (
    <div
      className="flex items-start w-full min-h-screen transition-colors duration-200"
      style={{ background: dark ? "#0f172a" : "rgb(250, 248, 255)" }}
    >
      <AppSidebar />
      <div
        className="flex-1 relative transition-colors duration-200"
        style={{ height: "100vh", background: dark ? "#0f172a" : "rgb(250, 248, 255)" }}
      >
        {children}
      </div>
    </div>
  );
}
