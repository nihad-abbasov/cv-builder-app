"use client";

import { sanitizeFilename } from "./format";

export interface PdfExportOptions {
  element: HTMLElement;
  fullName: string;
}

export async function exportElementToPdf({
  element,
  fullName,
}: PdfExportOptions): Promise<void> {
  const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
    import("html2canvas-pro"),
    import("jspdf"),
  ]);

  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    backgroundColor: "#ffffff",
    logging: false,
    windowWidth: element.scrollWidth,
    windowHeight: element.scrollHeight,
  });

  const imgData = canvas.toDataURL("image/png");

  const pdf = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
    compress: true,
  });

  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();

  const imgWidth = pageWidth;
  const imgHeight = (canvas.height * imgWidth) / canvas.width;

  // Canvas → mm often yields imgHeight just over one A4 (e.g. 297.2 vs 297.0),
  // which used to trigger a second nearly blank page. Only treat as multi-page
  // when height clearly exceeds one sheet.
  const heightRatio = imgHeight / pageHeight;
  const pageCount =
    heightRatio <= 1.008
      ? 1
      : Math.max(1, Math.ceil(heightRatio - 1e-6));

  for (let i = 0; i < pageCount; i++) {
    if (i > 0) pdf.addPage();
    const y = -i * pageHeight;
    pdf.addImage(imgData, "PNG", 0, y, imgWidth, imgHeight, undefined, "FAST");
  }

  const filenameBase = sanitizeFilename(fullName);
  const filename = filenameBase ? `cv-${filenameBase}.pdf` : "my-cv.pdf";
  pdf.save(filename);
}
