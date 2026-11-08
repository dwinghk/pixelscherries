import { useState } from "react";
import { addDays } from "date-fns";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { DatePicker, type DatePickerSize } from "@/components/ui/date-picker";

function Section({ title, description, children }: { title: string; description?: string; children: React.ReactNode }) {
  return (
    <div className="mb-6">
      <h3 className="text-sm font-semibold text-foreground">{title}</h3>
      {description ? <p className="mt-0.5 mb-3 text-xs text-subtle-foreground">{description}</p> : <div className="mb-3" />}
      {children}
    </div>
  );
}

function BasicDemo() {
  const [date, setDate] = useState<Date | null>(null);
  return <DatePicker value={date} onChange={setDate} className="max-w-xs" />;
}

function ValueDemo() {
  const [date, setDate] = useState<Date | null>(new Date(2026, 9, 15));
  return <DatePicker value={date} onChange={setDate} className="max-w-xs" />;
}

function FormatDemo() {
  const [date, setDate] = useState<Date | null>(new Date(2026, 9, 15));
  return <DatePicker value={date} onChange={setDate} inputFormat="dd/MM/yyyy" className="max-w-xs" />;
}

function SizesDemo() {
  const [date, setDate] = useState<Date | null>(new Date(2026, 9, 15));
  const sizes: DatePickerSize[] = ["sm", "md", "lg"];
  return (
    <div className="flex max-w-xs flex-col gap-3">
      {sizes.map((size) => (
        <DatePicker key={size} value={date} onChange={setDate} size={size} />
      ))}
    </div>
  );
}

function BoundsDemo() {
  const [date, setDate] = useState<Date | null>(null);
  const today = new Date();
  return (
    <DatePicker
      value={date}
      onChange={setDate}
      minDate={addDays(today, -7)}
      maxDate={addDays(today, 7)}
      className="max-w-xs"
    />
  );
}

function DisabledDatesDemo() {
  const [date, setDate] = useState<Date | null>(null);
  return (
    <DatePicker
      value={date}
      onChange={setDate}
      disabledDate={(day) => day.getDay() === 0 || day.getDay() === 6}
      className="max-w-xs"
    />
  );
}

function AffixDemo() {
  const [date, setDate] = useState<Date | null>(null);
  return (
    <DatePicker
      value={date}
      onChange={setDate}
      inputPrefix={
        <span className="rounded bg-surface-muted px-1.5 py-0.5 ui-micro font-medium text-muted-foreground">
          UTC
        </span>
      }
      inputSuffix={<span className="text-xs text-subtle-foreground">GMT</span>}
      className="max-w-xs"
    />
  );
}

function NoClearDemo() {
  const [date, setDate] = useState<Date | null>(new Date(2026, 9, 15));
  return <DatePicker value={date} onChange={setDate} clearable={false} className="max-w-xs" />;
}

function LabeledDemo() {
  const [date, setDate] = useState<Date | null>(null);
  return (
    <div className="max-w-xs">
      <label htmlFor="date-picker-label" className="mb-1.5 block text-xs font-medium text-muted-foreground">
        Start date
      </label>
      <DatePicker id="date-picker-label" value={date} onChange={setDate} />
    </div>
  );
}

export default function DatePickerPage() {
  return (
    <div>
      <PageHeader title="Date Picker" description="Calendar popover for selecting a single date" />

      <Section title="Basic" description="Click the field to open the calendar">
        <Card>
          <CardContent className="p-5">
            <BasicDemo />
          </CardContent>
        </Card>
      </Section>

      <Section title="With value" description="Pre-selected date and formatted trigger">
        <Card>
          <CardContent className="p-5">
            <ValueDemo />
          </CardContent>
        </Card>
      </Section>

      <Section title="Input format" description="Custom display pattern via inputFormat">
        <Card>
          <CardContent className="p-5">
            <FormatDemo />
          </CardContent>
        </Card>
      </Section>

      <Section title="Sizes" description="sm · md · lg input heights">
        <Card>
          <CardContent className="p-5">
            <SizesDemo />
          </CardContent>
        </Card>
      </Section>

      <Section title="Min / max bounds" description="Only the last and next 7 days are selectable">
        <Card>
          <CardContent className="p-5">
            <BoundsDemo />
          </CardContent>
        </Card>
      </Section>

      <Section title="Disabled dates" description="Weekends cannot be selected">
        <Card>
          <CardContent className="p-5">
            <DisabledDatesDemo />
          </CardContent>
        </Card>
      </Section>

      <Section title="Prefix & suffix" description="Custom content inside the input">
        <Card>
          <CardContent className="p-5">
            <AffixDemo />
          </CardContent>
        </Card>
      </Section>

      <Section title="Clearable off" description="Hide the Clear action in the picker">
        <Card>
          <CardContent className="p-5">
            <NoClearDemo />
          </CardContent>
        </Card>
      </Section>

      <Section title="Disabled" description="Non-interactive state">
        <Card>
          <CardContent className="p-5">
            <DatePicker value={null} onChange={() => {}} disabled className="max-w-xs" />
          </CardContent>
        </Card>
      </Section>

      <Section title="With label" description="Associated label for forms">
        <Card>
          <CardContent className="p-5">
            <LabeledDemo />
          </CardContent>
        </Card>
      </Section>
    </div>
  );
}
