import { User, Mail, Lock } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium text-sm-600 dark:text-sm-300">{label}</label>
      {children}
    </div>
  );
}

function VerticalForm() {
  return (
    <Card>
      <CardHeader><CardTitle>Vertical Form</CardTitle></CardHeader>
      <CardContent className="flex flex-col gap-4">
        <Field label="Full name"><Input placeholder="John Doe" /></Field>
        <Field label="Email address"><Input placeholder="name@company.com" /></Field>
        <Field label="Role">
          <Select defaultValue="dev">
            <SelectTrigger><SelectValue placeholder="Select a role" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="dev">Developer</SelectItem>
              <SelectItem value="designer">Designer</SelectItem>
              <SelectItem value="pm">Product Manager</SelectItem>
            </SelectContent>
          </Select>
        </Field>
        <Field label="Message"><Textarea placeholder="Write a message" /></Field>
        <Button type="button" className="self-start">Submit</Button>
      </CardContent>
    </Card>
  );
}

function HorizontalForm() {
  return (
    <Card>
      <CardHeader><CardTitle>Horizontal Form</CardTitle></CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="grid grid-cols-1 items-center gap-2 sm:grid-cols-4">
          <label className="text-sm font-medium text-sm-600 dark:text-sm-300">Full name</label>
          <div className="sm:col-span-3"><Input placeholder="John Doe" /></div>
        </div>
        <div className="grid grid-cols-1 items-center gap-2 sm:grid-cols-4">
          <label className="text-sm font-medium text-sm-600 dark:text-sm-300">Email</label>
          <div className="sm:col-span-3"><Input placeholder="name@company.com" /></div>
        </div>
        <div className="grid grid-cols-1 items-center gap-2 sm:grid-cols-4">
          <label className="text-sm font-medium text-sm-600 dark:text-sm-300">Password</label>
          <div className="sm:col-span-3"><Input type="password" placeholder="••••••••" /></div>
        </div>
        <div className="sm:col-start-2"><Button type="button">Submit</Button></div>
      </CardContent>
    </Card>
  );
}

function InlineForm() {
  return (
    <Card>
      <CardHeader><CardTitle>Inline Form</CardTitle></CardHeader>
      <CardContent>
        <form className="flex flex-col gap-3 md:flex-row" onSubmit={(e) => e.preventDefault()}>
          <Input placeholder="Search" className="md:w-64" />
          <Select defaultValue="all">
            <SelectTrigger className="md:w-40"><SelectValue placeholder="Category" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="archived">Archived</SelectItem>
            </SelectContent>
          </Select>
          <Button type="submit">Search</Button>
        </form>
      </CardContent>
    </Card>
  );
}

function TwoColumnForm() {
  return (
    <Card>
      <CardHeader><CardTitle>Two Column Form</CardTitle></CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Field label="First name"><Input placeholder="John" /></Field>
          <Field label="Last name"><Input placeholder="Doe" /></Field>
          <Field label="Email"><Input placeholder="name@company.com" /></Field>
          <Field label="Phone"><Input placeholder="+1 234 567 890" /></Field>
          <div className="md:col-span-2">
            <Field label="Address"><Input placeholder="Street address" /></Field>
          </div>
        </div>
        <div className="mt-4 flex justify-end gap-2">
          <Button variant="outline" type="button">Cancel</Button>
          <Button type="button">Save</Button>
        </div>
      </CardContent>
    </Card>
  );
}

function IconForm() {
  return (
    <Card>
      <CardHeader><CardTitle>Form with Icons</CardTitle></CardHeader>
      <CardContent className="flex flex-col gap-4">
        <Field label="Username">
          <div className="relative">
            <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-sm-400" />
            <Input className="pl-9" placeholder="username" />
          </div>
        </Field>
        <Field label="Email">
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-sm-400" />
            <Input className="pl-9" placeholder="name@company.com" />
          </div>
        </Field>
        <Field label="Password">
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-sm-400" />
            <Input className="pl-9" type="password" placeholder="••••••••" />
          </div>
        </Field>
      </CardContent>
    </Card>
  );
}

function CardFooterForm() {
  return (
    <Card>
      <CardHeader><CardTitle>Form with Card Footer</CardTitle></CardHeader>
      <CardContent>
        <div className="flex flex-col gap-4">
          <Field label="Project name"><Input placeholder="New project" /></Field>
          <Field label="Search member"><Input placeholder="Type to search…" /></Field>
        </div>
        <div className="mt-5 flex items-center justify-between gap-2 border-t border-sm-100 pt-4 dark:border-sm-800">
          <span className="text-xs text-sm-400">Changes are auto-saved</span>
          <div className="flex gap-2">
            <Button variant="outline" type="button">Reset</Button>
            <Button type="button">Save changes</Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function FormLayoutsPage() {
  return (
    <div>
      <PageHeader title="Form Layouts" description="Common form layout patterns built with the design system" />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <VerticalForm />
        <HorizontalForm />
        <InlineForm />
        <TwoColumnForm />
        <IconForm />
        <CardFooterForm />
      </div>
    </div>
  );
}