/** Monoline formation guides in a 100 × 120 writing cell, not font outlines. */
export const formationPaths: Record<string, string[]> = {
  A: ["M12 100 L50 10 L88 100", "M28 64 H72"],
  B: ["M18 10 V100", "M18 10 H52 C92 10 92 54 52 54 H18", "M18 54 H55 C98 54 98 100 55 100 H18"],
  C: ["M86 24 C55 -5 12 14 12 55 C12 101 55 120 86 89"],
  D: ["M18 10 V100", "M18 10 H44 C104 10 104 100 44 100 H18"],
  E: ["M82 10 H18 V100 H82", "M18 54 H68"],
  F: ["M82 10 H18 V100", "M18 54 H68"],
  G: ["M86 24 C55 -5 12 14 12 55 C12 101 60 117 86 86 V62 H56"],
  H: ["M18 10 V100", "M82 10 V100", "M18 55 H82"],
  I: ["M28 10 H72", "M50 10 V100", "M28 100 H72"],
  J: ["M80 10 V78 C80 112 20 112 20 78"],
  K: ["M18 10 V100", "M82 10 L18 57 L82 100"],
  L: ["M18 10 V100 H82"],
  M: ["M12 100 V10 L50 60 L88 10 V100"],
  N: ["M18 100 V10 L82 100 V10"],
  O: ["M50 10 C0 10 0 100 50 100 C100 100 100 10 50 10"],
  P: ["M18 100 V10 H54 C98 10 98 55 54 55 H18"],
  Q: ["M50 10 C0 10 0 100 50 100 C100 100 100 10 50 10", "M58 78 L90 110"],
  R: ["M18 100 V10 H54 C98 10 98 55 54 55 H18", "M50 55 L88 100"],
  S: ["M84 24 C65 -5 13 9 17 38 C20 65 88 49 85 80 C82 110 30 118 13 88"],
  T: ["M10 10 H90", "M50 10 V100"],
  U: ["M18 10 V70 C18 112 82 112 82 70 V10"],
  V: ["M12 10 L50 100 L88 10"],
  W: ["M8 10 L28 100 L50 48 L72 100 L92 10"],
  X: ["M15 10 L85 100", "M85 10 L15 100"],
  Y: ["M12 10 L50 55 L88 10", "M50 55 V100"],
  Z: ["M15 10 H85 L15 100 H85"],
  "0": ["M50 10 C5 10 5 100 50 100 C95 100 95 10 50 10"],
  "1": ["M30 30 L52 10 V100"],
  "2": ["M18 30 C22 -2 86 3 82 36 C80 53 55 65 18 100 H86"],
  "3": ["M18 20 C56 -5 99 17 70 47 L48 52 C103 47 99 113 18 95"],
  "4": ["M68 10 L15 70 H90", "M68 10 V100"],
  "5": ["M84 10 H23 V50 C90 31 104 111 20 95"],
  "6": ["M78 12 C5 20 1 113 56 101 C109 92 86 38 33 57"],
  "7": ["M15 10 H87 L35 100"],
  "8": ["M50 55 C0 44 7 10 50 10 C93 10 100 44 50 55 C-2 66 5 102 50 102 C95 102 102 66 50 55"],
  "9": ["M73 56 C16 77 2 13 49 10 C101 6 88 96 22 104"],
  अ: ["M13 32 C46 14 49 46 26 50 C61 51 58 85 15 80", "M43 54 H72", "M72 20 V100", "M63 20 H91"],
  आ: [
    "M8 32 C36 14 39 46 18 50 C50 51 49 85 9 80",
    "M34 54 H61",
    "M61 20 V100",
    "M85 20 V100",
    "M52 20 H95",
  ],
  इ: ["M18 18 H83", "M60 18 C42 32 75 42 59 57 C39 69 36 95 71 96", "M40 68 C14 62 17 93 40 92"],
  ई: [
    "M18 18 H83",
    "M60 18 C42 32 75 42 59 57 C39 69 36 95 71 96",
    "M40 68 C14 62 17 93 40 92",
    "M60 18 C83 -8 94 8 80 15",
  ],
  उ: ["M18 20 H82", "M58 20 V49 C24 28 13 70 43 70 C83 57 89 104 36 99"],
  क: ["M10 20 H90", "M60 20 V100", "M60 42 C15 22 8 80 60 70 C92 43 106 83 83 96"],
  म: ["M10 20 H90", "M25 20 V70 C25 91 55 86 55 66 H25", "M55 66 H78", "M78 20 V100"],
};
export function traceGuide(value: string, x: number, y: number, scale = 1, model = false) {
  const paths = formationPaths[value] ?? formationPaths[value.toUpperCase()];
  if (!paths) return "";
  const starts = paths
    .map((d) => {
      const m = d.match(/^M([\d.]+) ([\d.]+)/);
      return m ? `<circle cx="${m[1]}" cy="${m[2]}" r="3.8" fill="currentColor"/>` : "";
    })
    .join("");
  return `<g transform="translate(${x} ${y}) scale(${scale})" color="#17131f" fill="none" stroke="currentColor" stroke-width="${model ? 3 : 2.6}" stroke-linecap="round" stroke-linejoin="round">${paths.map((d, i) => `<path d="${d}" ${model ? "" : 'stroke-dasharray="1 7"'}/>${i === 0 && !model ? '<path d="M8 112 H30 M25 108 L30 112 L25 116" stroke-width="1.5"/>' : ""}`).join("")}${!model ? starts : ""}</g>`;
}
export function tracingRow(value: string) {
  if (["line", "curve", "zigzag"].includes(value)) {
    const d =
      value === "line"
        ? "M30 80 H650"
        : value === "curve"
          ? "M30 80 Q140 0 250 80 T650 80"
          : "M30 90 L150 25 L270 90 L390 25 L510 90 L650 25";
    return `<svg xmlns="http://www.w3.org/2000/svg" width="700" height="140" viewBox="0 0 700 140"><path d="${d}" fill="none" stroke="#17131f" stroke-width="3" stroke-dasharray="1 8" stroke-linecap="round"/></svg>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="700" height="140" viewBox="0 0 700 140">${traceGuide(value, 5, 8, 1, true)}${[150, 300, 450].map((x) => traceGuide(value, x, 8)).join("")}<path d="M5 118 H680 M5 63 H680" stroke="#b8b3c2" stroke-width="1"/></svg>`;
}
