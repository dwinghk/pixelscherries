import { useParams } from "react-router-dom";

const texts: Record<string, { title: string; desc: string }> = {
  "404": { title: "Page not found", desc: "The page you're looking for doesn't exist." },
  "401": { title: "Unauthorized", desc: "You need to be signed in." },
  "500": { title: "Server error", desc: "Something went wrong on our end." },
};

export default function ErrorPage({ code: codeProp }: { code?: number }) {
  const params = useParams();
  const code = String(codeProp ?? params.code ?? "404");
  const t = texts[code] ?? texts["404"];
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-3 p-6 pt-[calc(1.5rem_+_env(safe-area-inset-top))] pb-[calc(1.5rem_+_env(safe-area-inset-bottom))] text-center">
      <span className="bg-brand bg-clip-text text-6xl font-black text-transparent">{code}</span>
      <h1 className="text-2xl font-bold">{t.title}</h1>
      <p className="max-w-md text-sm text-subtle-foreground">{t.desc}</p>
      <a href="/" className="mt-2 text-sm font-medium text-primary-text">Back to dashboard</a>
    </div>
  );
}
