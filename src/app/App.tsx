import { Suspense } from "react";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { LocaleProvider } from "@/contexts/LocaleContext";
import { ToastProvider } from "@/components/ui/toast-provider";
import { Spinner } from "@/components/ui/spinner";
import { AuthProvider } from "@/features/auth/AuthContext";
import type { AuthClient } from "@/features/auth/api";
import { InboxStoreProvider } from "@/features/inbox/store";
import { ErrorBoundary } from "./ErrorBoundary";
import { AppRoutes } from "./routes";

export default function App({ authClient }: { authClient?: AuthClient } = {}) {
  return (
    <ThemeProvider>
      <LocaleProvider>
        <ToastProvider>
          <AuthProvider client={authClient}>
            <InboxStoreProvider>
              <ErrorBoundary>
                <Suspense fallback={<div className="flex min-h-dvh items-center justify-center"><Spinner /></div>}>
                  <AppRoutes />
                </Suspense>
              </ErrorBoundary>
            </InboxStoreProvider>
          </AuthProvider>
        </ToastProvider>
      </LocaleProvider>
    </ThemeProvider>
  );
}
