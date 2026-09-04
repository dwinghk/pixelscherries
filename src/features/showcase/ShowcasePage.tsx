import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DataTable, type Column } from "@/components/ui/data-table";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

const rows = [
  { id: "1", name: "Ada Lovelace", role: "Founder", score: 4.8 },
  { id: "2", name: "Grace Hopper", role: "Engineer", score: 4.6 },
  { id: "3", name: "Alan Turing", role: "CTO", score: 4.9 },
];

const columns: Column<(typeof rows)[number]>[] = [
  { key: "name", header: "Name", sortable: true, sortValue: (r) => r.name },
  { key: "role", header: "Role" },
  { key: "score", header: "Score", sortable: true, sortValue: (r) => r.score, render: (r) => <Badge variant="brand">{r.score}</Badge> },
];

export default function ShowcasePage() {
  return (
    <div>
      <PageHeader title="UI Components" description="Living documentation of the design system" />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>Buttons</CardTitle></CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            <Button>Primary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="danger">Danger</Button>
            <Button variant="subtle">Subtle</Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Tabs</CardTitle></CardHeader>
          <CardContent>
            <Tabs defaultValue="a">
              <TabsList><TabsTrigger value="a">One</TabsTrigger><TabsTrigger value="b">Two</TabsTrigger></TabsList>
              <TabsContent value="a">Content one</TabsContent>
              <TabsContent value="b">Content two</TabsContent>
            </Tabs>
          </CardContent>
        </Card>
        <Card className="lg:col-span-2">
          <CardHeader><CardTitle>Data Table</CardTitle></CardHeader>
          <CardContent>
            <DataTable columns={columns} rows={rows} rowKey={(r) => r.id} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
