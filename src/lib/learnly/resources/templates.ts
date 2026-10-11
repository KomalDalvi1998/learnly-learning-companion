import type { ActivityPage, Illustration, PrintableResource } from "./types";
export const printPalette = { paper: "#ffffff", ink: "#17131f", faint: "#b8b3c2" };
export const escape = (s: string) =>
  s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
function text(value: string, x: number, y: number, size = 24, extra = "") {
  return `<text x="${x}" y="${y}" font-family="Arial, sans-serif" font-size="${size}" fill="${printPalette.ink}" ${extra}>${escape(value)}</text>`;
}
function lines(value: string, x: number, y: number, max = 65, size = 23) {
  const words = value.split(/\s+/);
  const result: string[] = [];
  let row = "";
  for (const word of words) {
    if ((row + " " + word).length > max && row) {
      result.push(row);
      row = word;
    } else row += (row ? " " : "") + word;
  }
  if (row) result.push(row);
  return result.map((r, i) => text(r, x, y + i * (size + 10), size)).join("");
}
export function illustration(name: Illustration, x = 0, y = 0, size = 180) {
  const paths: Record<Illustration, string> = {
    leaf: '<path d="M25 155 Q10 30 170 20 Q190 160 25 155Z"/><path d="M20 175 L145 45 M57 135 L48 90 M85 107 L135 108 M104 84 L98 55"/>',
    cat: '<path d="M40 70 L25 20 L70 45 Q100 30 130 45 L175 20 L160 70 Q185 145 145 167 Q100 185 55 167 Q15 145 40 70Z"/><circle cx="70" cy="95" r="7"/><circle cx="130" cy="95" r="7"/><path d="M90 120 L110 120 L100 132Z M100 132 Q82 152 72 135 M100 132 Q118 152 128 135 M55 120 L10 110 M55 133 L10 140 M145 120 L190 110 M145 133 L190 140"/>',
    fish: '<path d="M30 100 Q95 15 160 100 Q95 185 30 100Z M160 100 L195 55 L195 145Z"/><circle cx="65" cy="90" r="8"/><path d="M100 65 Q75 100 100 135 M100 100 L130 80 L125 120Z"/>',
    bird: '<path d="M25 145 Q25 65 95 70 Q100 15 145 35 Q180 45 165 85 L190 93 L163 105 Q150 170 70 165 L25 180Z M65 105 Q120 95 110 140Z M80 165 L75 190 M110 165 L115 190"/><circle cx="145" cy="60" r="5"/>',
    apple:
      '<path d="M100 55 Q35 20 25 90 Q15 145 65 180 Q90 195 100 178 Q115 195 140 180 Q190 145 175 90 Q165 20 100 55Z M100 55 Q90 20 110 5 M105 35 Q145 0 170 20 Q145 55 105 35Z"/>',
    circle: '<circle cx="100" cy="100" r="80"/>',
    square: '<rect x="25" y="25" width="150" height="150" rx="3"/>',
    triangle: '<path d="M100 20 L185 180 L15 180Z"/>',
    flower:
      '<path d="M100 100 L100 195 M100 150 Q30 95 35 150 Q70 185 100 170 M100 170 Q170 110 165 155 Q130 185 100 180"/><circle cx="100" cy="65" r="23"/><path d="M83 45 C35 0 10 55 77 65 C5 90 45 135 85 85 C90 150 145 140 115 85 C180 125 195 75 123 65 C185 30 145 0 115 45 C130 -10 70 -10 83 45Z"/>',
    sun: '<circle cx="100" cy="100" r="50"/><path d="M100 5 V35 M100 165 V195 M5 100 H35 M165 100 H195 M30 30 L50 50 M150 150 L170 170 M30 170 L50 150 M150 50 L170 30"/>',
  };
  return `<g transform="translate(${x},${y}) scale(${size / 200})" stroke="${printPalette.ink}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round">${paths[name]}</g>`;
}
function box(x: number, y: number, w: number, h: number, label = "") {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="none" stroke="${printPalette.ink}" stroke-width="2"/>${label ? text(label, x + 16, y + 30, 20) : ""}`;
}
export function pageSvg(
  page: ActivityPage | undefined,
  resource: Pick<PrintableResource, "title" | "language" | "ageBandId">,
  number = 1,
  total = 1,
  includeIllustrations = true,
) {
  if (!page) throw new Error("Missing activity page");
  let body = "";
  const pics = page.pictures ?? ["leaf", "cat", "apple"];
  if (page.kind === "colouring")
    body = pics
      .map((p, i) => illustration(p, 110 + (i % 2) * 400, 290 + Math.floor(i / 2) * 380, 310))
      .join("");
  else if (page.kind === "matching")
    body = pics
      .slice(0, 4)
      .map(
        (p, i) =>
          illustration(p, 95, 260 + i * 220, 150) +
          illustration(pics[(i + 1) % pics.length] ?? "leaf", 665, 260 + i * 220, 150) +
          `<circle cx="310" cy="${335 + i * 220}" r="7" fill="none" stroke="${printPalette.ink}"/><circle cx="620" cy="${335 + i * 220}" r="7" fill="none" stroke="${printPalette.ink}"/>`,
      )
      .join("");
  else if (page.kind === "vocabulary")
    body = pics
      .map(
        (p, i) =>
          box(65 + (i % 2) * 450, 260 + Math.floor(i / 2) * 340, 410, 310) +
          illustration(p, 180 + (i % 2) * 450, 280 + Math.floor(i / 2) * 340, 180) +
          text(page.prompts?.[i] ?? p, 160 + (i % 2) * 450, 535 + Math.floor(i / 2) * 340, 32),
      )
      .join("");
  else if (page.kind === "paste" || page.kind === "drawing" || page.kind === "diagram") {
    const prompts = page.prompts ?? ["Draw your diagram", "Add labels and notes"];
    const heights = prompts.length > 2 ? 250 : 360;
    body = prompts
      .slice(0, 4)
      .map((p, i) => box(65, 260 + i * (heights + 20), 870, heights, p))
      .join("");
    if (includeIllustrations && page.pictures)
      body += illustration(pics[0] ?? "leaf", 740, 280, 130);
  } else if (page.kind === "tracing") {
    body = (page.trace ?? ["A", "B", "C"])
      .slice(0, 4)
      .map((v, i) => {
        const y = 300 + i * 245;
        if (["line", "curve", "zigzag"].includes(v)) {
          const d =
            v === "line"
              ? `M100 ${y + 60} H860`
              : v === "curve"
                ? `M100 ${y + 60} Q280 ${y - 100} 450 ${y + 60} T860 ${y + 60}`
                : `M100 ${y + 60} L260 ${y - 20} L420 ${y + 60} L580 ${y - 20} L740 ${y + 60} L870 ${y - 20}`;
          return (
            `<path d="${d}" fill="none" stroke="${printPalette.ink}" stroke-width="4" stroke-dasharray="5 10"/>` +
            box(65, y + 95, 870, 95)
          );
        }
        return (
          text(v, 80, y + 90, 110, 'font-weight="bold"') +
          `<text x="280" y="${y + 90}" font-family="Arial, sans-serif" font-size="110" fill="none" stroke="${printPalette.ink}" stroke-width="1.4" stroke-dasharray="3 5">${escape(v)}   ${escape(v)}   ${escape(v)}</text>` +
          box(65, y + 120, 870, 90)
        );
      })
      .join("");
  } else if (page.kind === "counting") {
    body = (page.prompts ?? ["1", "2", "3"])
      .slice(0, 5)
      .map((v, i) => {
        const count = Math.min(8, Math.max(1, parseInt(v) || i + 1));
        return (
          Array.from({ length: count }, (_, j) =>
            illustration(pics[0] ?? "leaf", 70 + j * 105, 280 + i * 210, 85),
          ).join("") +
          text(
            String(
              parseInt(page.prompts?.[(i + 1) % (page.prompts?.length ?? 3)] ?? "") ||
                ((i + 1) % 3) + 1,
            ),
            855,
            340 + i * 210,
            55,
          ) +
          `<circle cx="795" cy="${320 + i * 210}" r="6" fill="none" stroke="${printPalette.ink}"/>`
        );
      })
      .join("");
  } else {
    let y = 270;
    if (page.passage) {
      body += lines(page.passage, 65, y, 70, 24);
      y += Math.ceil(page.passage.length / 65) * 34 + 40;
    }
    for (const [i, p] of (page.prompts ?? []).slice(0, 4).entries()) {
      const rowCount = Math.max(1, Math.ceil((p.length + 3) / 70));
      const promptHeight = rowCount * 33;
      const answerHeight = page.kind === "math" ? 110 : 95;
      body += lines(`${i + 1}. ${p}`, 80, y, 70, 23);
      body += box(65, y + promptHeight + 15, 870, answerHeight);
      y += promptHeight + answerHeight + 45;
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="1414" viewBox="0 0 1000 1414"><rect width="1000" height="1414" fill="${printPalette.paper}"/>${text(page.title, 65, 85, 32, 'font-weight="bold"')}${text(`${resource.language} · Ages ${resource.ageBandId} · Name: __________________`, 65, 130, 19)}${lines(page.instruction, 65, 185, 75, 24)}${body}${text(`${number} / ${total}`, 880, 1370, 18)}</svg>`;
}
export function svgData(svg: string) {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
export function supplementaryPage(title: string, prompts: string[]): ActivityPage {
  return { title, instruction: "", kind: "reading", prompts };
}
