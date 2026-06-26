import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { AuthProvider, useAuth } from "@/features/auth/AuthContext";
import { ThemeProvider } from "@/features/theme/ThemeContext";

const GOOGLE_CLIENT_ID = "741402416625-p33b5ej7oquk0clnnrvo37stt7khmal0.apps.googleusercontent.com";

// Auth pages (no sidebar)
import LoginPage from "@/features/auth/LoginPage";
import SignUpPage from "@/features/auth/SignUpPage";

// App pages (wrapped in AppLayout)
import AppLayout from "@/components/layout/AppLayout";
import DashboardPage from "@/features/dashboard/DashboardPage";
import UmlGeneratorPage from "@/features/uml/UmlGeneratorPage";
import FlowchartsPage from "@/features/flowcharts/FlowchartsPage";
import ErDiagramsPage from "@/features/er-diagrams/ErDiagramsPage";
import GanttChartsPage from "@/features/gantt/GanttChartsPage";
import SequencePage from "@/features/sequence/SequencePage";
import SettingsPage from "@/features/settings/SettingsPage";
import SupportPage from "@/features/support/SupportPage";
import NewDiagramPage from "@/features/new-diagram/NewDiagramPage";

function LoadingScreen() {
  return (
    <div
      className="flex flex-col items-center justify-center min-h-screen w-full"
      style={{
        backgroundImage:
          "linear-gradient(135deg, rgb(244, 255, 252) 0%, rgb(226, 247, 244) 50%, rgb(209, 240, 234) 100%)",
      }}
    >
      <div className="flex flex-col items-center gap-4">
        <div className="relative w-16 h-16">
          <div className="absolute inset-0 rounded-full border-4 border-[#00685f]/20 animate-pulse" />
          <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-[#00685f] animate-spin" />
        </div>
        <h2
          className="text-[#131b2e] text-xl font-semibold tracking-tight"
          style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}
        >
          DiagraMix AI
        </h2>
        <p
          className="text-[#6d7a77] text-sm"
          style={{ fontFamily: "'JetBrains Mono', sans-serif" }}
        >
          Loading workspace...
        </p>
      </div>
    </div>
  );
}

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();

  if (loading) {
    return <LoadingScreen />;
  }

  if (!user) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}

function PublicRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();

  if (loading) {
    return <LoadingScreen />;
  }

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
}

function AppRoutes() {
  return (
    <Routes>
      {/* Auth routes — no layout */}
      <Route
        path="/"
        element={
          <PublicRoute>
            <LoginPage />
          </PublicRoute>
        }
      />
      <Route
        path="/signup"
        element={
          <PublicRoute>
            <SignUpPage />
          </PublicRoute>
        }
      />

      {/* App routes — persistent sidebar via AppLayout */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <AppLayout>
              <DashboardPage />
            </AppLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/uml-generator"
        element={
          <ProtectedRoute>
            <AppLayout>
              <UmlGeneratorPage />
            </AppLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/flowcharts"
        element={
          <ProtectedRoute>
            <AppLayout>
              <FlowchartsPage />
            </AppLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/er-diagrams"
        element={
          <ProtectedRoute>
            <AppLayout>
              <ErDiagramsPage />
            </AppLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/gantt-charts"
        element={
          <ProtectedRoute>
            <AppLayout>
              <GanttChartsPage />
            </AppLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/sequence"
        element={
          <ProtectedRoute>
            <AppLayout>
              <SequencePage />
            </AppLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/settings"
        element={
          <ProtectedRoute>
            <AppLayout>
              <SettingsPage />
            </AppLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/support"
        element={
          <ProtectedRoute>
            <AppLayout>
              <SupportPage />
            </AppLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/new-diagram"
        element={
          <ProtectedRoute>
            <AppLayout>
              <NewDiagramPage />
            </AppLayout>
          </ProtectedRoute>
        }
      />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <BrowserRouter>
        <ThemeProvider>
          <AuthProvider>
            <AppRoutes />
          </AuthProvider>
        </ThemeProvider>
      </BrowserRouter>
    </GoogleOAuthProvider>
  );
}

