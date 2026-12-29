import { escapeHtml, formatNumber, safeUrl } from "../utils/html.js";

function renderCount(value, label, prefix = "") {
  return `
    <li>
      <strong class="om-count">${prefix}${formatNumber(value)}</strong>
      <span class="small om-text">${label}</span>
    </li>
  `;
}

export function renderUserCard(user, stats) {
  const login = escapeHtml(user.login);
  const avatar = safeUrl(user.avatar_url);
  const profile = safeUrl(user.profile_url);

  return `
    <section class="om-panel om-profile">
      <div class="om-identity">
        ${
          avatar &&
          `<img
            src="${avatar}"
            alt="Avatar di ${login}"
            class="om-avatar"
            width="96"
            height="96"
          />`
        }
        <div>
          <h2 class="h4 mb-1">${escapeHtml(user.name || user.login)}</h2>
          <p class="om-violet mb-0">@${login}</p>
        </div>
      </div>

      <ul class="om-counts list-unstyled mb-0">
        ${renderCount(user.public_repos, "Repository")}
        ${renderCount(stats.total_stars, "Stelle totali", stats.partial ? "<small>almeno</small> " : "")}
        ${renderCount(user.followers, "Follower")}
        ${renderCount(user.following, "Seguiti")}
      </ul>

      ${
        profile &&
        `<a href="${profile}" target="_blank" rel="noopener" class="btn btn-accent">
          Vedi su GitHub
        </a>`
      }
    </section>
  `;
}
