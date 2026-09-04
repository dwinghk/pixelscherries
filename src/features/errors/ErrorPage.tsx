import { useParams } from "react-router-dom";

export default function ErrorPage({ code: codeProp }: { code?: number }) {
  const params = useParams();
  const code = String(codeProp ?? params.code ?? "404");
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-3 p-6 text-center">
      <span className="bg-brand bg-clip-text text-6xl font-black text-transparent">{code}</span>
      <a href="/" className="text-sm font-medium text-[var(--acc-1)]">Back to dashboard</a>
    </div>
  );
}
