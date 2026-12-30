import { Suspense } from "react";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { LocaleProvider } from "@/contexts/LocaleContext";
import { ToastProvider } from "@/components/ui/toast-provider";
import { Spinner } from "@/components/ui/spinner";
import { AuthProvider } from "@/features/auth/AuthContext";
import { ErrorBoundary } from "./ErrorBoundary";
import { AppRoutes } from "./routes";

export default function App() {
  return (
    <ThemeProvider>
      <LocaleProvider>
        <ToastProvider>
          <AuthProvider>
            <ErrorBoundary>
              <Suspense fallback={<div className="flex min-h-dvh items-center justify-center"><Spinner /></div>}>
                <AppRoutes />
              </Suspense>
            </ErrorBoundary>
          </AuthProvider>
        </ToastProvider>
      </LocaleProvider>
    </ThemeProvider>
  );
}
