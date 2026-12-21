const BULLET = /^(?:[-•*–]|\d+[.)])\s+/;

export type InsightsText = { kind: 'list' | 'paragraphs'; items: string[] };

/**
 * The model answers in plain text, asked for «- …» lines. Bulleted lines become a list (markers
 * dropped); text with no markers at all stays as paragraphs, so nothing the model said is lost.
 */
export function parseInsightsText(text: string): InsightsText {
  const lines = text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  const bulleted = lines.some((line) => BULLET.test(line));
  return {
    kind: bulleted ? 'list' : 'paragraphs',
    items: bulleted ? lines.map((line) => line.replace(BULLET, '').trim()).filter(Boolean) : lines,
  };
}
