import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { BarChart3, ChevronRight, Puzzle, Users, UsersRound, Workflow } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/toast-provider";

const contactSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Enter a valid email"),
  phone: z.string().optional(),
  message: z.string().min(1, "Message is required"),
});
type ContactForm = z.infer<typeof contactSchema>;

const services = [
  {
    icon: BarChart3,
    title: "Analytics",
    description: "Track revenue, engagement and conversion in real time with dashboards your whole team can read.",
  },
  {
    icon: UsersRound,
    title: "Collaboration",
    description: "Share boards, assign work and keep every conversation next to the task it belongs to.",
  },
  {
    icon: Workflow,
    title: "Automation",
    description: "Automate the repetitive parts — statuses, reminders and reports — so people focus on the work.",
  },
  {
    icon: Puzzle,
    title: "Integrations",
    description: "Connect the tools you already use and sync data in both directions without the glue code.",
  },
];

export default function AboutPage() {
  const { toast } = useToast();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactForm>({ resolver: zodResolver(contactSchema) });

  function onSubmit() {
    reset();
    toast("Thanks! We'll be in touch shortly.");
  }

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-8">
      <section className="overflow-hidden rounded-xl bg-brand p-8 text-center text-primary-foreground sm:p-14">
        <p className="text-sm font-medium uppercase tracking-wider text-primary-foreground/80">About Us</p>
        <h1 className="mt-3 text-3xl font-bold sm:text-4xl">We do things differently</h1>
        <p className="mx-auto mt-4 max-w-xl text-sm text-primary-foreground/85">
          COM Dashboard brings your analytics, projects and people together in one focused, fast workspace.
        </p>
        <Button
          variant="subtle"
          className="mt-6 bg-surface text-foreground hover:bg-surface-muted"
          onClick={() => document.getElementById("about-contact")?.scrollIntoView?.({ behavior: "smooth" })}
        >
          Join Us
        </Button>
      </section>

      <section aria-labelledby="about-story">
        <Card>
          <CardContent className="grid gap-6 p-6 md:grid-cols-2 md:items-center">
            <div className="flex aspect-[4/3] items-center justify-center rounded-lg bg-linear-to-br from-primary to-primary-2 text-primary-foreground">
              <Users className="size-16 opacity-90" />
            </div>
            <div>
              <h2 id="about-story" className="text-2xl font-bold text-foreground">
                Our Story
              </h2>
              <p className="mt-3 text-sm text-muted-foreground">
                COM Dashboard started with a simple idea: teams shouldn't have to stitch together a dozen tools to
                understand their work. We set out to build one calm place for metrics, projects and people.
              </p>
              <p className="mt-3 text-sm text-muted-foreground">
                Today it powers planning and reporting for product, marketing and engineering teams, turning scattered
                data into decisions you can act on the same day.
              </p>
              <Button variant="outline" className="mt-5">
                Read More
                <ChevronRight className="size-4 rtl:rotate-180" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>

      <section aria-labelledby="about-services">
        <div className="text-center">
          <h2 id="about-services" className="text-2xl font-bold text-foreground">
            Our Services
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-muted-foreground">
            Everything your team needs to plan, ship and measure work — in one place.
          </p>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ icon: Icon, title, description }) => (
            <Card key={title} className="h-full">
              <CardContent className="p-5">
                <span className="flex size-11 items-center justify-center rounded-lg bg-primary-soft text-primary-text">
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-4 text-sm font-semibold text-foreground">{title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section id="about-contact" aria-labelledby="about-contact-title">
        <Card>
          <CardContent className="p-6">
            <h2 id="about-contact-title" className="text-2xl font-bold text-foreground">
              Contact Us
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">Have any questions? We'd love to hear from you.</p>
            <form className="mt-6 grid gap-4 md:grid-cols-3" onSubmit={handleSubmit(onSubmit)} noValidate>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="about-name" className="text-xs font-medium text-muted-foreground">
                  Full Name
                </label>
                <Input
                  id="about-name"
                  placeholder="Enter full name"
                  aria-invalid={errors.name ? true : undefined}
                  aria-describedby={errors.name ? "about-name-error" : undefined}
                  {...register("name")}
                />
                {errors.name && (
                  <p id="about-name-error" role="alert" className="text-xs text-danger-foreground">
                    {errors.name.message}
                  </p>
                )}
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="about-email" className="text-xs font-medium text-muted-foreground">
                  Email
                </label>
                <Input
                  id="about-email"
                  type="email"
                  placeholder="Enter email"
                  aria-invalid={errors.email ? true : undefined}
                  aria-describedby={errors.email ? "about-email-error" : undefined}
                  {...register("email")}
                />
                {errors.email && (
                  <p id="about-email-error" role="alert" className="text-xs text-danger-foreground">
                    {errors.email.message}
                  </p>
                )}
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="about-phone" className="text-xs font-medium text-muted-foreground">
                  Phone
                </label>
                <Input id="about-phone" type="tel" placeholder="Enter phone number" {...register("phone")} />
              </div>
              <div className="flex flex-col gap-1.5 md:col-span-3">
                <label htmlFor="about-message" className="text-xs font-medium text-muted-foreground">
                  Message
                </label>
                <Textarea
                  id="about-message"
                  placeholder="Enter your message"
                  aria-invalid={errors.message ? true : undefined}
                  aria-describedby={errors.message ? "about-message-error" : undefined}
                  {...register("message")}
                />
                {errors.message && (
                  <p id="about-message-error" role="alert" className="text-xs text-danger-foreground">
                    {errors.message.message}
                  </p>
                )}
              </div>
              <div className="md:col-span-3">
                <Button type="submit">Send Message</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
