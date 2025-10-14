export const justifyText = (text: string, width = 80): string => {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];

  let currentLine: string[] = [];
  let currentLength = 0;

  for (const word of words) {
    if (currentLength + word.length + currentLine.length > width) {
      lines.push(justifyLine(currentLine, width));
      currentLine = [];
      currentLength = 0;
    }
    currentLine.push(word);
    currentLength += word.length;
  }
  // Derniere ligne: aligne a gauche
  if (currentLine.length > 0) {
    lines.push(currentLine.join(" "));
  }
  return lines.join("\n");
};

const justifyLine = (words: string[], width: number): string => {
  // un seul mot pas besoin de justification
  if (words.length === 1) return words[0].padEnd(width, " ");

  const totalChars = words.reduce((sum, word) => sum + word.length, 0);
  const totalSpaces = width - totalChars;
  const gaps = words.length - 1;
  const spaceEach = Math.floor(totalSpaces / gaps);
  let extra = totalSpaces % gaps;

  let line = "";
  for (let i = 0; i < words.length - 1; i++) {
    line += words[i];
    line += " ".repeat(spaceEach + (extra > 0 ? 1 : 0));
    if (extra > 0) extra--;
  }
  line += words[words.length - 1];

  return line;
};
