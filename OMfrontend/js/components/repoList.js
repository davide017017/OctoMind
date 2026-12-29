import { languageColors } from "../utils/languageColors.js";
import { escapeHtml, formatNumber, safeUrl } from "../utils/html.js";

function renderLanguage(language) {
  if (!language) return "<span></span>";
  const { background, text } = languageColors(language);

  return `
    <span class="badge" style="background:${background}; color:${text}">
      ${escapeHtml(language)}
    </span>
  `;
}

function renderRepo(repo) {
  const name = escapeHtml(repo.name);
  const url = safeUrl(repo.repo_url);

  return `
      <article class="om-tile d-flex flex-column p-3">
        <h3 class="h6 om-violet mb-2 fw-bold">${name}</h3>
        <p class="om-text small flex-grow-1 mb-3">
          ${escapeHtml(repo.description || "Nessuna descrizione.")}
        </p>
        <div class="d-flex justify-content-between align-items-center gap-2">
          ${renderLanguage(repo.language)}
          <span class="om-orange fw-semibold text-nowrap">
            <span aria-hidden="true">★</span>
            ${formatNumber(repo.stars)}
            <span class="visually-hidden">stelle</span>
          </span>
        </div>
        ${
          url &&
          `<a
            href="${url}"
            target="_blank"
            rel="noopener"
            class="btn btn-accent w-100 mt-3"
            aria-label="Vedi repository ${name}"
          >
            Vedi repository
          </a>`
        }
      </article>
  `;
}

function renderNotes(repos, stats) {
  const notes = [];
  if (stats.partial) {
    notes.push(
      `Stelle e linguaggi contati sulle ${formatNumber(stats.counted_repos)} repository aggiornate più di recente.`,
    );
  }
  if (repos.length < stats.total_repos) {
    notes.push(`Qui sotto le ${formatNumber(repos.length)} con più stelle.`);
  }
  return notes.length ? `<p class="small om-text">${notes.join(" ")}</p>` : "";
}

export function renderRepoList(repos, stats) {
  if (repos.length === 0) {
    return `<section class="om-panel"><p class="om-text mb-0">Nessuna repository pubblica.</p></section>`;
  }

  return `
    <section class="om-panel">
      <h2 class="h5 mb-3">Repository</h2>
      ${renderNotes(repos, stats)}
      <div class="om-repos">${repos.map(renderRepo).join("")}</div>
    </section>
  `;
}
