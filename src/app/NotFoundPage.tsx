import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export function NotFoundPage() {
  const { t } = useTranslation();
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-3 p-6 text-center">
      <span className="bg-brand bg-clip-text text-6xl font-black text-transparent">404</span>
      <h1 className="text-2xl font-bold text-foreground">{t("common.notFoundTitle")}</h1>
      <p className="max-w-md text-sm text-subtle-foreground">{t("common.notFoundBody")}</p>
      <Link to="/" className="mt-2 text-sm font-medium text-primary-text">
        {t("common.backHome")}
      </Link>
    </div>
  );
}
