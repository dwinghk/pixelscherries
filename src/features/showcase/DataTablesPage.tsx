import { useMemo, useState } from "react";
import { Download, MoreHorizontal } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DataTable, type Column } from "@/components/ui/data-table";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface Row {
  id: string;
  name: string;
  role: string;
  status: "Active" | "Pending" | "Inactive";
  score: number;
  date: string;
}

const data: Row[] = [
  { id: "1", name: "Melissa Smith", role: "UI Developer", status: "Active", score: 4.8, date: "2023-01-10" },
  { id: "2", name: "Jason Momoa", role: "React Developer", status: "Active", score: 4.6, date: "2023-02-04" },
  { id: "3", name: "Kamala Hars", role: "Testing", status: "Pending", score: 3.9, date: "2023-02-14" },
  { id: "4", name: "Diego Sanch", role: "Angular Developer", status: "Active", score: 4.2, date: "2023-03-01" },
  { id: "5", name: "Jake Sully", role: "Web Designer", status: "Inactive", score: 3.5, date: "2023-03-08" },
  { id: "6", name: "Ava Thompson", role: "Product Manager", status: "Active", score: 4.9, date: "2023-03-15" },
  { id: "7", name: "Liam Chen", role: "Backend Developer", status: "Pending", score: 4.1, date: "2023-03-22" },
  { id: "8", name: "Sofia Reyes", role: "QA Engineer", status: "Active", score: 4.4, date: "2023-04-01" },
  { id: "9", name: "Noah Kim", role: "DevOps", status: "Inactive", score: 3.7, date: "2023-04-10" },
  { id: "10", name: "Emma Wilson", role: "Designer", status: "Active", score: 4.7, date: "2023-04-18" },
  { id: "11", name: "Oliver Brown", role: "Data Analyst", status: "Pending", score: 4.0, date: "2023-05-02" },
  { id: "12", name: "Mia Garcia", role: "Support", status: "Active", score: 4.3, date: "2023-05-09" },
  { id: "13", name: "Ethan Patel", role: "Mobile Developer", status: "Active", score: 4.5, date: "2023-05-16" },
  { id: "14", name: "Lucas Nguyen", role: "SRE", status: "Inactive", score: 3.8, date: "2023-05-23" },
  { id: "15", name: "Isabella Rossi", role: "UX Researcher", status: "Active", score: 4.6, date: "2023-06-01" },
  { id: "16", name: "James Lee", role: "Frontend Developer", status: "Pending", score: 4.2, date: "2023-06-08" },
  { id: "17", name: "Charlotte Kim", role: "Marketing", status: "Active", score: 4.1, date: "2023-06-15" },
  { id: "18", name: "Benjamin Clark", role: "Security", status: "Inactive", score: 3.6, date: "2023-06-22" },
  { id: "19", name: "Amelia Torres", role: "Product Designer", status: "Active", score: 4.8, date: "2023-07-01" },
  { id: "20", name: "Henry Adams", role: "Tech Lead", status: "Active", score: 4.9, date: "2023-07-08" },
];

const statusVariant: Record<Row["status"], "success" | "warning" | "neutral"> = {
  Active: "success",
  Pending: "warning",
  Inactive: "neutral",
};

const columns: Column<Row>[] = [
  {
    key: "name",
    header: "Name",
    sortable: true,
    sortValue: (r) => r.name,
    render: (r) => (
      <div className="flex items-center gap-3">
        <Avatar name={r.name} size="sm" />
        <span className="font-medium text-foreground">{r.name}</span>
      </div>
    ),
  },
  { key: "role", header: "Role", sortable: true, sortValue: (r) => r.role, className: "hidden md:table-cell" },
  { key: "status", header: "Status", render: (r) => <Badge variant={statusVariant[r.status]}>{r.status}</Badge> },
  { key: "score", header: "Score", sortable: true, sortValue: (r) => r.score, className: "hidden sm:table-cell" },
  { key: "date", header: "Date", sortable: true, sortValue: (r) => r.date, className: "hidden lg:table-cell" },
];

function BasicTable() {
  return (
    <Card>
      <CardHeader><CardTitle>Sorting & Pagination</CardTitle></CardHeader>
      <CardContent>
        <DataTable columns={columns} rows={data} rowKey={(r) => r.id} pageSize={8} />
      </CardContent>
    </Card>
  );
}

function SearchTable() {
  const [query, setQuery] = useState("");
  const rows = useMemo(
    () => data.filter((r) => `${r.name} ${r.role}`.toLowerCase().includes(query.toLowerCase())),
    [query]
  );
  return (
    <Card>
      <CardHeader>
        <CardTitle>With Search</CardTitle>
        <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search…" className="w-full sm:w-48" />
      </CardHeader>
      <CardContent>
        <DataTable columns={columns} rows={rows} rowKey={(r) => r.id} pageSize={8} emptyTitle="No results found" />
      </CardContent>
    </Card>
  );
}

function SelectionTable() {
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const toggle = (row: Row) =>
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(row.id)) next.delete(row.id);
      else next.add(row.id);
      return next;
    });
  return (
    <Card>
      <CardHeader>
        <CardTitle>With Selection</CardTitle>
        {selected.size > 0 && (
          <div className="flex items-center gap-2">
            <span className="text-xs text-subtle-foreground">{selected.size} selected</span>
            <Button variant="outline" size="sm"><Download className="size-3.5" /> Export</Button>
          </div>
        )}
      </CardHeader>
      <CardContent>
        <DataTable
          columns={columns}
          rows={data}
          rowKey={(r) => r.id}
          pageSize={8}
          selectable
          selectedKeys={selected}
          onToggleRow={toggle}
        />
      </CardContent>
    </Card>
  );
}

function ActionTable() {
  return (
    <Card>
      <CardHeader><CardTitle>With Row Actions</CardTitle></CardHeader>
      <CardContent>
        <DataTable
          columns={[
            ...columns,
            {
              key: "actions",
              header: "",
              render: () => (
                <div className="flex justify-end">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm" aria-label="Actions"><MoreHorizontal className="size-4" /></Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>Edit</DropdownMenuItem>
                      <DropdownMenuItem>Duplicate</DropdownMenuItem>
                      <DropdownMenuItem>Delete</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              ),
            },
          ]}
          rows={data.slice(0, 12)}
          rowKey={(r) => r.id}
          pageSize={6}
        />
      </CardContent>
    </Card>
  );
}

export default function DataTablesPage() {
  return (
    <div>
      <PageHeader title="Data Tables" description="Tables with sorting, pagination, search, selection and actions" />
      <div className="grid grid-cols-1 gap-4">
        <BasicTable />
        <SearchTable />
        <SelectionTable />
        <ActionTable />
      </div>
    </div>
  );
}