import type { ReactNode } from "react";
import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { LocaleProvider } from "@/contexts/LocaleContext";
import { AuthProvider } from "@/features/auth/AuthContext";
import type { ApiFetch } from "@/features/auth/api";
import { createFakeAuthClient, testUserByRole } from "./auth-fixtures";

export function renderAdminPage(
  ui: ReactNode,
  authorizedFetch: ApiFetch,
  path = "/admin"
) {
  return render(
    <LocaleProvider>
      <AuthProvider
        client={createFakeAuthClient({ authorizedFetch })}
        initialUser={testUserByRole("super_admin")}
      >
        <MemoryRouter initialEntries={[path]}>{ui}</MemoryRouter>
      </AuthProvider>
    </LocaleProvider>
  );
}
