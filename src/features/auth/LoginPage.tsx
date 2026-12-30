import { useState } from "react";
import { Navigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CalendarCheck } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useAuth } from "./AuthContext";
import { DEMO_PASSWORD, DEMO_USERS } from "./mock-users";
import { homeForRole } from "./roles";
import type { Role } from "./types";

const schema = z.object({
  email: z.string().min(1, "auth.emailRequired").email("auth.emailInvalid"),
  password: z.string().min(1, "auth.passwordRequired"),
});

type FormValues = z.infer<typeof schema>;

const ROLE_LABEL_KEYS: Record<Role, string> = {
  super_admin: "common.roleSuperAdmin",
  shop_admin: "common.roleShopAdmin",
  staff: "common.roleStaff",
};

export default function LoginPage() {
  const { t } = useTranslation();
  const { user, login } = useAuth();
  const [serverError, setServerError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: "", password: "" },
  });

  if (user) {
    return <Navigate to={homeForRole(user.role)} replace />;
  }

  const onSubmit = handleSubmit(async (values) => {
    setServerError(null);
    const result = await login(values.email, values.password);
    if (!result.ok) setServerError("auth.invalidCredentials");
  });

  const fillDemo = (email: string) => {
    setServerError(null);
    setValue("email", email, { shouldValidate: true });
    setValue("password", DEMO_PASSWORD, { shouldValidate: true });
  };

  return (
    <div className="flex min-h-dvh pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]">
      <div className="flex flex-1 flex-col justify-center px-6 py-12 sm:px-12 lg:w-1/2 lg:flex-none">
        <div className="mx-auto w-full max-w-sm">
          <div className="flex items-center gap-2.5">
            <div className="flex size-9 items-center justify-center rounded-lg bg-brand text-primary-foreground">
              <CalendarCheck className="size-5" />
            </div>
            <span className="text-lg font-semibold text-foreground">{t("common.appName")}</span>
          </div>

          <h1 className="mt-8 text-2xl font-bold text-foreground">{t("auth.signInTitle")}</h1>
          <p className="mt-1 text-sm text-subtle-foreground">{t("auth.signInSubtitle")}</p>

          <form className="mt-6 flex flex-col gap-4" onSubmit={onSubmit} noValidate>
            {serverError && (
              <Alert variant="danger" role="alert">
                {t(serverError)}
              </Alert>
            )}

            <div className="flex flex-col gap-1.5">
              <label htmlFor="login-email" className="text-sm font-medium text-muted-foreground">
                {t("auth.emailLabel")}
              </label>
              <Input
                id="login-email"
                type="email"
                autoComplete="username"
                placeholder={t("auth.emailPlaceholder")}
                aria-invalid={errors.email ? true : undefined}
                aria-describedby={errors.email ? "login-email-error" : undefined}
                {...register("email")}
              />
              {errors.email?.message && (
                <p id="login-email-error" className="text-xs text-danger-foreground">
                  {t(errors.email.message)}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="login-password" className="text-sm font-medium text-muted-foreground">
                {t("auth.passwordLabel")}
              </label>
              <Input
                id="login-password"
                type="password"
                autoComplete="current-password"
                placeholder={t("auth.passwordPlaceholder")}
                aria-invalid={errors.password ? true : undefined}
                aria-describedby={errors.password ? "login-password-error" : undefined}
                {...register("password")}
              />
              {errors.password?.message && (
                <p id="login-password-error" className="text-xs text-danger-foreground">
                  {t(errors.password.message)}
                </p>
              )}
            </div>

            <Button type="submit" className="mt-2 w-full" disabled={isSubmitting}>
              {isSubmitting ? t("auth.signingIn") : t("auth.signInButton")}
            </Button>
          </form>

          <Card className="mt-8">
            <CardContent className="p-4">
              <p className="text-sm font-semibold text-foreground">{t("auth.demoTitle")}</p>
              <p className="mt-1 text-xs text-subtle-foreground">
                {t("auth.demoHint", { password: DEMO_PASSWORD })}
              </p>
              <ul className="mt-3 flex flex-col gap-2">
                {DEMO_USERS.map((account) => (
                  <li
                    key={account.id}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-md bg-surface-subtle px-3 py-2"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-foreground">
                        {t(ROLE_LABEL_KEYS[account.role])}
                      </p>
                      <p className="truncate text-xs text-muted-foreground">{account.email}</p>
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      aria-label={`${t("auth.useAccount")} ${t(ROLE_LABEL_KEYS[account.role])}`}
                      onClick={() => fillDemo(account.email)}
                    >
                      {t("auth.useAccount")}
                    </Button>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="relative hidden overflow-hidden bg-inverse-surface p-12 text-primary-foreground lg:flex lg:w-1/2 lg:flex-col lg:justify-between">
        <div aria-hidden="true" className="absolute -end-24 -top-24 size-80 rounded-full bg-white/5 blur-3xl" />
        <div aria-hidden="true" className="absolute -bottom-32 -start-20 size-96 rounded-full bg-white/5 blur-3xl" />
        <div className="relative flex items-center gap-2.5">
          <div className="flex size-9 items-center justify-center rounded-lg bg-white/10">
            <CalendarCheck className="size-5" />
          </div>
          <span className="text-sm font-semibold">{t("common.appName")}</span>
        </div>
        <div className="relative max-w-md">
          <h2 className="text-3xl font-bold leading-tight">{t("auth.workspacePanelTitle")}</h2>
          <p className="mt-4 text-sm leading-relaxed text-inverse-muted">{t("auth.workspacePanelBody")}</p>
        </div>
        <p className="relative text-xs text-inverse-muted">{t("common.appName")}</p>
      </div>
    </div>
  );
}
