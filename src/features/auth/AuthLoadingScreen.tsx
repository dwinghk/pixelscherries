import { Spinner } from "@/components/ui/spinner";

export function AuthLoadingScreen() {
  return (
    <div
      data-testid="auth-loading"
      className="flex min-h-dvh items-center justify-center"
    >
      <Spinner />
    </div>
  );
}
