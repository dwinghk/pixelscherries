import { useMemo, useState } from "react";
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
  type Deal,
} from "./data";

const contactColumns: Column<Contact>[] = [
  { key: "no", header: "S.No" },
  {
    key: "name",
    header: "Name",
    sortable: true,
    sortValue: (r) => r.name,
    render: (r) => (
      <div className="flex items-center gap-2">
        <Avatar name={r.name} size="sm" />
        <span className="font-medium text-sm-900 dark:text-sm-100">{r.name}</span>
      </div>
    ),
  },
  { key: "company", header: "Company", sortable: true, sortValue: (r) => r.company },
  { key: "status", header: "Status", render: (r) => <Badge variant={contactStatusVariant[r.status]}>{r.status}</Badge> },
  { key: "modified", header: "Modified", sortable: true, sortValue: (r) => r.modified },
  {
    key: "actions",
    header: "Actions",
    render: () => (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="sm" aria-label="Actions"><MoreHorizontal className="h-4 w-4" /></Button>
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
        <Button onClick={() => setAddOpen(true)}>
          <Plus className="h-4 w-4" /> Add Contact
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
              <div className="flex flex-wrap items-center gap-2">
                <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Search title…" className="w-44" />
                <Select value={status} onValueChange={setStatus}>
                  <SelectTrigger className="w-40"><SelectValue placeholder="Status" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All statuses</SelectItem>
                    <SelectItem value="Lead">Lead</SelectItem>
                    <SelectItem value="Qualified">Qualified</SelectItem>
                    <SelectItem value="Customer">Customer</SelectItem>
                    <SelectItem value="Inactive">Inactive</SelectItem>
                  </SelectContent>
                </Select>
                <Input type="date" className="w-36" />
                <Button variant="outline" size="sm"><Filter className="h-4 w-4" /> Filter</Button>
                <Button variant="ghost" size="sm" onClick={clearFilters}><X className="h-4 w-4" /> Remove Filter</Button>
              </div>
              <div className="ml-auto flex items-center gap-2">
                <Button variant="outline" size="sm"><Download className="h-4 w-4" /> Export</Button>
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
              <p className="mt-3 text-xs text-sm-400">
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
                  <tr><Th>#</Th><Th>Deal</Th><Th>Company</Th><Th>Value</Th><Th>Stage</Th><Th>Close</Th></tr>
                </THead>
                <TBody>
                  {deals.map((d) => (
                    <TRow key={d.id}>
                      <Td>{d.no}</Td>
                      <Td className="font-medium text-sm-900 dark:text-sm-100">{d.title}</Td>
                      <Td>{d.company}</Td>
                      <Td>{d.value}</Td>
                      <Td><Badge variant={dealStageVariant[d.stage]}>{d.stage}</Badge></Td>
                      <Td>{d.close}</Td>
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
          <form
            className="mt-4 flex flex-col gap-3"
            onSubmit={(e) => {
              e.preventDefault();
              const form = new FormData(e.currentTarget);
              const name = String(form.get("name") || "");
              const company = String(form.get("company") || "");
              const status = (form.get("status") as Contact["status"]) || "Lead";
              setContacts((prev) => [
                ...prev,
                {
                  id: `c${Date.now()}`,
                  no: prev.length + 1,
                  name,
                  company,
                  role: "Contact",
                  status,
                  modified: "Today",
                  email: String(form.get("email") || ""),
                  phone: String(form.get("phone") || ""),
                },
              ]);
              setAddOpen(false);
            }}
          >
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-sm-600 dark:text-sm-300">Name</label>
              <Input name="name" required placeholder="Jane Doe" />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-sm-600 dark:text-sm-300">Company</label>
              <Input name="company" placeholder="Acme Corp" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-sm-600 dark:text-sm-300">Email</label>
                <Input name="email" type="email" placeholder="jane@acme.com" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-sm-600 dark:text-sm-300">Phone</label>
                <Input name="phone" placeholder="+1 555 0100" />
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-sm-600 dark:text-sm-300">Status</label>
              <Select name="status" defaultValue="Lead">
                <SelectTrigger><SelectValue placeholder="Status" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Lead">Lead</SelectItem>
                  <SelectItem value="Qualified">Qualified</SelectItem>
                  <SelectItem value="Customer">Customer</SelectItem>
                  <SelectItem value="Inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="mt-2 flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => setAddOpen(false)}>Cancel</Button>
              <Button type="submit">Add Contact</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}