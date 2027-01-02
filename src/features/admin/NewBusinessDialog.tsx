import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useTranslation } from "react-i18next";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/features/auth/AuthContext";
import { AdminApiError, createAdminBusiness } from "./api";

const BUSINESS_FIELDS = [
  "name",
  "slug",
  "timezone",
  "currency",
  "plan",
  "phone",
  "whatsapp",
] as const;

const schema = z.object({
  name: z.string().trim().min(1, "admin.validation.name").max(200, "admin.validation.name"),
  slug: z
    .string()
    .trim()
    .min(1, "admin.validation.slug")
    .max(80, "admin.validation.slug")
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "admin.validation.slug"),
  timezone: z.string().min(1),
  currency: z.string().regex(/^[A-Z]{3}$/),
  plan: z
    .string()
    .trim()
    .regex(/^[a-z0-9][a-z0-9_-]{0,31}$/, "admin.validation.plan"),
  phone: z.string().trim().regex(/^\+[1-9][0-9]{7,14}$/, "admin.validation.contact"),
  whatsapp: z.string().trim().regex(/^\+[1-9][0-9]{7,14}$/, "admin.validation.contact"),
  ownerName: z.string().trim().min(1, "admin.validation.ownerName").max(200, "admin.validation.ownerName"),
  ownerEmail: z.string().trim().email("admin.validation.email").max(254, "admin.validation.email"),
  ownerPassword: z.string().min(12, "admin.validation.password").max(1024, "admin.validation.password"),
});

type FormValues = z.infer<typeof schema>;

const defaults: FormValues = {
  name: "",
  slug: "",
  timezone: "Asia/Hong_Kong",
  currency: "HKD",
  plan: "starter",
  phone: "",
  whatsapp: "",
  ownerName: "",
  ownerEmail: "",
  ownerPassword: "",
};

const TIMEZONES = [
  "Asia/Hong_Kong",
  "Asia/Singapore",
  "Asia/Taipei",
  "Asia/Tokyo",
  "Asia/Bangkok",
  "Asia/Kuala_Lumpur",
  "Australia/Sydney",
  "Europe/London",
  "America/New_York",
  "UTC",
];

const CURRENCIES = ["HKD", "USD", "SGD", "CNY", "TWD", "GBP", "AUD"];

export function suggestSlug(name: string): string {
  return name
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80)
    .replace(/-+$/g, "");
}

const selectClass =
  "h-10 w-full rounded-lg border border-border-strong bg-surface px-3 text-start text-sm text-foreground focus:outline-2 focus:outline-offset-1 focus:outline-focus";

function fieldError(value: string | undefined, t: (key: string) => string) {
  return value ? <p className="text-xs text-danger-foreground">{t(value)}</p> : null;
}

