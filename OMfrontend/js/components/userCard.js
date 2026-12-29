import { escapeHtml, formatNumber, safeUrl } from "../utils/html.js";

function renderCount(value, label, color, prefix = "") {
  return `
    <div class="fw-bold text-light fs-5">${prefix}${formatNumber(value)}</div>
    <div class="small mb-2 ${color}">${label}</div>
  `;
}

export function renderUserCard(user, stats) {
  const login = escapeHtml(user.login);
  const avatar = safeUrl(user.avatar_url);
  const profile = safeUrl(user.profile_url);

  return `
    <section class="card om-card shadow-lg">
      <div class="card-body text-center p-4">
        ${
          avatar &&
          `<img
            src="${avatar}"
            alt="Avatar di ${login}"
            class="om-avatar rounded-circle mb-4 shadow"
            width="160"
            height="160"
          />`
        }
        <h2 class="h4 text-light mb-1">${escapeHtml(user.name || user.login)}</h2>
        <p class="om-violet mb-4">@${login}</p>

        <div class="mb-4">
          ${renderCount(user.public_repos, "Repository", "om-orange")}
          ${renderCount(stats.total_stars, "Stelle totali", "om-violet", stats.partial ? "almeno " : "")}
          ${renderCount(user.followers, "Follower", "om-orange")}
          ${renderCount(user.following, "Seguiti", "om-violet")}
        </div>

        ${
          profile &&
          `<a href="${profile}" target="_blank" rel="noopener" class="btn btn-accent w-100">
            Vedi su GitHub
          </a>`
        }
      </div>
    </section>
  `;
}
