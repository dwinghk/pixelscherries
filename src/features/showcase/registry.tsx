import type { ReactNode } from "react";
import { useState } from "react";
import { Plus, Bell } from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { IconButton } from "@/components/ui/icon-button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogTrigger, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Drawer, DrawerContent, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { DataTable, type Column } from "@/components/ui/data-table";
import { DatePicker } from "@/components/ui/date-picker";
import { EmptyState } from "@/components/ui/empty-state";
import { FileDropzone } from "@/components/ui/file-dropzone";
import { KpiStatCard } from "@/components/ui/kpi-stat-card";
import { Pagination } from "@/components/ui/pagination";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { Spinner } from "@/components/ui/spinner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { ToastProvider, useToast } from "@/components/ui/toast-provider";
import { componentList } from "./components-list";

export interface ComponentEntry {
  id: string;
  label: string;
  description: string;
  demo: ReactNode;
}

function ToastDemo() {
  const { toast } = useToast();
  return <Button onClick={() => toast("This is a toast notification")}>Show toast</Button>;
}

const tableRows = [
  { id: "1", name: "Ada Lovelace", role: "Founder", score: 4.8 },
  { id: "2", name: "Grace Hopper", role: "Engineer", score: 4.6 },
  { id: "3", name: "Alan Turing", role: "CTO", score: 4.9 },
];
const tableColumns: Column<(typeof tableRows)[number]>[] = [
  { key: "name", header: "Name", sortable: true, sortValue: (r) => r.name },
  { key: "role", header: "Role" },
  { key: "score", header: "Score", sortable: true, sortValue: (r) => r.score },
];

function ConfirmDialogDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="danger" onClick={() => setOpen(true)}>Delete item</Button>
      <ConfirmDialog
        open={open}
        title="Delete item?"
        description="This action cannot be undone."
        confirmLabel="Delete"
        cancelLabel="Cancel"
        onConfirm={() => setOpen(false)}
        onCancel={() => setOpen(false)}
      />
    </>
  );
}

const descriptions: Record<string, string> = {
  alerts: "Contextual feedback messages.",
  avatar: "User avatars with initials fallback.",
  badge: "Status labels and notification bubbles.",
  breadcrumb: "Navigation trail of parent pages.",
  buttons: "Actions and buttons in all variants.",
  cards: "Containers for content and data.",
  "checkbox-radio": "Selection controls.",
  "confirm-dialog": "Confirm destructive or important actions.",
  "data-table": "Sortable, paginated tables.",
  "date-picker": "Pick a single date from a calendar popover.",
  dialog: "Centered modal overlay.",
  drawer: "Side panel that slides in from the right.",
  "dropdown-menu": "Menu triggered by a click.",
  "empty-state": "Friendly placeholder for empty data.",
  "file-dropzone": "Drag-and-drop file upload.",
  inputs: "Text inputs, textarea and select.",
  issues: "Jira-style issue cards, columns and inline add.",
  "text-editor": "Rich-text editor with a formatting toolbar.",
  "kpi-card": "Metric card with trend indicator.",
  pagination: "Page navigation controls.",
  progress: "Progress bar indicator.",
  skeleton: "Loading placeholder.",
  spinner: "Loading indicators.",
  tabs: "Switch between grouped content.",
  toasts: "Transient notification messages.",
  tooltip: "Contextual hover hints.",
  "form-layouts": "Common form layout patterns.",
  images: "Responsive images with shapes and object-fit.",
  "basic-tables": "Simple tables with cells, badges and actions.",
};

