import type { PrintableResource, ActivityPage } from "./types";
import { pageSvg, supplementaryPage } from "./templates";
export function downloadBlob(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
async function raster(svg: string): Promise<string> {
  const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    const canvas = document.createElement("canvas");
    canvas.width = 1500;
    canvas.height = 2121;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Document canvas unavailable");
    ctx.drawImage(image, 0, 0, 1500, 2121);
    return canvas.toDataURL("image/png");
  } finally {
    URL.revokeObjectURL(url);
  }
}
export function outputPages(r: PrintableResource, parent = false, answers = false): ActivityPage[] {
  const pages = [...r.activityPages];
  if (answers) {
    const keys = r.activityPages.flatMap((p) =>
      (p.answers ?? []).map((a, i) => `${p.title} — ${i + 1}: ${a}`),
    );
    if (keys.length)
      for (let i = 0; i < keys.length; i += 4)
        pages.push(supplementaryPage("ANSWER KEY", keys.slice(i, i + 4)));
  }
  if (parent) pages.push({ ...supplementaryPage("FOR THE PARENT", []), passage: r.parentGuidance });
  return pages;
}
export async function exportResource(
  r: PrintableResource,
  format: "pdf" | "docx",
  parent = false,
  answers = false,
) {
  const pages = outputPages(r, parent, answers);
  const images = await Promise.all(pages.map((p, i) => raster(pageSvg(p, r, i + 1, pages.length))));
  const filename = r.title.replace(/[^\p{L}\p{N} -]/gu, "").trim() || "Learnly material";
  if (format === "pdf") {
    const { jsPDF } = await import("jspdf");
    const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
    images.forEach((img, i) => {
      if (i) pdf.addPage();
      pdf.addImage(img, "PNG", 0, 0, 210, 297);
    });
    pdf.save(`${filename}.pdf`);
  } else {
    const { Document, Packer, Paragraph, ImageRun, TextRun } = await import("docx");
    const sections = images.map((img, i) => ({
      properties: {
        page: {
          size: { width: 11906, height: 16838 },
          margin: { top: 400, bottom: 400, left: 500, right: 500 },
        },
      },
      children: [
        new Paragraph({
          children: [new TextRun({ text: pages[i]?.title ?? r.title, bold: true, size: 20 })],
        }),
        new Paragraph({ children: [new TextRun({ text: pages[i]?.instruction ?? "", size: 18 })] }),
        new Paragraph({
          children: [
            new ImageRun({
              type: "png",
              data: Uint8Array.from(atob(img.split(",")[1] ?? ""), (c) => c.charCodeAt(0)),
              transformation: { width: 620, height: 877 },
            }),
          ],
        }),
      ],
    }));
    const doc = new Document({ sections });
    downloadBlob(await Packer.toBlob(doc), `${filename}.docx`);
  }
}
export function printResource(r: PrintableResource, parent = false, answers = false) {
  const pages = outputPages(r, parent, answers);
  const win = window.open("", "_blank");
  if (!win) throw new Error("Allow the print window to open.");
  win.document.write(
    `<html><head><title>${r.title.replaceAll("<", "")}</title><style>@page{size:A4;margin:0}body{margin:0}img{display:block;width:210mm;height:297mm;break-after:page}img:last-child{break-after:auto}</style></head><body>${pages.map((p, i) => `<img src="data:image/svg+xml;base64,${btoa(unescape(encodeURIComponent(pageSvg(p, r, i + 1, pages.length))))}"/>`).join("")}</body></html>`,
  );
  win.document.close();
  win.onload = () => {
    win.focus();
    win.print();
  };
}
