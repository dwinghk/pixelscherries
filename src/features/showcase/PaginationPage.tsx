import { useState } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Pagination } from "@/components/ui/pagination";

function Demo({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Card>
      <CardContent className="flex flex-col gap-3 p-5">
        <span className="text-xs font-medium uppercase tracking-wide text-sm-400">{title}</span>
        {children}
      </CardContent>
    </Card>
  );
}

function BasicDemo() {
  const [page, setPage] = useState(3);
  return (
    <Demo title="Basic">
      <Pagination page={page} pageSize={5} total={50} onPageChange={setPage} />
    </Demo>
  );
}

function EllipsisDemo() {
  const [page, setPage] = useState(8);
  return (
    <Demo title="With ellipsis">
      <Pagination page={page} pageSize={5} total={100} onPageChange={setPage} />
    </Demo>
  );
}

function EdgesDemo() {
  const [page, setPage] = useState(5);
  return (
    <Demo title="With first & last">
      <Pagination page={page} pageSize={5} total={100} onPageChange={setPage} showEdges />
    </Demo>
  );
}

function SizesDemo() {
  const [page, setPage] = useState(4);
  return (
    <Demo title="Sizes">
      <div className="flex flex-col gap-3">
        <Pagination page={page} pageSize={5} total={40} onPageChange={setPage} size="sm" />
        <Pagination page={page} pageSize={5} total={40} onPageChange={setPage} size="md" />
        <Pagination page={page} pageSize={5} total={40} onPageChange={setPage} size="lg" />
      </div>
    </Demo>
  );
}

function InfoDemo() {
  const [page, setPage] = useState(2);
  const pageSize = 10;
  const total = 80;
  const from = (page - 1) * pageSize + 1;
  const to = Math.min(page * pageSize, total);
  return (
    <Demo title="With info text">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <span className="text-sm text-sm-400">
          Showing <span className="font-medium text-sm-700 dark:text-sm-200">{from}–{to}</span> of{" "}
          <span className="font-medium text-sm-700 dark:text-sm-200">{total}</span>
        </span>
        <Pagination page={page} pageSize={pageSize} total={total} onPageChange={setPage} />
      </div>
    </Demo>
  );
}

export default function PaginationPage() {
  return (
    <div>
      <PageHeader title="Pagination" description="Page navigation with ellipsis, edge buttons and sizes" />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <BasicDemo />
        <EllipsisDemo />
        <EdgesDemo />
        <SizesDemo />
        <div className="lg:col-span-2">
          <InfoDemo />
        </div>
      </div>
    </div>
  );
}