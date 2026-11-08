import { useMemo, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Filter, X, Plus, MoreHorizontal, Download } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DataTable, type Column } from "@/components/ui/data-table";
import { Table, THead, TBody, TRow, Th, Td } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  initialContacts,
  initialDeals,
  contactStatusVariant,
  dealStageVariant,
  type Contact,
  type ContactStatus,
  type Deal,
} from "./data";

const contactSchema = z.object({
  name: z.string().min(1, "Name is required"),
  company: z.string().optional(),
  email: z.string().email("Enter a valid email").or(z.literal("")).optional(),
  phone: z.string().optional(),
  status: z.enum(["Lead", "Qualified", "Customer", "Inactive"]),
});
type ContactForm = z.infer<typeof contactSchema>;

const contactColumns: Column<Contact>[] = [
  { key: "no", header: "S.No", className: "hidden xl:table-cell" },
  {
    key: "name",
    header: "Name",
    sortable: true,
    sortValue: (r) => r.name,
    render: (r) => (
      <div className="flex items-center gap-2">
        <Avatar name={r.name} size="sm" />
        <span className="font-medium text-foreground">{r.name}</span>
      </div>
    ),
  },
  { key: "company", header: "Company", sortable: true, sortValue: (r) => r.company, className: "hidden md:table-cell" },
  { key: "status", header: "Status", render: (r) => <Badge variant={contactStatusVariant[r.status]}>{r.status}</Badge> },
  { key: "modified", header: "Modified", sortable: true, sortValue: (r) => r.modified, className: "hidden lg:table-cell" },
  {
    key: "actions",
    header: "Actions",
    render: () => (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="sm" aria-label="Actions"><MoreHorizontal className="size-4" /></Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem>View</DropdownMenuItem>
          <DropdownMenuItem>Edit</DropdownMenuItem>
          <DropdownMenuItem>Delete</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    ),
  },
];

