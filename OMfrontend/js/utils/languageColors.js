const DEFAULT_COLORS = { background: "#6c757d", text: "#fff" };

const LANGUAGE_COLORS = {
  JavaScript: { background: "#f1e05a", text: "#000" },
  TypeScript: { background: "#3178c6", text: "#fff" },
  Python: { background: "#3572a5", text: "#fff" },
  PHP: { background: "#8892bf", text: "#000" },
  HTML: { background: "#e34c26", text: "#000" },
  CSS: { background: "#a879e0", text: "#000" },
  SCSS: { background: "#d4649b", text: "#000" },
  Shell: { background: "#89e051", text: "#000" },
  Java: { background: "#b07219", text: "#000" },
  Go: { background: "#00add8", text: "#000" },
  C: { background: "#a8b0b8", text: "#000" },
  "C++": { background: "#f34b7d", text: "#000" },
  "C#": { background: "#3aa655", text: "#000" },
  Ruby: { background: "#cc342d", text: "#fff" },
  Rust: { background: "#dea584", text: "#000" },
  Vue: { background: "#41b883", text: "#000" },
};

export function languageColors(language) {
  return LANGUAGE_COLORS[language] ?? DEFAULT_COLORS;
}
