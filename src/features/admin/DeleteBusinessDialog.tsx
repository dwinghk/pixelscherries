import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/features/auth/AuthContext";
import { AdminApiError, deleteAdminBusiness } from "./api";

export function DeleteBusinessDialog({
  open,
  onOpenChange,
  businessId,
  businessName,
  onDeleted,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  businessId: string;
  businessName: string;
  onDeleted: () => void;
}) {
  const { t } = useTranslation();
  const { apiFetch } = useAuth();
  const [confirmName, setConfirmName] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) {
      setConfirmName("");
      setError(null);
    }
  }, [open]);

  async function remove() {
    setSubmitting(true);
    setError(null);
    try {
      await deleteAdminBusiness(apiFetch, businessId, { confirmName });
      setConfirmName("");
      onOpenChange(false);
      onDeleted();
    } catch (caught) {
      if (caught instanceof AdminApiError && caught.code === "not_found") {
        setError(t("admin.detailEdit.deleteNotFound"));
      } else {
        setError(t("admin.detailEdit.deleteError"));
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!next) {
          setConfirmName("");
          setError(null);
        }
        onOpenChange(next);
      }}
    >
      <DialogContent className="max-w-md">
        <DialogTitle className="text-base font-semibold text-foreground">
          {t("admin.detailEdit.deleteDialogTitle")}
        </DialogTitle>
        <DialogDescription className="mt-1 text-sm text-muted-foreground">
          {t("admin.detailEdit.deleteDialogBody")}
        </DialogDescription>
        {error && <Alert variant="danger" role="alert" className="mt-4">{error}</Alert>}
        <div className="mt-4 flex flex-col gap-1.5">
          <label htmlFor="delete-business-confirm" className="text-sm font-medium text-muted-foreground">
            {t("admin.detailEdit.deleteNameLabel")}
          </label>
          <Input
            id="delete-business-confirm"
            value={confirmName}
            autoComplete="off"
            onChange={(event) => setConfirmName(event.target.value)}
          />
          <p className="text-xs text-subtle-foreground">{businessName}</p>
        </div>
        <div className="mt-5 flex justify-end gap-2">
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
            {t("admin.common.cancel")}
          </Button>
          <Button
            type="button"
            variant="danger"
            disabled={submitting || confirmName.trim() !== businessName}
            onClick={() => void remove()}
          >
            {submitting ? t("admin.detailEdit.deleting") : t("admin.detailEdit.deleteConfirm")}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
