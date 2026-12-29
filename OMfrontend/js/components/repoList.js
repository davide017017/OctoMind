import { escapeHtml, formatNumber, safeUrl } from "../utils/html.js";

const DEFAULT_COLORS = { background: "#6c757d", text: "#fff" };

const LANGUAGE_COLORS = {
  JavaScript: { background: "#f1e05a", text: "#000" },
  TypeScript: { background: "#3178c6", text: "#fff" },
  Python: { background: "#3572a5", text: "#fff" },
  PHP: { background: "#8892bf", text: "#000" },
  HTML: { background: "#e34c26", text: "#000" },
  CSS: { background: "#563d7c", text: "#fff" },
  Shell: { background: "#89e051", text: "#000" },
  Java: { background: "#b07219", text: "#000" },
  Go: { background: "#00add8", text: "#000" },
};

function renderLanguage(language) {
  if (!language) return "<span></span>";
  const { background, text } = LANGUAGE_COLORS[language] ?? DEFAULT_COLORS;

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
    <div class="col-md-6 col-xl-4">
      <article class="om-tile h-100 d-flex flex-column p-4 rounded">
        <h3 class="h6 text-center text-light mb-3 fw-bold">${name}</h3>
        <p class="om-description om-text small flex-grow-1 mb-3">
          ${escapeHtml(repo.description || "Nessuna descrizione.")}
        </p>
        <div class="d-flex justify-content-between align-items-start gap-2">
          ${renderLanguage(repo.language)}
          <span class="om-orange fw-semibold text-nowrap">
            <span aria-hidden="true">⭐</span>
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
            class="btn btn-accent btn-sm w-100 mt-3"
            aria-label="Vedi repository ${name}"
          >
            Vedi repository
          </a>`
        }
      </article>
    </div>
  `;
}

function renderTotals(repos, stats) {
  const total = formatNumber(stats.total_repos);
  const stars = formatNumber(stats.total_stars);
  const parts = [
    stats.partial
      ? `${total} repository, almeno ${stars} stelle (contate su ${formatNumber(stats.counted_repos)} repository)`
      : `${total} repository, ${stars} stelle in totale`,
  ];
  if (repos.length < stats.total_repos) {
    parts.push(`qui le prime ${formatNumber(repos.length)}`);
  }
  return `${parts.join("; ")}.`;
}

export function renderRepoList(repos, stats) {
  if (repos.length === 0) {
    return `<p class="om-text">Nessuna repository pubblica.</p>`;
  }

  return `
    <section class="card om-card shadow-lg mb-4">
      <div class="card-body">
        <h2 class="h5 text-light">Repository</h2>
        <p class="small om-text mb-4">${renderTotals(repos, stats)}</p>
        <div class="row g-4">${repos.map(renderRepo).join("")}</div>
      </div>
    </section>
  `;
}
