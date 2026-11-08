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
  colors: "Semantic surfaces, theme colors, statuses and accent palettes.",
  typography: "Type scale, headings, prose and inline elements.",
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

const themeSwatches = [
  {
    name: "Primary",
    solid: "bg-primary",
    solidText: "text-primary-foreground",
    soft: "bg-primary-soft",
    softText: "text-primary-text",
    token: "bg-primary",
  },
  {
    name: "Secondary",
    solid: "bg-secondary",
    solidText: "text-secondary-contrast",
    soft: "bg-secondary-soft",
    softText: "text-secondary-foreground",
    token: "bg-secondary",
  },
  {
    name: "Success",
    solid: "bg-success",
    solidText: "text-success-contrast",
    soft: "bg-success-soft",
    softText: "text-success-foreground",
    token: "bg-success",
  },
  {
    name: "Warning",
    solid: "bg-warning",
    solidText: "text-warning-contrast",
    soft: "bg-warning-soft",
    softText: "text-warning-foreground",
    token: "bg-warning",
  },
  {
    name: "Danger",
    solid: "bg-danger",
    solidText: "text-danger-contrast",
    soft: "bg-danger-soft",
    softText: "text-danger-foreground",
    token: "bg-danger",
  },
  {
    name: "Info",
    solid: "bg-info",
    solidText: "text-info-contrast",
    soft: "bg-info-soft",
    softText: "text-info-foreground",
    token: "bg-info",
  },
];

const surfaceSwatches = [
  { name: "Canvas", token: "bg-canvas", swatch: "bg-canvas" },
  { name: "Surface", token: "bg-surface", swatch: "bg-surface" },
  { name: "Surface subtle", token: "bg-surface-subtle", swatch: "bg-surface-subtle" },
  { name: "Surface muted", token: "bg-surface-muted", swatch: "bg-surface-muted" },
  { name: "Border", token: "border-border", swatch: "bg-border" },
  { name: "Border strong", token: "border-border-strong", swatch: "bg-border-strong" },
  { name: "Foreground", token: "text-foreground", swatch: "bg-foreground" },
  { name: "Body", token: "text-body", swatch: "bg-body" },
  { name: "Muted", token: "text-muted-foreground", swatch: "bg-muted-foreground" },
  { name: "Subtle", token: "text-subtle-foreground", swatch: "bg-subtle-foreground" },
  { name: "Inverse", token: "bg-inverse-surface", swatch: "bg-inverse-surface" },
];

const accentSwatches = [
  { name: "Sunset", bright: "#f59e0b", strong: "#b45309" },
  { name: "Ocean", bright: "#06b6d4", strong: "#0e7490" },
  { name: "Violet", bright: "#6366f1", strong: "#4f46e5" },
  { name: "Forest", bright: "#14b8a6", strong: "#0f766e" },
  { name: "Candy", bright: "#ec4899", strong: "#be185d" },
];

const chartSwatches = ["bg-chart-1", "bg-chart-2", "bg-chart-3", "bg-chart-4", "bg-chart-5", "bg-chart-6"];

