/** Split a heading into two balanced lines at a word boundary (for the two-tone headings). */
export function splitTitle(text: string): [string, string] {
  const words = text.split(" ");
  if (words.length < 3) return [text, ""];
  let best = 1;
  let bestDiff = Infinity;
  for (let i = 1; i < words.length; i++) {
    const diff = Math.abs(words.slice(0, i).join(" ").length - words.slice(i).join(" ").length);
    if (diff < bestDiff) {
      bestDiff = diff;
      best = i;
    }
  }
  return [words.slice(0, best).join(" "), words.slice(best).join(" ")];
}

export const lines = (t: string) => splitTitle(t).filter(Boolean);
