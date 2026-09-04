import { Suspense } from "react";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { LocaleProvider } from "@/contexts/LocaleContext";
import { ToastProvider } from "@/components/ui/toast-provider";
import { Spinner } from "@/components/ui/spinner";
import { ErrorBoundary } from "./ErrorBoundary";
import { AppRoutes } from "./routes";

export default function App() {
  return (
    <ThemeProvider>
      <LocaleProvider>
        <ToastProvider>
          <ErrorBoundary>
            <Suspense fallback={<div className="flex min-h-screen items-center justify-center"><Spinner /></div>}>
              <AppRoutes />
            </Suspense>
          </ErrorBoundary>
        </ToastProvider>
      </LocaleProvider>
    </ThemeProvider>
  );
}
