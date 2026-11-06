import { useState } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { RichTextEditor } from "@/components/ui/rich-text-editor";

const initialContent =
  "<ul><li>Add the 5th subject for Secondary 4 &amp; 5 by default (Fixing details please refer to the email on 6 Feb 2025) [Some problems appear after account is saved.]</li></ul>";

function Section({ title, description, children }: { title: string; description?: string; children: React.ReactNode }) {
  return (
    <div className="mb-6">
      <h3 className="text-sm font-semibold text-sm-900 dark:text-sm-100">{title}</h3>
      {description ? <p className="mt-0.5 mb-3 text-xs text-sm-400">{description}</p> : <div className="mb-3" />}
      {children}
    </div>
  );
}

export default function TextEditorPage() {
  const [html, setHtml] = useState(initialContent);

  return (
    <div>
      <PageHeader title="Text Editor" description="A lightweight rich-text editor with a formatting toolbar" />

      <Section title="Editor" description="Select text and apply formatting from the toolbar">
        <RichTextEditor defaultValue={initialContent} onChange={setHtml} className="max-w-3xl" />
      </Section>

      <Section title="Live HTML" description="The onChange output, updated as you type">
        <Card className="max-w-3xl">
          <CardContent className="p-5">
            <pre className="max-h-48 overflow-auto whitespace-pre-wrap break-words text-xs text-sm-500 dark:text-sm-400">
              {html}
            </pre>
          </CardContent>
        </Card>
      </Section>

      <Section title="Placeholder" description="Empty editor with a placeholder">
        <RichTextEditor placeholder="Start writing your note…" className="max-w-3xl" />
      </Section>
    </div>
  );
}
