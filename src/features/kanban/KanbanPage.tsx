import { useState } from "react";
import {
  DndContext,
  PointerSensor,
  closestCorners,
  useSensor,
  useSensors,
  useDroppable,
  type DragEndEvent,
  type DragStartEvent,
} from "@dnd-kit/core";
import { SortableContext, useSortable, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Plus, MoreHorizontal, Users } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { IconButton } from "@/components/ui/icon-button";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { initialColumns, tagVariant, type ColumnData, type Task } from "./data";
import { cn } from "@/lib/cn";

const members = ["Melissa Smith", "Jason Momoa", "Kamala Hars", "Diego Sanch", "Jake Sully"];

function TaskCard({ task, active }: { task: Task; active: boolean }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: task.id });
  const style = { transform: CSS.Transform.toString(transform), transition };
  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={cn(
        "cursor-grab rounded-xl border border-sm-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-card dark:border-sm-700 dark:bg-sm-900",
        isDragging && "opacity-60",
        active && "ring-2 ring-[var(--acc-1)]"
      )}
    >
      <Badge variant={tagVariant[task.tag] ?? "neutral"}>{task.tag}</Badge>
      <p className="mt-2 text-sm font-medium text-sm-900 dark:text-sm-100">{task.title}</p>
      <Progress value={task.progress} className="mt-3 h-1.5" />
      <div className="mt-3 flex items-center justify-between">
        <div className="flex -space-x-2">
          {task.assignees.map((n) => (
            <Avatar key={n} name={n} size="sm" className="ring-2 ring-white dark:ring-sm-900" />
          ))}
        </div>
        <span className="text-xs text-sm-400">Due in {task.due}</span>
      </div>
    </div>
  );
}

function Column({ column, activeId }: { column: ColumnData; activeId: string | null }) {
  const { setNodeRef, isOver } = useDroppable({ id: column.id });
  return (
    <div
      ref={setNodeRef}
      className={cn(
        "flex w-72 shrink-0 flex-col rounded-xl bg-sm-100 p-3 dark:bg-sm-800/40",
        isOver && "ring-2 ring-[var(--acc-1)] ring-offset-1"
      )}
    >
      <div className="flex items-center justify-between px-1 pb-2">
        <h3 className="text-sm font-semibold text-sm-800 dark:text-sm-100">
          {column.title} <span className="text-sm-400">({column.tasks.length})</span>
        </h3>
        <div className="flex items-center gap-1">
          <IconButton aria-label="Add" className="h-7 w-7"><Plus className="h-3.5 w-3.5" /></IconButton>
          <IconButton aria-label="More" className="h-7 w-7"><MoreHorizontal className="h-3.5 w-3.5" /></IconButton>
        </div>
      </div>
      <SortableContext items={column.tasks.map((t) => t.id)} strategy={verticalListSortingStrategy}>
        <div className="flex flex-col gap-3">
          {column.tasks.map((task) => (
            <TaskCard key={task.id} task={task} active={activeId === task.id} />
          ))}
          {column.tasks.length === 0 && (
            <div className="flex h-20 items-center justify-center rounded-xl border border-dashed border-sm-300 text-xs text-sm-400 dark:border-sm-700">
              Drop tasks here
            </div>
          )}
        </div>
      </SortableContext>
    </div>
  );
}

export default function KanbanPage() {
  const [columns, setColumns] = useState<ColumnData[]>(initialColumns);
  const [activeId, setActiveId] = useState<string | null>(null);
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }));

  function findColumn(id: string) {
    return columns.find((c) => c.tasks.some((t) => t.id === id) || c.id === id);
  }

  function onDragStart(event: DragStartEvent) {
    setActiveId(String(event.active.id));
  }

  function onDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    setActiveId(null);
    if (!over) return;
    const activeTaskId = String(active.id);
    const overId = String(over.id);
    const source = findColumn(activeTaskId);
    const dest = findColumn(overId);
    if (!source || !dest) return;

    setColumns((prev) => {
      const task = source.tasks.find((t) => t.id === activeTaskId)!;
      const sourceTasks = source.tasks.filter((t) => t.id !== activeTaskId);
      const next = prev.map((c) => (c.id === source.id ? { ...c, tasks: sourceTasks } : c));

      if (source.id === dest.id) {
        const col = next.find((c) => c.id === dest.id)!;
        const tasks = [...col.tasks];
        const oldIndex = tasks.findIndex((t) => t.id === activeTaskId);
        const newIndex = tasks.findIndex((t) => t.id === overId);
        tasks.splice(oldIndex, 1);
        tasks.splice(newIndex >= 0 ? newIndex : tasks.length, 0, task);
        return next.map((c) => (c.id === dest.id ? { ...c, tasks } : c));
      }

      const col = next.find((c) => c.id === dest.id)!;
      const tasks = [...col.tasks];
      const overIndex = tasks.findIndex((t) => t.id === overId);
      tasks.splice(overIndex >= 0 ? overIndex : tasks.length, 0, task);
      return next.map((c) => (c.id === dest.id ? { ...c, tasks } : c));
    });
  }

  return (
    <div>
      <PageHeader title="Kanban" description="Drag tasks across columns to update progress" />

      <Card className="mb-5">
        <CardContent className="flex flex-wrap items-center gap-3 p-5">
          <div className="min-w-0">
            <h2 className="text-base font-semibold text-sm-900 dark:text-sm-100">Workload Company Profile Websites Development</h2>
            <p className="text-xs text-sm-400">Created by Tommy Hank on June 31, 2020</p>
          </div>
          <div className="ml-auto flex flex-wrap items-center gap-2">
            <div className="flex -space-x-2">
              {members.map((m) => (
                <Avatar key={m} name={m} size="sm" className="ring-2 ring-white dark:ring-sm-900" />
              ))}
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-sm-200 text-[10px] font-medium text-sm-600 ring-2 ring-white dark:bg-sm-800 dark:text-sm-300">
                +5
              </span>
            </div>
            <Button size="sm"><Plus className="h-3.5 w-3.5" /> New</Button>
            <Button variant="outline" size="sm"><Users className="h-3.5 w-3.5" /> Invite</Button>
            <Button variant="outline" size="sm">Private</Button>
            <span className="rounded-md bg-sm-100 px-2 py-1 text-xs text-sm-500 dark:bg-sm-800 dark:text-sm-300">45 Comments</span>
          </div>
        </CardContent>
      </Card>

      <DndContext sensors={sensors} collisionDetection={closestCorners} onDragStart={onDragStart} onDragEnd={onDragEnd}>
        <div className="flex gap-4 overflow-x-auto pb-4">
          {columns.map((col) => (
            <Column key={col.id} column={col} activeId={activeId} />
          ))}
        </div>
      </DndContext>
    </div>
  );
}