"use client";

import * as React from "react";
import { Download, Loader2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { useCVStore } from "@/store/cv-store";
import { exportElementToPdf } from "@/utils/pdf-export";
import { CV_PREVIEW_ID } from "./CVPreview";

export function DownloadButton() {
  const fullName = useCVStore((s) => s.data.personal.fullName);
  const [busy, setBusy] = React.useState(false);

  const handleDownload = async () => {
    const element = document.getElementById(CV_PREVIEW_ID);
    if (!element) {
      toast.error("Preview not ready yet.");
      return;
    }
    try {
      setBusy(true);
      toast.loading("Generating PDF...", { id: "pdf-toast" });
      await exportElementToPdf({ element, fullName });
      toast.success("Downloaded PDF", { id: "pdf-toast" });
    } catch (error) {
      console.error("PDF export failed", error);
      toast.error("Failed to generate PDF", { id: "pdf-toast" });
    } finally {
      setBusy(false);
    }
  };

  return (
    <Button
      onClick={handleDownload}
      disabled={busy}
      variant="primary"
      size="md"
      aria-label="Download CV as PDF"
    >
      {busy ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : (
        <Download className="h-4 w-4" />
      )}
      Download PDF
    </Button>
  );
}
