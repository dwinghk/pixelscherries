import { useEffect, useState } from "react";
import { Chrome, Github, Twitter, Facebook } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { IconButton } from "@/components/ui/icon-button";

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

  const units = [
    { label: "Days", value: days },
    { label: "Hours", value: hours },
    { label: "Minutes", value: minutes },
    { label: "Seconds", value: seconds },
  ];

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 py-12">
      <div className="mx-auto mb-8 flex items-center gap-2">
        <div className="h-9 w-9 rounded-lg bg-brand" />
        <span className="text-lg font-semibold text-sm-900 dark:text-sm-100">COM Dashboard</span>
      </div>

      <h1 className="text-center text-4xl font-bold text-sm-900 dark:text-sm-100 sm:text-5xl">Coming Soon</h1>
      <p className="mt-3 max-w-md text-center text-sm text-sm-400">
        We're crafting something great. Enter your email and we'll notify you the moment it's ready.
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {units.map((u) => (
          <div
            key={u.label}
            className="flex w-20 flex-col items-center rounded-xl border border-sm-200 bg-white p-4 shadow-card dark:border-sm-800 dark:bg-sm-900"
          >
            <span className="text-2xl font-bold tabular-nums text-sm-900 dark:text-sm-100">
              {String(u.value).padStart(2, "0")}
            </span>
            <span className="mt-1 text-xs uppercase tracking-wide text-sm-400">{u.label}</span>
          </div>
        ))}
      </div>

      <form className="mt-8 flex w-full max-w-sm flex-col gap-3 sm:flex-row" onSubmit={(e) => e.preventDefault()}>
        <Input type="email" placeholder="Enter your email" className="sm:flex-1" />
        <Button type="submit">Notify me</Button>
      </form>

      <div className="mt-8 flex gap-3">
        {socials.map((Icon, i) => (
          <IconButton key={i} aria-label={`Follow us ${i}`}>
            <Icon className="h-5 w-5" />
          </IconButton>
        ))}
      </div>
    </div>
  );
}