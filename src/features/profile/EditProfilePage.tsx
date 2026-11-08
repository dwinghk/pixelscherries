import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, THead, TBody, TRow, Th, Td } from "@/components/ui/table";

const socials = [Facebook, Twitter, Linkedin, Instagram];

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium text-muted-foreground">{label}</label>
      {children}
    </div>
  );
}

function MyProfileCard() {
  return (
    <Card className="lg:col-span-1">
      <CardContent className="p-6">
        <div className="flex justify-end gap-1">
          {socials.map((Icon, i) => (
            <button key={i} className="rounded-md p-1.5 text-subtle-foreground hover:bg-surface-muted hover:text-primary-text" aria-label="Social">
              <Icon className="size-4" />
            </button>
          ))}
        </div>
        <div className="flex flex-col items-center text-center">
          <Avatar name="Emily Jecno" size="lg" />
          <h2 className="mt-3 text-lg font-bold text-foreground">Emily Jecno</h2>
          <p className="text-xs uppercase tracking-wide text-primary-text">Designer</p>
          <p className="mt-3 text-sm text-subtle-foreground">
            On the other hand, we denounce with righteous indignation and dislike men who are so beguiled.
          </p>
        </div>
        <div className="mt-6 flex flex-col gap-3">
          <Field label="Email-Address"><Input placeholder="emily@example.com" /></Field>
          <Field label="Password"><Input type="password" placeholder="••••••••" /></Field>
          <Field label="Website"><Input placeholder="emily.design" /></Field>
          <Button className="mt-1">Save</Button>
        </div>
      </CardContent>
    </Card>
  );
}

function EditProfileCard() {
  return (
    <Card className="lg:col-span-2">
      <CardHeader><CardTitle>Edit Profile</CardTitle></CardHeader>
      <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label="Company"><Input placeholder="Acme Corp" /></Field>
        <Field label="Username"><Input placeholder="emilyjecno" /></Field>
        <Field label="Email address"><Input placeholder="emily@example.com" /></Field>
        <Field label="First Name"><Input placeholder="Emily" /></Field>
        <Field label="Last Name"><Input placeholder="Jecno" /></Field>
        <Field label="Phone"><Input placeholder="+1 555 0100" /></Field>
        <div className="sm:col-span-2">
          <Field label="Address"><Input placeholder="Street address" /></Field>
        </div>
        <Field label="City"><Input placeholder="New York" /></Field>
        <Field label="Postal Code"><Input placeholder="10001" /></Field>
        <div className="sm:col-span-2">
          <Field label="Country">
            <Select defaultValue="usa">
              <SelectTrigger><SelectValue placeholder="--Select--" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="germany">Germany</SelectItem>
                <SelectItem value="canada">Canada</SelectItem>
                <SelectItem value="usa">Usa</SelectItem>
                <SelectItem value="aus">Aus</SelectItem>
              </SelectContent>
            </Select>
          </Field>
        </div>
        <div className="sm:col-span-2">
          <Field label="About Me"><Textarea placeholder="Tell us about yourself" /></Field>
        </div>
        <div className="sm:col-span-2">
          <Button>Update Profile</Button>
        </div>
      </CardContent>
    </Card>
  );
}

const projects = [
  { id: "1", name: "Untrammelled prevents", date: "28 May 2024", status: "Completed", price: "$56,908" },
  { id: "2", name: "Untrammelled prevents", date: "12 June 2024", status: "On going", price: "$45,087" },
  { id: "3", name: "Untrammelled prevents", date: "12 July 2024", status: "Pending", price: "$60,123" },
  { id: "4", name: "Untrammelled prevents", date: "14 June 2024", status: "Pending", price: "$70,435" },
  { id: "5", name: "Untrammelled prevents", date: "25 June 2024", status: "Completed", price: "$15,987" },
];

const statusVariant: Record<string, "success" | "brand" | "warning"> = {
  Completed: "success",
  "On going": "brand",
  Pending: "warning",
};

function ProjectsTable() {
  return (
    <Card className="mt-4">
      <CardHeader><CardTitle>Add projects And Upload</CardTitle></CardHeader>
      <CardContent>
        <Table>
          <THead>
            <tr>
              <Th>Project Name</Th>
              <Th>Date</Th>
              <Th>Status</Th>
              <Th>Price</Th>
              <Th className="text-end">Actions</Th>
            </tr>
          </THead>
          <TBody>
            {projects.map((p) => (
              <TRow key={p.id}>
                <Td className="font-medium text-foreground">{p.name}</Td>
                <Td>{p.date}</Td>
                <Td><Badge variant={statusVariant[p.status]}>{p.status}</Badge></Td>
                <Td>{p.price}</Td>
                <Td>
                  <div className="flex justify-end gap-2">
                    <Button variant="ghost" size="sm">Edit</Button>
                    <Button variant="ghost" size="sm">Update</Button>
                    <Button variant="ghost" size="sm" className="text-danger-foreground">Delete</Button>
                  </div>
                </Td>
              </TRow>
            ))}
          </TBody>
        </Table>
      </CardContent>
    </Card>
  );
}

export default function EditProfilePage() {
  return (
    <div>
      <PageHeader title="Edit Profile" description="Update your personal and company details" />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <MyProfileCard />
        <EditProfileCard />
      </div>
      <ProjectsTable />
    </div>
  );
}