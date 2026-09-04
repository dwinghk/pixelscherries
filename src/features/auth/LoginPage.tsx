import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});
type FormData = z.infer<typeof schema>;

export default function LoginPage() {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({ resolver: zodResolver(schema) });

  return (
    <div className="flex min-h-screen items-center justify-center p-6">
      <div className="w-full max-w-sm">
        <div className="mx-auto mb-6 h-10 w-10 rounded-xl bg-brand" />
        <Card className="p-6">
          <h1 className="text-lg font-semibold">Sign in</h1>
          <form className="mt-4 flex flex-col gap-3" onSubmit={handleSubmit(() => {})}>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-sm-500">Email</label>
              <Input placeholder="you@example.com" {...register("email")} />
              {errors.email && <p className="text-xs text-red-600">{errors.email.message}</p>}
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-sm-500">Password</label>
              <Input type="password" placeholder="••••••••" {...register("password")} />
              {errors.password && <p className="text-xs text-red-600">{errors.password.message}</p>}
            </div>
            <Button type="submit" className="mt-2 w-full">Sign in</Button>
          </form>
        </Card>
      </div>
    </div>
  );
}
