import { escapeHtml, formatNumber } from "../utils/html.js";
import { languageColors } from "../utils/languageColors.js";

export function renderLanguages(languages = []) {
  if (languages.length === 0) return "";

  const segments = languages
    .map(
      ({ language, repos }) =>
        `<span style="flex-grow:${Number(repos)}; background:${languageColors(language).background}"></span>`,
    )
    .join("");

  const legend = languages
    .map(
      ({ language, repos }) => `
        <li class="d-flex align-items-center gap-2">
          <span
            class="om-swatch"
            style="background:${languageColors(language).background}"
            aria-hidden="true"
          ></span>
          ${escapeHtml(language)}
          <strong class="om-orange">${formatNumber(repos)}</strong>
        </li>
      `,
    )
    .join("");

  return `
    <section class="om-panel">
      <h2 class="h5 mb-3">
        Linguaggi principali
        <small class="om-text fs-6 fw-normal">per numero di repository</small>
      </h2>
      <div class="om-language-bar" aria-hidden="true">${segments}</div>
      <ul class="list-unstyled d-flex flex-wrap column-gap-4 row-gap-2 mt-3 mb-0">
        ${legend}
      </ul>
    </section>
  `;
}
