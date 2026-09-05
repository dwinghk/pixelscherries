import { Pencil, Trash2 } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, THead, TBody, TRow, Th, Td } from "@/components/ui/table";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { IconButton } from "@/components/ui/icon-button";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-6">
      <h3 className="mb-3 text-sm font-semibold text-sm-900 dark:text-sm-100">{title}</h3>
      {children}
    </div>
  );
}

const users = [
  { id: "1", name: "Melissa Smith", role: "UI Developer", status: "Active" },
  { id: "2", name: "Jason Momoa", role: "React Developer", status: "Active" },
  { id: "3", name: "Kamala Hars", role: "Testing", status: "Pending" },
  { id: "4", name: "Diego Sanch", role: "Angular Developer", status: "Inactive" },
];

const statusVariant: Record<string, "success" | "warning" | "neutral"> = {
  Active: "success",
  Pending: "warning",
  Inactive: "neutral",
};

function BasicTable() {
  return (
    <Card>
      <CardHeader><CardTitle>Basic Table</CardTitle></CardHeader>
      <CardContent>
        <Table>
          <THead>
            <tr>
              <Th>Name</Th>
              <Th>Role</Th>
              <Th>Status</Th>
            </tr>
          </THead>
          <TBody>
            {users.map((u) => (
              <TRow key={u.id}>
                <Td className="font-medium text-sm-900 dark:text-sm-100">{u.name}</Td>
                <Td>{u.role}</Td>
                <Td><Badge variant={statusVariant[u.status]}>{u.status}</Badge></Td>
              </TRow>
            ))}
          </TBody>
        </Table>
      </CardContent>
    </Card>
  );
}

function TableWithAvatars() {
  return (
    <Card>
      <CardHeader><CardTitle>With Avatars</CardTitle></CardHeader>
      <CardContent>
        <Table>
          <THead>
            <tr>
              <Th>Member</Th>
              <Th>Role</Th>
            </tr>
          </THead>
          <TBody>
            {users.map((u) => (
              <TRow key={u.id}>
                <Td>
                  <div className="flex items-center gap-3">
                    <Avatar name={u.name} size="sm" />
                    <span className="font-medium text-sm-900 dark:text-sm-100">{u.name}</span>
                  </div>
                </Td>
                <Td>{u.role}</Td>
              </TRow>
            ))}
          </TBody>
        </Table>
      </CardContent>
    </Card>
  );
}

function TableWithProgress() {
  const projects = [
    { id: "1", name: "Home Page", progress: 61 },
    { id: "2", name: "Landing Design", progress: 95 },
    { id: "3", name: "Documentation", progress: 50 },
    { id: "4", name: "New Template", progress: 100 },
  ];
  return (
    <Card>
      <CardHeader><CardTitle>With Progress</CardTitle></CardHeader>
      <CardContent>
        <Table>
          <THead>
            <tr>
              <Th>Project</Th>
              <Th className="w-64">Progress</Th>
            </tr>
          </THead>
          <TBody>
            {projects.map((p) => (
              <TRow key={p.id}>
                <Td className="font-medium text-sm-900 dark:text-sm-100">{p.name}</Td>
                <Td>
                  <div className="flex items-center gap-3">
                    <Progress value={p.progress} className="h-1.5" />
                    <span className="w-9 text-right text-xs text-sm-400">{p.progress}%</span>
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

function TableWithActions() {
  return (
    <Card>
      <CardHeader><CardTitle>With Actions</CardTitle></CardHeader>
      <CardContent>
        <Table>
          <THead>
            <tr>
              <Th>Name</Th>
              <Th className="w-28">Actions</Th>
            </tr>
          </THead>
          <TBody>
            {users.map((u) => (
              <TRow key={u.id}>
                <Td className="font-medium text-sm-900 dark:text-sm-100">{u.name}</Td>
                <Td>
                  <div className="flex items-center gap-1">
                    <IconButton aria-label="Edit"><Pencil className="h-4 w-4" /></IconButton>
                    <IconButton aria-label="Delete"><Trash2 className="h-4 w-4" /></IconButton>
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

function StripedTable() {
  return (
    <Card>
      <CardHeader><CardTitle>Striped</CardTitle></CardHeader>
      <CardContent>
        <Table>
          <THead>
            <tr>
              <Th>#</Th>
              <Th>Name</Th>
              <Th>Role</Th>
            </tr>
          </THead>
          <TBody className="[&>tr:nth-child(odd)]:bg-sm-50 dark:[&>tr:nth-child(odd)]:bg-sm-800/30">
            {users.map((u, i) => (
              <TRow key={u.id}>
                <Td>{i + 1}</Td>
                <Td className="font-medium text-sm-900 dark:text-sm-100">{u.name}</Td>
                <Td>{u.role}</Td>
              </TRow>
            ))}
          </TBody>
        </Table>
      </CardContent>
    </Card>
  );
}

function BorderedTable() {
  return (
    <Card>
      <CardHeader><CardTitle>Bordered</CardTitle></CardHeader>
      <CardContent>
        <Table className="border border-sm-200 dark:border-sm-800 [&_th]:border [&_td]:border [&_th]:border-sm-200 [&_td]:border-sm-100 dark:[&_th]:border-sm-800 dark:[&_td]:border-sm-800">
          <THead>
            <tr>
              <Th>Name</Th>
              <Th>Role</Th>
            </tr>
          </THead>
          <TBody>
            {users.slice(0, 3).map((u) => (
              <TRow key={u.id}>
                <Td className="font-medium text-sm-900 dark:text-sm-100">{u.name}</Td>
                <Td>{u.role}</Td>
              </TRow>
            ))}
          </TBody>
        </Table>
      </CardContent>
    </Card>
  );
}

export default function BasicTablesPage() {
  return (
    <div>
      <PageHeader title="Basic Tables" description="Simple tables with badges, avatars, progress and actions" />

      <Section title="Table Examples">
        <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
          <BasicTable />
          <TableWithAvatars />
          <TableWithProgress />
          <TableWithActions />
          <StripedTable />
          <BorderedTable />
        </div>
      </Section>
    </div>
  );
}