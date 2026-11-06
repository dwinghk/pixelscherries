import type { FormEvent } from "react";
import { BarChart3, ChevronRight, Puzzle, Users, UsersRound, Workflow } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/toast-provider";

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

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    event.currentTarget.reset();
    toast("Thanks! We'll be in touch shortly.");
  }

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-8">
      <section className="overflow-hidden rounded-xl bg-brand p-8 text-center text-white sm:p-14">
        <p className="text-sm font-medium uppercase tracking-wider text-white/80">About Us</p>
        <h1 className="mt-3 text-3xl font-bold sm:text-4xl">We do things differently</h1>
        <p className="mx-auto mt-4 max-w-xl text-sm text-white/85">
          COM Dashboard brings your analytics, projects and people together in one focused, fast workspace.
        </p>
        <Button
          variant="subtle"
          className="mt-6 bg-white text-sm-900 hover:bg-sm-100 dark:bg-white dark:text-sm-900 dark:hover:bg-sm-100"
          onClick={() => document.getElementById("about-contact")?.scrollIntoView?.({ behavior: "smooth" })}
        >
          Join Us
        </Button>
      </section>

      <section aria-labelledby="about-story">
        <Card>
          <CardContent className="grid gap-6 p-6 md:grid-cols-2 md:items-center">
            <div className="flex aspect-[4/3] items-center justify-center rounded-lg bg-gradient-to-br from-primary to-primary-2 text-white">
              <Users className="h-16 w-16 opacity-90" />
            </div>
            <div>
              <h2 id="about-story" className="text-2xl font-bold text-sm-900 dark:text-sm-100">
                Our Story
              </h2>
              <p className="mt-3 text-sm text-sm-500 dark:text-sm-400">
                COM Dashboard started with a simple idea: teams shouldn't have to stitch together a dozen tools to
                understand their work. We set out to build one calm place for metrics, projects and people.
              </p>
              <p className="mt-3 text-sm text-sm-500 dark:text-sm-400">
                Today it powers planning and reporting for product, marketing and engineering teams, turning scattered
                data into decisions you can act on the same day.
              </p>
              <Button variant="outline" className="mt-5">
                Read More
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>

      <section aria-labelledby="about-services">
        <div className="text-center">
          <h2 id="about-services" className="text-2xl font-bold text-sm-900 dark:text-sm-100">
            Our Services
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-sm-500 dark:text-sm-400">
            Everything your team needs to plan, ship and measure work — in one place.
          </p>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ icon: Icon, title, description }) => (
            <Card key={title} className="h-full">
              <CardContent className="p-5">
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary-soft text-[color:var(--acc-2)]">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-sm font-semibold text-sm-900 dark:text-sm-100">{title}</h3>
                <p className="mt-1 text-sm text-sm-500 dark:text-sm-400">{description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section id="about-contact" aria-labelledby="about-contact-title">
        <Card>
          <CardContent className="p-6">
            <h2 id="about-contact-title" className="text-2xl font-bold text-sm-900 dark:text-sm-100">
              Contact Us
            </h2>
            <p className="mt-2 text-sm text-sm-500 dark:text-sm-400">Have any questions? We'd love to hear from you.</p>
            <form className="mt-6 grid gap-4 md:grid-cols-3" onSubmit={handleSubmit}>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="about-name" className="text-xs font-medium text-sm-600 dark:text-sm-300">
                  Full Name
                </label>
                <Input id="about-name" name="name" placeholder="Enter full name" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="about-email" className="text-xs font-medium text-sm-600 dark:text-sm-300">
                  Email
                </label>
                <Input id="about-email" name="email" type="email" placeholder="Enter email" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="about-phone" className="text-xs font-medium text-sm-600 dark:text-sm-300">
                  Phone
                </label>
                <Input id="about-phone" name="phone" type="tel" placeholder="Enter phone number" />
              </div>
              <div className="flex flex-col gap-1.5 md:col-span-3">
                <label htmlFor="about-message" className="text-xs font-medium text-sm-600 dark:text-sm-300">
                  Message
                </label>
                <Textarea id="about-message" name="message" placeholder="Enter your message" />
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
