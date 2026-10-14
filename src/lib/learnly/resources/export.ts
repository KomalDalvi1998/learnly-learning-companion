import { tracingRow } from "./tracing";
import type { PrintableResource, ActivityPage } from "./types";
import { illustration, pageSvg, supplementaryPage } from "./templates";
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

  const filename = r.title.replace(/[^\p{L}\p{N} -]/gu, "").trim() || "Learnly material";
  if (format === "pdf") {
    const images = await Promise.all(
      pages.map((p, i) => raster(pageSvg(p, r, i + 1, pages.length))),
    );
    const { jsPDF } = await import("jspdf");
    const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
    images.forEach((img, i) => {
      if (i) pdf.addPage();
      pdf.addImage(img, "PNG", 0, 0, 210, 297);
    });
    pdf.save(`${filename}.pdf`);
  } else {
    downloadBlob(await editableWord(r, pages), `${filename}.docx`);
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

export async function editableWord(r: PrintableResource, pages = outputPages(r)): Promise<Blob> {
  const { Document, Packer, Paragraph, TextRun, ImageRun, Table, TableRow, TableCell, WidthType } =
    await import("docx");
  const paragraph = (s: string, bold = false) =>
    new Paragraph({
      spacing: { after: 160 },
      children: [new TextRun({ text: s, bold, size: 24, font: "Arial" })],
    });
  const area = (label: string, height = 1200) =>
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: [
        new TableRow({
          height: { value: height, rule: "atLeast" },
          children: [new TableCell({ children: [paragraph(label)] })],
        }),
      ],
    });
  async function image(svg: string, w: number, h: number) {
    const img = await raster(svg);
    return new Paragraph({
      children: [
        new ImageRun({
          type: "png",
          data: Uint8Array.from(atob(img.split(",")[1] ?? ""), (c) => c.charCodeAt(0)),
          transformation: { width: w, height: h },
        }),
      ],
    });
  }
  const sections = [];
  for (const p of pages) {
    const children: (InstanceType<typeof Paragraph> | InstanceType<typeof Table>)[] = [
      paragraph(p.title, true),
      paragraph(`${r.language} · Ages ${r.ageBandId} · Name: __________________`),
      paragraph(p.instruction),
    ];
    if (p.passage) children.push(paragraph(p.passage));
    if (p.kind === "tracing")
      for (const v of p.trace ?? []) {
        children.push(
          paragraph(`Formation practice: ${v}`),
          await image(tracingRow(v), 570, 114),
          area("Independent practice", 600),
        );
      }
    else if (p.kind === "counting") {
      for (const [i, v] of (p.prompts ?? ["1", "2", "3"]).entries()) {
        const count = Math.min(8, Math.max(1, parseInt(v) || i + 1));
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="110">${Array.from({ length: count }, (_, j) => illustration(p.pictures?.[0] ?? "leaf", j * 105, 0, 95)).join("")}</svg>`;
        children.push(await image(svg, 540, 66), area("Count and match the correct number", 500));
      }
      children.push(paragraph("Number targets: " + (p.prompts ?? ["1", "2", "3"]).join(" · ")));
    } else if (["colouring", "matching", "vocabulary"].includes(p.kind)) {
      const pics = p.pictures ?? ["leaf", "cat", "apple"];
      for (const [i, pic] of pics.entries()) {
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200">${illustration(pic)}</svg>`;
        children.push(
          paragraph(
            p.prompts?.[i] ?? (p.kind === "matching" ? `Match ${pic} to the same picture.` : pic),
          ),
          await image(svg, 105, 105),
        );
        if (p.kind === "matching") {
          const target = pics[(i + 1) % pics.length] ?? pic;
          children.push(
            await image(
              `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200">${illustration(target)}</svg>`,
              105,
              105,
            ),
          );
        }
      }
    } else {
      if (r.includeIllustrations !== false && p.pictures?.[0])
        children.push(
          await image(
            `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200">${illustration(p.pictures[0])}</svg>`,
            100,
            100,
          ),
        );
      for (const [i, q] of (p.prompts ?? []).entries())
        children.push(
          paragraph(`${i + 1}. ${q}`),
          area("Response", p.kind === "drawing" || p.kind === "diagram" ? 1900 : 900),
        );
    }
    sections.push({
      properties: {
        page: {
          size: { width: 11906, height: 16838 },
          margin: { top: 720, bottom: 720, left: 720, right: 720 },
        },
      },
      children,
    });
  }
  return Packer.toBlob(new Document({ sections }));
}
