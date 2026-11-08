import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Chrome, Github, Twitter, Facebook } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { IconButton } from "@/components/ui/icon-button";
import { useToast } from "@/components/ui/toast-provider";

const newsletterSchema = z.object({
  email: z.string().email("Enter a valid email"),
});
type NewsletterForm = z.infer<typeof newsletterSchema>;

function useCountdown(target: number) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const diff = Math.max(0, target - now);
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

const socials = [Chrome, Github, Twitter, Facebook];

export default function ComingSoonPage() {
  const [target] = useState(() => Date.now() + 30 * 24 * 60 * 60 * 1000);
  const { days, hours, minutes, seconds } = useCountdown(target);
  const { toast } = useToast();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<NewsletterForm>({ resolver: zodResolver(newsletterSchema) });

  function onSubmit() {
    reset();
    toast("You're on the list. We'll notify you.");
  }

  const units = [
    { label: "Days", value: days },
    { label: "Hours", value: hours },
    { label: "Minutes", value: minutes },
    { label: "Seconds", value: seconds },
  ];

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center px-6 pt-[calc(3rem_+_env(safe-area-inset-top))] pb-[calc(3rem_+_env(safe-area-inset-bottom))]">
      <div className="mx-auto mb-8 flex items-center gap-2">
        <div className="size-9 rounded-lg bg-brand" />
        <span className="text-lg font-semibold text-foreground">COM Dashboard</span>
      </div>

      <h1 className="text-center text-4xl font-bold text-foreground sm:text-5xl">Coming Soon</h1>
      <p className="mt-3 max-w-md text-center text-sm text-subtle-foreground">
        We're crafting something great. Enter your email and we'll notify you the moment it's ready.
      </p>

      <div className="mt-8 grid w-full max-w-sm grid-cols-2 gap-3 sm:grid-cols-4">
        {units.map((u) => (
          <div
            key={u.label}
            className="flex w-full flex-col items-center rounded-xl border border-border bg-surface p-4 shadow-card"
          >
            <span className="text-2xl font-bold tabular-nums text-foreground">
              {String(u.value).padStart(2, "0")}
            </span>
            <span className="mt-1 text-xs uppercase tracking-wide text-subtle-foreground">{u.label}</span>
          </div>
        ))}
      </div>

      <form className="mt-8 flex w-full max-w-sm flex-col gap-2" onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="flex flex-col gap-2 sm:flex-row">
          <label htmlFor="coming-soon-email" className="sr-only">
            Email address
          </label>
          <Input
            id="coming-soon-email"
            type="email"
            placeholder="Enter your email"
            className="sm:flex-1"
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? "coming-soon-email-error" : undefined}
            {...register("email")}
          />
          <Button type="submit">Notify me</Button>
        </div>
        {errors.email && (
          <p id="coming-soon-email-error" role="alert" className="text-xs text-danger-foreground">
            {errors.email.message}
          </p>
        )}
      </form>

      <div className="mt-8 flex gap-3">
        {socials.map((Icon, i) => (
          <IconButton key={i} aria-label={`Follow us ${i}`}>
            <Icon className="size-5" />
          </IconButton>
        ))}
      </div>
    </div>
  );
}