export function NewBusinessDialog({
  open,
  onOpenChange,
  onCreated,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreated: (business: { id: string }) => void;
}) {
  const { t } = useTranslation();
  const { apiFetch } = useAuth();
  const [step, setStep] = useState<0 | 1>(0);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const slugEdited = useRef(false);
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    trigger,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema), defaultValues: defaults });
  const name = watch("name");

  useEffect(() => {
    if (!open) return;
    reset(defaults);
    setStep(0);
    setSubmitError(null);
    slugEdited.current = false;
  }, [open, reset]);

  useEffect(() => {
    if (!open || slugEdited.current) return;
    setValue("slug", suggestSlug(name), { shouldValidate: false });
  }, [name, open, setValue]);

  function close(next: boolean) {
    if (!next) {
      reset(defaults);
      setStep(0);
      setSubmitError(null);
      slugEdited.current = false;
    }
    onOpenChange(next);
  }

  async function next() {
    setSubmitError(null);
    const valid = await trigger(BUSINESS_FIELDS);
    if (valid) setStep(1);
  }

  const submit = handleSubmit(async (values) => {
    setSubmitError(null);
    try {
      const created = await createAdminBusiness(apiFetch, {
        name: values.name.trim(),
        slug: values.slug.trim(),
        timezone: values.timezone,
        currency: values.currency,
        plan: values.plan.trim(),
        phone: values.phone.trim(),
        whatsapp: values.whatsapp.trim(),
        ownerName: values.ownerName.trim(),
        ownerEmail: values.ownerEmail.trim(),
        ownerPassword: values.ownerPassword,
      });
      close(false);
      onCreated(created);
    } catch (caught) {
      if (caught instanceof AdminApiError && caught.code === "conflict") {
        setSubmitError("admin.create.conflict");
      } else {
        setSubmitError("admin.create.error");
      }
    }
  });

  return (
    <Dialog open={open} onOpenChange={close}>
      <DialogContent className="max-w-xl">
        <DialogTitle className="text-lg font-semibold text-foreground">{t("admin.create.title")}</DialogTitle>
        <DialogDescription className="mt-1 text-sm text-muted-foreground">
          {step === 0 ? t("admin.create.stepBusiness") : t("admin.create.stepOwner")}
        </DialogDescription>
        <form className="mt-5 flex flex-col gap-4" onSubmit={submit} noValidate>
          {submitError && <Alert variant="danger" role="alert">{t(submitError)}</Alert>}
          {step === 0 ? (
            <>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="new-business-name" className="text-sm font-medium text-muted-foreground">{t("admin.create.name")}</label>
                <Input id="new-business-name" placeholder={t("admin.create.namePlaceholder")} {...register("name")} />
                {fieldError(errors.name?.message, t)}
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="new-business-slug" className="text-sm font-medium text-muted-foreground">{t("admin.create.slug")}</label>
                <Input
                  id="new-business-slug"
                  placeholder={t("admin.create.slugPlaceholder")}
                  {...register("slug")}
                  onInput={() => { slugEdited.current = true; }}
                />
                <p className="text-xs text-subtle-foreground">{t("admin.create.slugHelp")}</p>
                {fieldError(errors.slug?.message, t)}
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="new-business-timezone" className="text-sm font-medium text-muted-foreground">{t("admin.create.timezone")}</label>
                  <select id="new-business-timezone" className={selectClass} {...register("timezone")}>
                    {TIMEZONES.map((zone) => <option key={zone} value={zone}>{zone}</option>)}
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="new-business-currency" className="text-sm font-medium text-muted-foreground">{t("admin.create.currency")}</label>
                  <select id="new-business-currency" className={selectClass} {...register("currency")}>
                    {CURRENCIES.map((currency) => <option key={currency} value={currency}>{currency}</option>)}
                  </select>
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="new-business-plan" className="text-sm font-medium text-muted-foreground">{t("admin.create.plan")}</label>
                <Input id="new-business-plan" {...register("plan")} />
                {fieldError(errors.plan?.message, t)}
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="new-business-phone" className="text-sm font-medium text-muted-foreground">{t("admin.create.phone")}</label>
                  <Input id="new-business-phone" inputMode="tel" placeholder="+85221234567" {...register("phone")} />
                  {fieldError(errors.phone?.message, t)}
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="new-business-whatsapp" className="text-sm font-medium text-muted-foreground">{t("admin.create.whatsapp")}</label>
                  <Input id="new-business-whatsapp" inputMode="tel" placeholder="+85291234567" {...register("whatsapp")} />
                  {fieldError(errors.whatsapp?.message, t)}
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="new-owner-name" className="text-sm font-medium text-muted-foreground">{t("admin.create.ownerName")}</label>
                <Input id="new-owner-name" autoComplete="off" {...register("ownerName")} />
                {fieldError(errors.ownerName?.message, t)}
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="new-owner-email" className="text-sm font-medium text-muted-foreground">{t("admin.create.ownerEmail")}</label>
                <Input id="new-owner-email" type="email" autoComplete="off" {...register("ownerEmail")} />
                {fieldError(errors.ownerEmail?.message, t)}
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="new-owner-password" className="text-sm font-medium text-muted-foreground">{t("admin.create.ownerPassword")}</label>
                <Input id="new-owner-password" type="password" autoComplete="new-password" {...register("ownerPassword")} />
                <p className="text-xs text-subtle-foreground">{t("admin.create.passwordHelp")}</p>
                {fieldError(errors.ownerPassword?.message, t)}
              </div>
            </>
          )}
          <div className="mt-2 flex flex-wrap justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => close(false)}>{t("admin.common.cancel")}</Button>
            {step === 1 && (
              <Button type="button" variant="outline" onClick={() => setStep(0)}>{t("admin.create.back")}</Button>
            )}
            {step === 0 ? (
              <Button type="button" onClick={() => void next()}>{t("admin.create.next")}</Button>
            ) : (
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? t("admin.common.saving") : t("admin.create.submit")}
              </Button>
            )}
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
