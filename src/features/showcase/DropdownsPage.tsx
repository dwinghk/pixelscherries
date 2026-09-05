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
      <h3 className="mb-3 text-sm font-semibold text-sm-900 dark:text-sm-100">{title}</h3>
      {children}
    </div>
  );
}

function CardDemo({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Card>
      <CardContent className="flex min-h-28 flex-col items-start justify-center gap-2 p-5">
        <span className="text-xs font-medium uppercase tracking-wide text-sm-400">{title}</span>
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
                <Button variant="outline">Open menu <ChevronDown className="h-4 w-4" /></Button>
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
                <Button variant="outline">Actions <ChevronDown className="h-4 w-4" /></Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuItem><User className="h-4 w-4" /> View profile</DropdownMenuItem>
                <DropdownMenuItem><Settings className="h-4 w-4" /> Edit</DropdownMenuItem>
                <DropdownMenuItem><Copy className="h-4 w-4" /> Duplicate</DropdownMenuItem>
                <DropdownMenuItem><LogOut className="h-4 w-4" /> Log out</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </CardDemo>

          <CardDemo title="With header">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">Notifications <ChevronDown className="h-4 w-4" /></Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-64">
                <div className="px-3 py-2">
                  <p className="text-sm font-semibold text-sm-900 dark:text-sm-100">Notifications</p>
                  <p className="text-xs text-sm-400">You have 3 unread messages</p>
                </div>
                <div className="my-1 h-px bg-sm-200 dark:bg-sm-800" />
                <DropdownMenuItem><Bell className="h-4 w-4" /> New comment</DropdownMenuItem>
                <DropdownMenuItem><Mail className="h-4 w-4" /> New message</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </CardDemo>

          <CardDemo title="With badges">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">Inbox <ChevronDown className="h-4 w-4" /></Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-64">
                <DropdownMenuItem>
                  Inbox
                  <Badge variant="brand" className="ml-auto">12</Badge>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  Sent
                  <Badge variant="neutral" className="ml-auto">4</Badge>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  Drafts
                  <Badge variant="warning" className="ml-auto">2</Badge>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </CardDemo>

          <CardDemo title="Avatar trigger">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="rounded-md p-1 hover:bg-sm-100 dark:hover:bg-sm-800">
                  <Avatar name="Alex Morgan" status="online" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-56">
                <div className="px-3 py-2">
                  <p className="text-sm font-semibold text-sm-900 dark:text-sm-100">Alex Morgan</p>
                  <p className="text-xs text-sm-400">alex@company.com</p>
                </div>
                <div className="my-1 h-px bg-sm-200 dark:bg-sm-800" />
                <DropdownMenuItem><User className="h-4 w-4" /> Profile</DropdownMenuItem>
                <DropdownMenuItem><Settings className="h-4 w-4" /> Settings</DropdownMenuItem>
                <DropdownMenuItem><LogOut className="h-4 w-4" /> Log out</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </CardDemo>

          <CardDemo title="Icon trigger">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <IconButton aria-label="More">
                  <Plus className="h-4 w-4" />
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