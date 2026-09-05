import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Chrome, Github, Facebook, Linkedin, Rocket, Briefcase, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { IconButton } from "@/components/ui/icon-button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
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
    <div className="flex min-h-screen">
      {/* Form */}
      <div className="flex flex-1 flex-col justify-center px-6 py-12 sm:px-12 lg:w-1/2 lg:flex-none">
        <div className="mx-auto w-full max-w-sm">
          <div className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-lg bg-brand" />
            <span className="text-lg font-semibold">COM Dashboard</span>
          </div>

          <h1 className="mt-8 text-2xl font-bold text-sm-900 dark:text-sm-100">Sign In</h1>
          <p className="mt-1 text-sm text-sm-400">Enter your email address and password to access account.</p>

          <form className="mt-6 flex flex-col gap-4" onSubmit={handleSubmit(() => {})}>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-sm-600 dark:text-sm-300">Email address</label>
              <Input placeholder="name@company.com" {...register("email")} />
              {errors.email && <p className="text-xs text-red-600">{errors.email.message}</p>}
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-sm-600 dark:text-sm-300">Password</label>
              <Input type="password" placeholder="••••••••" {...register("password")} />
              {errors.password && <p className="text-xs text-red-600">{errors.password.message}</p>}
            </div>

            <div className="flex items-center justify-between">
              <a href="#" className="text-sm text-[var(--acc-1)] hover:underline">Forgot your password?</a>
              <label className="flex cursor-pointer items-center gap-2 text-sm text-sm-500 dark:text-sm-400">
                <Checkbox defaultChecked />
                Remember me
              </label>
            </div>

            <Button type="submit" className="mt-2 w-full">Log In</Button>
          </form>

          <div className="my-6 flex items-center gap-3 text-xs uppercase tracking-wide text-sm-400">
            <span className="h-px flex-1 bg-sm-200 dark:bg-sm-800" />
            Sign in with
            <span className="h-px flex-1 bg-sm-200 dark:bg-sm-800" />
          </div>

          <div className="flex justify-center gap-3">
            {socials.map((Icon, i) => (
              <IconButton key={i} aria-label={`Sign in with ${Icon.name}`}>
                <Icon className="h-5 w-5" />
              </IconButton>
            ))}
          </div>

          <p className="mt-6 text-center text-sm text-sm-400">
            Don't have an account?{" "}
            <a href="#" className="font-medium text-[var(--acc-1)] hover:underline">Sign Up</a>
          </p>
        </div>
      </div>

      {/* Brand panel */}
      <div className="hidden flex-col justify-center gap-10 bg-brand p-12 lg:flex lg:w-1/2">
        {features.map((f) => (
          <div key={f.title}>
            <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm">
              <f.icon className="h-5 w-5 text-white" />
            </div>
            <h2 className="text-xl font-bold text-white">{f.title}</h2>
            <p className="mt-2 max-w-md text-sm text-white/80">{f.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}