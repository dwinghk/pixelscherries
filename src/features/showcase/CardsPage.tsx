import { Check, ArrowRight, Star } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-6">
      <h3 className="mb-3 text-sm font-semibold text-sm-900 dark:text-sm-100">{title}</h3>
      {children}
    </div>
  );
}

function BasicCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Card title</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-sm-500">A simple card with a title and body content. Use it for any group of related information.</p>
      </CardContent>
    </Card>
  );
}

function ImageCard({ title, description }: { title: string; description: string }) {
  return (
    <Card className="overflow-hidden">
      <div className="h-40 bg-brand" />
      <CardContent className="p-5">
        <h4 className="font-semibold text-sm-900 dark:text-sm-100">{title}</h4>
        <p className="mt-1 text-sm text-sm-500">{description}</p>
        <a href="#" className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-[var(--acc-1)] hover:underline">
          View details <ArrowRight className="h-3.5 w-3.5" />
        </a>
      </CardContent>
    </Card>
  );
}

function HorizontalCard() {
  return (
    <Card className="overflow-hidden md:flex">
      <div className="h-32 bg-brand md:h-auto md:w-48 md:shrink-0" />
      <CardContent className="p-5">
        <h4 className="font-semibold text-sm-900 dark:text-sm-100">Horizontal Card</h4>
        <p className="mt-1 text-sm text-sm-500">
          An image sits on the left, content on the right. Great for blog posts, articles and news.
        </p>
        <a href="#" className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-[var(--acc-1)] hover:underline">
          Read more <ArrowRight className="h-3.5 w-3.5" />
        </a>
      </CardContent>
    </Card>
  );
}

function HeaderFooterCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Card with Header &amp; Footer</CardTitle>
        <Badge variant="brand">New</Badge>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-sm-500">A header title, a body, and a footer with actions.</p>
      </CardContent>
      <div className="flex items-center justify-end gap-2 border-t border-sm-100 p-4 dark:border-sm-800">
        <Button variant="outline" size="sm">Cancel</Button>
        <Button size="sm">Save</Button>
      </div>
    </Card>
  );
}

function ProfileCard() {
  return (
    <Card>
      <CardContent className="flex flex-col items-center gap-2 p-6 text-center">
        <Avatar name="Alex Morgan" size="lg" />
        <h4 className="font-semibold text-sm-900 dark:text-sm-100">Alex Morgan</h4>
        <p className="text-sm text-sm-400">Product Designer</p>
        <div className="mt-3 flex gap-2">
          <Button size="sm">Follow</Button>
          <Button variant="outline" size="sm">Message</Button>
        </div>
      </CardContent>
    </Card>
  );
}

function PricingCard() {
  const features = ["Unlimited projects", "Priority support", "Team workspace"];
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <h4 className="font-semibold text-sm-900 dark:text-sm-100">Pro</h4>
          <Badge variant="brand">Popular</Badge>
        </div>
        <div className="mt-3 text-3xl font-bold text-sm-900 dark:text-sm-100">
          $29<span className="text-sm font-normal text-sm-400">/mo</span>
        </div>
        <ul className="mt-5 space-y-2">
          {features.map((f) => (
            <li key={f} className="flex items-center gap-2 text-sm text-sm-600 dark:text-sm-300">
              <Check className="h-4 w-4 text-[var(--acc-1)]" /> {f}
            </li>
          ))}
        </ul>
        <Button className="mt-6 w-full">Get started</Button>
      </CardContent>
    </Card>
  );
}

function TestimonialCard() {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex gap-1 text-amber-400">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="h-4 w-4 fill-current" />
          ))}
        </div>
        <p className="mt-3 text-sm text-sm-600 dark:text-sm-300">
          “The design system is clean and flexible. We shipped our dashboard in days, not weeks.”
        </p>
        <div className="mt-5 flex items-center gap-3">
          <Avatar name="Jane Doe" />
          <div>
            <p className="text-sm font-medium text-sm-900 dark:text-sm-100">Jane Doe</p>
            <p className="text-xs text-sm-400">CEO, Acme</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function ProductCard() {
  return (
    <Card className="overflow-hidden">
      <div className="h-36 bg-brand" />
      <CardContent className="p-5">
        <div className="flex items-center justify-between">
          <h4 className="font-semibold text-sm-900 dark:text-sm-100">Headphone</h4>
          <span className="font-bold text-[var(--acc-1)]">$49</span>
        </div>
        <p className="mt-1 text-sm text-sm-500">Wireless over-ear headphones with active noise cancellation.</p>
        <Button size="sm" className="mt-4">Add to cart</Button>
      </CardContent>
    </Card>
  );
}

export default function CardsPage() {
  return (
    <div>
      <PageHeader title="Cards" description="Reusable card layouts for content, media, profiles, pricing and more" />

      <Section title="Basic Card">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          <BasicCard />
          <Card>
            <CardHeader><CardTitle>Another card</CardTitle></CardHeader>
            <CardContent>
              <p className="text-sm text-sm-500">Cards pair nicely in a responsive grid and adapt to any column width.</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>Third card</CardTitle></CardHeader>
            <CardContent>
              <p className="text-sm text-sm-500">Use badges, avatars and actions inside cards to add context.</p>
            </CardContent>
          </Card>
        </div>
      </Section>

      <Section title="Card with Image">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          <ImageCard title="Design System" description="A set of reusable components built on Tailwind CSS v4." />
          <ImageCard title="Analytics Dashboard" description="KPI cards, charts and tables to monitor your product." />
          <ImageCard title="Sales Overview" description="Cross-feature insights that connect your CRM and scheduler." />
        </div>
      </Section>

      <Section title="Horizontal Card">
        <div className="grid grid-cols-1 gap-4">
          <HorizontalCard />
        </div>
      </Section>

      <Section title="More Card Variants">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          <HeaderFooterCard />
          <ProfileCard />
          <PricingCard />
          <TestimonialCard />
          <ProductCard />
        </div>
      </Section>
    </div>
  );
}