const demos: Record<string, ReactNode> = {
  colors: (
    <div className="flex flex-col gap-10">
      <section>
        <p className="ui-caption font-medium uppercase tracking-wider text-subtle-foreground">Theme colors</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Solid fills use contrast-safe values. Soft fills pair with the matching foreground token.
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {themeSwatches.map((color) => (
            <div key={color.name} className="overflow-hidden rounded-lg border border-border">
              <div className={`flex h-24 flex-col justify-between p-4 ${color.solid} ${color.solidText}`}>
                <span className="text-sm font-semibold">{color.name}</span>
                <span className="font-mono ui-micro opacity-80">{color.token}</span>
              </div>
              <div className={`flex items-center justify-between gap-2 px-4 py-2 text-xs ${color.soft} ${color.softText}`}>
                <span>Soft pair</span>
                <span className="font-mono">soft + foreground</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <p className="ui-caption font-medium uppercase tracking-wider text-subtle-foreground">Surfaces & text</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {surfaceSwatches.map((token) => (
            <div key={token.name} className="rounded-lg border border-border bg-surface p-2">
              <div className={`h-10 rounded border border-border ${token.swatch}`} />
              <p className="mt-2 text-xs font-medium text-foreground">{token.name}</p>
              <code className="ui-micro text-muted-foreground">{token.token}</code>
            </div>
          ))}
        </div>
      </section>

      <section>
        <p className="ui-caption font-medium uppercase tracking-wider text-subtle-foreground">Accent themes</p>
        <div className="mt-4 flex flex-wrap gap-6">
          {accentSwatches.map((accent) => (
            <div key={accent.name} className="flex flex-col items-center gap-2">
              <div className="flex">
                <span className="size-9 rounded-full ring-1 ring-border" style={{ backgroundColor: accent.bright }} />
                <span className="-ms-2 size-9 rounded-full ring-2 ring-surface" style={{ backgroundColor: accent.strong }} />
              </div>
              <span className="text-xs font-medium text-foreground">{accent.name}</span>
              <span className="font-mono ui-micro text-muted-foreground">
                {accent.bright} / {accent.strong}
              </span>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          Bright accents are for charts and decorative swatches. Primary actions and accent text use the strong value.
        </p>
      </section>

      <section>
        <p className="ui-caption font-medium uppercase tracking-wider text-subtle-foreground">Chart colors</p>
        <div className="mt-4 flex flex-wrap gap-3">
          {chartSwatches.map((token, index) => (
            <div key={token} className="flex flex-col items-center gap-1.5">
              <span className={`size-12 rounded-lg ${token}`} />
              <span className="font-mono ui-micro text-muted-foreground">chart-{index + 1}</span>
            </div>
          ))}
        </div>
      </section>

      <p className="rounded-lg border border-border bg-surface-subtle p-3 text-xs text-muted-foreground">
        Semantic tokens adapt to dark mode automatically. Prefer them over raw Tailwind palette classes; use raw
        colors only for decorative illustrations.
      </p>
    </div>
  ),
  typography: (
    <div className="flex flex-col gap-10">
      <section>
        <p className="ui-caption font-medium uppercase tracking-wider text-subtle-foreground">Display / marketing</p>
        <div className="mt-3 flex flex-col gap-2">
          <p className="display-5">Display 5</p>
          <p className="display-6">Display 6</p>
        </div>
      </section>

      <section>
        <p className="ui-caption font-medium uppercase tracking-wider text-subtle-foreground">Heading scale</p>
        <div className="mt-3 flex flex-col gap-2">
          <p className="h1">Heading 1 / page</p>
          <p className="h2">Heading 2 / section</p>
          <p className="h3">Heading 3 / subsection</p>
          <p className="h4">Heading 4</p>
          <p className="h5">Heading 5</p>
          <p className="h6">Heading 6</p>
        </div>
      </section>

      <section>
        <p className="ui-caption font-medium uppercase tracking-wider text-subtle-foreground">Admin UI scale</p>
        <div className="mt-3 flex flex-col gap-2">
          <p className="ui-title text-foreground">Page title · 20 / 700</p>
          <p className="ui-card-title text-foreground">Card title · 14 / 600</p>
          <p className="ui-body text-foreground">Body · 14 / 400</p>
          <p className="ui-caption text-muted-foreground">Caption · 12 / 400</p>
          <p className="ui-micro text-subtle-foreground">Micro · 11 / 500</p>
        </div>
      </section>

      <section>
        <p className="ui-caption font-medium uppercase tracking-wider text-subtle-foreground">Weights</p>
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-foreground">
          <span className="font-light">Light 300</span>
          <span className="font-normal">Normal 400</span>
          <span className="font-medium">Medium 500</span>
          <span className="font-semibold">Semibold 600</span>
          <span className="font-bold">Bold 700</span>
        </div>
      </section>

      <section>
        <p className="ui-caption font-medium uppercase tracking-wider text-subtle-foreground">Prose</p>
        <div className="prose mt-3">
          <h2>Build once, read everywhere</h2>
          <p className="lead">
            A consistent type scale makes long-form content feel calm and predictable across every surface.
          </p>
          <p>
            Body copy sits at <strong>16px with 1.65 line-height</strong>. Use{" "}
            <a href="#">links</a>, <em>emphasis</em>, <code>inline code</code>,{" "}
            <mark>highlights</mark>, and <small>small print</small> sparingly and semantically.
          </p>
          <h3>Lists and quotes</h3>
          <ul>
            <li>Use the content scale for articles, documentation and rich text.</li>
            <li>Keep app chrome on the compact UI scale.</li>
            <li>Never skip heading levels.</li>
          </ul>
          <blockquote>
            <p>Typography is the craft of endowing human language with a durable visual form.</p>
            <footer className="blockquote-footer">
              Robert Bringhurst in <cite> The Elements of Typographic Style</cite>
            </footer>
          </blockquote>
          <hr />
          <p>
            Keyboard hints use <kbd className="rounded border border-border-strong bg-surface-muted px-1.5 py-0.5 font-mono text-xs">⌘ K</kbd> and code blocks stay
            monospaced:
          </p>
          <pre>
            <code>{`const scale = {\n  body: "1rem / 1.65",\n  ui: "0.875rem / 1.25",\n};`}</code>
          </pre>
          <p className="text-muted">Muted text for secondary information and metadata.</p>
          <ul className="list-inline">
            <li className="list-inline-item">Inline list</li>
            <li className="list-inline-item">Second item</li>
            <li className="list-inline-item">Third item</li>
          </ul>
        </div>
      </section>
    </div>
  ),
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
          <Bell className="size-5" />
        </Badge>
        <Badge variant="brand" content={9}>
          <Bell className="size-5" />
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
        <IconButton aria-label="Add"><Plus className="size-4" /></IconButton>
      </div>
    </div>
  ),
  cards: (
    <Card className="max-w-md">
      <CardHeader>
        <CardTitle>Project Card</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">A reusable content container with header, title and body.</p>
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
        <span className="text-sm text-muted-foreground">Checkbox</span>
      </div>
      <RadioGroup defaultValue="a">
        <div className="flex items-center gap-2">
          <RadioGroupItem value="a" id="ra" color="info" />
          <label htmlFor="ra" className="text-sm text-muted-foreground">Option A</label>
        </div>
        <div className="flex items-center gap-2">
          <RadioGroupItem value="b" id="rb" />
          <label htmlFor="rb" className="text-sm text-muted-foreground">Option B</label>
        </div>
      </RadioGroup>
      <div className="flex items-center gap-3">
        <Switch defaultChecked />
        <Switch size="lg" color="danger" />
        <span className="text-sm text-muted-foreground">Switch</span>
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
        <DialogDescription className="text-sm text-muted-foreground">Modal content goes here.</DialogDescription>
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
        <p className="px-5 py-3 text-sm text-muted-foreground">Drawer content goes here.</p>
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
      icon={<Bell className="size-8" />}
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