export default function CrmPage() {
  const [contacts, setContacts] = useState<Contact[]>(initialContacts);
  const [deals] = useState<Deal[]>(initialDeals);
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState("all");
  const [addOpen, setAddOpen] = useState(false);
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", company: "", email: "", phone: "", status: "Lead" },
  });

  function openAdd() {
    reset();
    setAddOpen(true);
  }

  function onSubmit(data: ContactForm) {
    setContacts((prev) => [
      ...prev,
      {
        id: `c${Date.now()}`,
        no: prev.length + 1,
        name: data.name,
        company: data.company ?? "",
        role: "Contact",
        status: data.status as ContactStatus,
        modified: "Today",
        email: data.email ?? "",
        phone: data.phone ?? "",
      },
    ]);
    reset();
    setAddOpen(false);
  }

  const filteredContacts = useMemo(
    () =>
      contacts.filter(
        (c) =>
          (title === "" || `${c.name} ${c.company}`.toLowerCase().includes(title.toLowerCase())) &&
          (status === "all" || c.status === status)
      ),
    [contacts, title, status]
  );

  function clearFilters() {
    setTitle("");
    setStatus("all");
  }

  return (
    <div>
      <PageHeader title="CRM" description="Manage your contacts and deals">
        <Button onClick={openAdd}>
          <Plus className="size-4" /> Add Contact
        </Button>
      </PageHeader>

      <Tabs defaultValue="contacts">
        <TabsList>
          <TabsTrigger value="contacts">Contacts</TabsTrigger>
          <TabsTrigger value="deals">Deals</TabsTrigger>
        </TabsList>

        <TabsContent value="contacts">
          <Card>
            <CardHeader className="flex-wrap gap-3">
              <div className="grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto sm:flex-wrap sm:items-center">
                <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Search title…" className="col-span-2 w-full sm:col-auto sm:w-44" />
                <Select value={status} onValueChange={setStatus}>
                  <SelectTrigger className="w-full sm:w-40"><SelectValue placeholder="Status" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All statuses</SelectItem>
                    <SelectItem value="Lead">Lead</SelectItem>
                    <SelectItem value="Qualified">Qualified</SelectItem>
                    <SelectItem value="Customer">Customer</SelectItem>
                    <SelectItem value="Inactive">Inactive</SelectItem>
                  </SelectContent>
                </Select>
                <Input type="date" className="w-full sm:w-36" />
                <Button variant="outline" size="sm" className="w-full sm:w-auto"><Filter className="size-4" /> Filter</Button>
                <Button variant="ghost" size="sm" className="w-full sm:w-auto" onClick={clearFilters}><X className="size-4" /> Remove Filter</Button>
              </div>
              <div className="flex w-full justify-end sm:ms-auto sm:w-auto">
                <Button variant="outline" size="sm"><Download className="size-4" /> Export</Button>
              </div>
            </CardHeader>
            <CardContent>
              <DataTable
                columns={contactColumns}
                rows={filteredContacts}
                rowKey={(r) => r.id}
                pageSize={8}
                emptyTitle="No contacts match your filters"
              />
              <p className="mt-3 text-xs text-subtle-foreground">
                Showing {filteredContacts.length} of {contacts.length} contacts
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="deals">
          <Card>
            <CardHeader><CardTitle>Deal Pipeline</CardTitle></CardHeader>
            <CardContent>
              <Table>
                <THead>
                  <tr><Th className="hidden lg:table-cell">#</Th><Th>Deal</Th><Th className="hidden lg:table-cell">Company</Th><Th>Value</Th><Th>Stage</Th><Th className="hidden lg:table-cell">Close</Th></tr>
                </THead>
                <TBody>
                  {deals.map((d) => (
                    <TRow key={d.id}>
                      <Td className="hidden lg:table-cell">{d.no}</Td>
                      <Td className="font-medium text-foreground">{d.title}</Td>
                      <Td className="hidden lg:table-cell">{d.company}</Td>
                      <Td>{d.value}</Td>
                      <Td><Badge variant={dealStageVariant[d.stage]}>{d.stage}</Badge></Td>
                      <Td className="hidden lg:table-cell">{d.close}</Td>
                    </TRow>
                  ))}
                </TBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Dialog open={addOpen} onOpenChange={setAddOpen}>
        <DialogContent>
          <DialogTitle className="text-base font-semibold">Add Contact</DialogTitle>
          <form className="mt-4 flex flex-col gap-3" onSubmit={handleSubmit(onSubmit)} noValidate>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="contact-name" className="text-sm font-medium text-muted-foreground">
                Name
              </label>
              <Input
                id="contact-name"
                placeholder="Jane Doe"
                aria-invalid={errors.name ? true : undefined}
                aria-describedby={errors.name ? "contact-name-error" : undefined}
                {...register("name")}
              />
              {errors.name && (
                <p id="contact-name-error" role="alert" className="text-xs text-danger-foreground">
                  {errors.name.message}
                </p>
              )}
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="contact-company" className="text-sm font-medium text-muted-foreground">
                Company
              </label>
              <Input id="contact-company" placeholder="Acme Corp" {...register("company")} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="contact-email" className="text-sm font-medium text-muted-foreground">
                  Email
                </label>
                <Input
                  id="contact-email"
                  type="email"
                  placeholder="jane@acme.com"
                  aria-invalid={errors.email ? true : undefined}
                  aria-describedby={errors.email ? "contact-email-error" : undefined}
                  {...register("email")}
                />
                {errors.email && (
                  <p id="contact-email-error" role="alert" className="text-xs text-danger-foreground">
                    {errors.email.message}
                  </p>
                )}
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="contact-phone" className="text-sm font-medium text-muted-foreground">
                  Phone
                </label>
                <Input id="contact-phone" placeholder="+1 555 0100" {...register("phone")} />
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="contact-status" className="text-sm font-medium text-muted-foreground">
                Status
              </label>
              <Controller
                control={control}
                name="status"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger id="contact-status">
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Lead">Lead</SelectItem>
                      <SelectItem value="Qualified">Qualified</SelectItem>
                      <SelectItem value="Customer">Customer</SelectItem>
                      <SelectItem value="Inactive">Inactive</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
            </div>
            <div className="mt-2 flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => setAddOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Add Contact</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}