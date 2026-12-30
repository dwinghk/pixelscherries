import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Chrome, Github, Facebook, Linkedin, Rocket, Briefcase, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { IconButton } from "@/components/ui/icon-button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";

const schema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});
type FormData = z.infer<typeof schema>;

const features = [
  { icon: Rocket, title: "Start journey with us.", text: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium." },
  { icon: Briefcase, title: "Let's help to run your business.", text: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium." },
  { icon: TrendingUp, title: "Change the quality of your business.", text: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium." },
];

const socials = [Chrome, Github, Facebook, Linkedin];

export default function LoginPage() {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({ resolver: zodResolver(schema) });

  return (
    <div className="flex min-h-dvh pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]">
      {/* Form */}
      <div className="flex flex-1 flex-col justify-center px-6 py-12 sm:px-12 lg:w-1/2 lg:flex-none">
        <div className="mx-auto w-full max-w-sm">
          <div className="flex items-center gap-2">
            <div className="size-9 rounded-lg bg-brand" />
            <span className="text-lg font-semibold">COM Dashboard</span>
          </div>

          <h1 className="mt-8 text-2xl font-bold text-foreground">Sign In</h1>
          <p className="mt-1 text-sm text-subtle-foreground">Enter your email address and password to access account.</p>

          <form className="mt-6 flex flex-col gap-4" onSubmit={handleSubmit(() => {})} noValidate>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="login-email" className="text-sm font-medium text-muted-foreground">
                Email address
              </label>
              <Input
                id="login-email"
                placeholder="name@company.com"
                aria-invalid={errors.email ? true : undefined}
                aria-describedby={errors.email ? "login-email-error" : undefined}
                {...register("email")}
              />
              {errors.email && (
                <p id="login-email-error" role="alert" className="text-xs text-danger-foreground">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="login-password" className="text-sm font-medium text-muted-foreground">
                Password
              </label>
              <Input
                id="login-password"
                type="password"
                placeholder="••••••••"
                aria-invalid={errors.password ? true : undefined}
                aria-describedby={errors.password ? "login-password-error" : undefined}
                {...register("password")}
              />
              {errors.password && (
                <p id="login-password-error" role="alert" className="text-xs text-danger-foreground">
                  {errors.password.message}
                </p>
              )}
            </div>

            <div className="flex items-center justify-between">
              <a href="#" className="text-sm text-primary-text hover:underline">Forgot your password?</a>
              <label className="flex cursor-pointer items-center gap-2 text-sm text-muted-foreground">
                <Checkbox defaultChecked />
                Remember me
              </label>
            </div>

            <Button type="submit" className="mt-2 w-full">Log In</Button>
          </form>

          <div className="my-6 flex items-center gap-3 text-xs uppercase tracking-wide text-subtle-foreground">
            <span className="h-px flex-1 bg-border" />
            Sign in with
            <span className="h-px flex-1 bg-border" />
          </div>

          <div className="flex justify-center gap-3">
            {socials.map((Icon, i) => (
              <IconButton key={i} aria-label={`Sign in with ${Icon.name}`}>
                <Icon className="size-5" />
              </IconButton>
            ))}
          </div>

          <p className="mt-6 text-center text-sm text-subtle-foreground">
            Don't have an account?{" "}
            <a href="#" className="font-medium text-primary-text hover:underline">Sign Up</a>
          </p>
        </div>
      </div>

      {/* Brand panel */}
      <div className="hidden flex-col justify-center gap-10 bg-brand p-12 lg:flex lg:w-1/2">
        {features.map((f) => (
          <div key={f.title}>
            <div className="mb-3 inline-flex size-11 items-center justify-center rounded-xl bg-primary-foreground/15 backdrop-blur-sm">
              <f.icon className="size-5 text-primary-foreground" />
            </div>
            <h2 className="text-xl font-bold text-primary-foreground">{f.title}</h2>
            <p className="mt-2 max-w-md text-sm text-primary-foreground/80">{f.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
