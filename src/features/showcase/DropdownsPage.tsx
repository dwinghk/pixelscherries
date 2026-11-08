import { User, Settings, LogOut, Plus, Mail, Bell, Copy, ChevronDown } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { IconButton } from "@/components/ui/icon-button";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-6">
      <h3 className="mb-3 text-sm font-semibold text-foreground">{title}</h3>
      {children}
    </div>
  );
}

function CardDemo({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Card>
      <CardContent className="flex min-h-28 flex-col items-start justify-center gap-2 p-5">
        <span className="text-xs font-medium uppercase tracking-wide text-subtle-foreground">{title}</span>
        {children}
      </CardContent>
    </Card>
  );
}

export default function DropdownsPage() {
  return (
    <div>
      <PageHeader title="Dropdowns" description="Contextual menus triggered by a click" />

      <Section title="Menu Examples">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          <CardDemo title="Basic">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">Open menu <ChevronDown className="size-4" /></Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuItem>Profile</DropdownMenuItem>
                <DropdownMenuItem>Settings</DropdownMenuItem>
                <DropdownMenuItem>Log out</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </CardDemo>

          <CardDemo title="With icons">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">Actions <ChevronDown className="size-4" /></Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuItem><User className="size-4" /> View profile</DropdownMenuItem>
                <DropdownMenuItem><Settings className="size-4" /> Edit</DropdownMenuItem>
                <DropdownMenuItem><Copy className="size-4" /> Duplicate</DropdownMenuItem>
                <DropdownMenuItem><LogOut className="size-4 rtl:-scale-x-100" /> Log out</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </CardDemo>

          <CardDemo title="With header">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">Notifications <ChevronDown className="size-4" /></Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-64">
                <div className="px-3 py-2">
                  <p className="text-sm font-semibold text-foreground">Notifications</p>
                  <p className="text-xs text-subtle-foreground">You have 3 unread messages</p>
                </div>
                <div className="my-1 h-px bg-border" />
                <DropdownMenuItem><Bell className="size-4" /> New comment</DropdownMenuItem>
                <DropdownMenuItem><Mail className="size-4" /> New message</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </CardDemo>

          <CardDemo title="With badges">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">Inbox <ChevronDown className="size-4" /></Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-64">
                <DropdownMenuItem>
                  Inbox
                  <Badge variant="brand" className="ms-auto">12</Badge>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  Sent
                  <Badge variant="neutral" className="ms-auto">4</Badge>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  Drafts
                  <Badge variant="warning" className="ms-auto">2</Badge>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </CardDemo>

          <CardDemo title="Avatar trigger">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="rounded-md p-1 hover:bg-surface-muted">
                  <Avatar name="Alex Morgan" status="online" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-56">
                <div className="px-3 py-2">
                  <p className="text-sm font-semibold text-foreground">Alex Morgan</p>
                  <p className="text-xs text-subtle-foreground">alex@company.com</p>
                </div>
                <div className="my-1 h-px bg-border" />
                <DropdownMenuItem><User className="size-4" /> Profile</DropdownMenuItem>
                <DropdownMenuItem><Settings className="size-4" /> Settings</DropdownMenuItem>
                <DropdownMenuItem><LogOut className="size-4 rtl:-scale-x-100" /> Log out</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </CardDemo>

          <CardDemo title="Icon trigger">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <IconButton aria-label="More">
                  <Plus className="size-4" />
                </IconButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>New project</DropdownMenuItem>
                <DropdownMenuItem>New task</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </CardDemo>
        </div>
      </Section>
    </div>
  );
}