const demos: Record<string, ReactNode> = {
  alerts: (
    <div className="flex flex-col gap-3">
      <Alert variant="info">This is an informational alert.</Alert>
      <Alert variant="success" appearance="solid">Your changes have been saved.</Alert>
      <Alert variant="warning" appearance="outline">Please review before proceeding.</Alert>
      <Alert variant="danger">An error occurred while processing.</Alert>
    </div>
  ),
  avatar: (
    <div className="flex items-center gap-3">
      <Avatar name="Melissa Smith" size="sm" />
      <Avatar name="Jason Momoa" />
      <Avatar name="Kamala Hars" size="lg" />
    </div>
  ),
  badge: (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap gap-2">
        <Badge>Neutral</Badge>
        <Badge variant="brand">Brand</Badge>
        <Badge variant="success">Success</Badge>
        <Badge variant="warning">Warning</Badge>
        <Badge variant="danger">Danger</Badge>
        <Badge variant="info">Info</Badge>
      </div>
      <div className="flex flex-wrap items-center gap-6">
        <Badge content={9}>
          <Avatar name="Melissa Smith" size="sm" />
        </Badge>
        <Badge content={150}>
          <Avatar name="Jason Momoa" size="sm" />
        </Badge>
        <Badge dot>
          <Avatar name="Kamala Hars" size="sm" />
        </Badge>
        <Badge content="New">
          <Bell className="h-5 w-5" />
        </Badge>
        <Badge variant="brand" content={9}>
          <Bell className="h-5 w-5" />
        </Badge>
        <Badge variant="info" content={5} />
      </div>
    </div>
  ),
  breadcrumb: (
    <Breadcrumb
      items={[
        { label: "Home", href: "/dashboards/analytics" },
        { label: "Components" },
      ]}
    />
  ),
  buttons: (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-2">
        <Button>Primary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="subtle">Subtle</Button>
        <Button variant="danger">Danger</Button>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm">Small</Button>
        <Button size="md">Medium</Button>
        <Button size="lg">Large</Button>
        <IconButton aria-label="Add"><Plus className="h-4 w-4" /></IconButton>
      </div>
    </div>
  ),
  cards: (
    <Card className="max-w-md">
      <CardHeader>
        <CardTitle>Project Card</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-sm-500">A reusable content container with header, title and body.</p>
      </CardContent>
    </Card>
  ),
  "checkbox-radio": (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <Checkbox defaultChecked />
        <Checkbox defaultChecked color="success" />
        <Checkbox checked="indeterminate" color="warning" />
        <Checkbox disabled />
        <span className="text-sm text-sm-600">Checkbox</span>
      </div>
      <RadioGroup defaultValue="a">
        <div className="flex items-center gap-2">
          <RadioGroupItem value="a" id="ra" color="info" />
          <label htmlFor="ra" className="text-sm text-sm-600">Option A</label>
        </div>
        <div className="flex items-center gap-2">
          <RadioGroupItem value="b" id="rb" />
          <label htmlFor="rb" className="text-sm text-sm-600">Option B</label>
        </div>
      </RadioGroup>
      <div className="flex items-center gap-3">
        <Switch defaultChecked />
        <Switch size="lg" color="danger" />
        <span className="text-sm text-sm-600">Switch</span>
      </div>
    </div>
  ),
  "confirm-dialog": <ConfirmDialogDemo />,
  "data-table": <DataTable columns={tableColumns} rows={tableRows} rowKey={(r) => r.id} />,
  "date-picker": <DatePicker value={new Date(2026, 9, 15)} onChange={() => {}} className="max-w-xs" />,
  dialog: (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Open dialog</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogTitle>Edit profile</DialogTitle>
        <DialogDescription className="text-sm text-sm-500">Modal content goes here.</DialogDescription>
      </DialogContent>
    </Dialog>
  ),
  drawer: (
    <Drawer>
      <DrawerTrigger asChild>
        <Button variant="outline">Open drawer</Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerTitle className="px-5 pt-5 text-sm font-semibold">Details</DrawerTitle>
        <p className="px-5 py-3 text-sm text-sm-500">Drawer content goes here.</p>
      </DrawerContent>
    </Drawer>
  ),
  "dropdown-menu": (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        <DropdownMenuItem>Profile</DropdownMenuItem>
        <DropdownMenuItem>Settings</DropdownMenuItem>
        <DropdownMenuItem>Log out</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
  "empty-state": (
    <EmptyState
      icon={<Bell className="h-8 w-8" />}
      title="Nothing here yet"
      description="Get started by adding your first record."
    />
  ),
  "file-dropzone": <FileDropzone onFiles={() => {}} />,
  inputs: (
    <div className="flex max-w-md flex-col gap-3">
      <Input placeholder="Text input" />
      <Textarea placeholder="Textarea" />
      <Select defaultValue="option-1">
        <SelectTrigger>
          <SelectValue placeholder="Select an option" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="option-1">Option 1</SelectItem>
          <SelectItem value="option-2">Option 2</SelectItem>
          <SelectItem value="option-3">Option 3</SelectItem>
        </SelectContent>
      </Select>
    </div>
  ),
  "kpi-card": (
    <div className="grid max-w-xl grid-cols-1 gap-4 sm:grid-cols-2">
      <KpiStatCard label="Revenue" value="$42,500" delta="+12.1%" trend="up" />
      <KpiStatCard label="Conversion" value="3.9%" delta="-0.4%" trend="down" />
    </div>
  ),
  pagination: <Pagination page={1} pageSize={5} total={25} onPageChange={() => {}} />,
  progress: (
    <div className="flex w-full max-w-md flex-col gap-3">
      <Progress value={25} />
      <Progress value={60} color="success" showLabel />
      <Progress value={90} color="warning" striped showLabel />
      <Progress indeterminate aria-label="Loading" />
    </div>
  ),
  skeleton: (
    <div className="flex w-full max-w-md flex-col gap-3">
      <Skeleton className="h-4 w-1/3" />
      <Skeleton className="h-10 w-full" />
      <Skeleton className="h-10 w-2/3" />
    </div>
  ),
  spinner: <Spinner />,
  tabs: (
    <Tabs defaultValue="overview">
      <TabsList>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="activity">Activity</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">Overview content.</TabsContent>
      <TabsContent value="activity">Activity content.</TabsContent>
    </Tabs>
  ),
  toasts: (
    <ToastProvider>
      <ToastDemo />
    </ToastProvider>
  ),
  tooltip: (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline">Hover me</Button>
        </TooltipTrigger>
        <TooltipContent>Tooltip text</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  ),
};

export const componentEntries: ComponentEntry[] = componentList.map((c) => ({
  ...c,
  description: descriptions[c.id],
  demo: demos[c.id],
}));