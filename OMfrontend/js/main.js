import { fetchUserSummary, INVALID_USERNAME } from "./api/github.js";
import { renderEventsList } from "./components/eventsList.js";
import { renderLanguages } from "./components/languages.js";
import { renderRepoList } from "./components/repoList.js";
import { renderUserCard } from "./components/userCard.js";
import { showError } from "./ui/error.js";
import { showLoading } from "./ui/loading.js";

const USERNAME_PATTERN = /^[A-Za-z0-9-]{1,39}$/;

const form = document.getElementById("searchForm");
const input = document.getElementById("username");
const status = document.getElementById("status");
const result = document.getElementById("result");
const examples = document.getElementById("examples");

let controller = null;

async function search(username) {
  controller?.abort();
  controller = null;
  result.replaceChildren();
  // Il form resta lo stesso elemento: la classe lo sposta solo via CSS.
  document.body.classList.remove("is-home");

  if (!username) {
    showError(status, "Inserisci un nome utente GitHub.");
    return;
  }
  if (!USERNAME_PATTERN.test(username)) {
    showError(status, INVALID_USERNAME);
    return;
  }

  const current = new AbortController();
  controller = current;
  const stopLoading = showLoading(status);

  try {
    const data = await fetchUserSummary(username, current.signal);
    if (current.signal.aborted) return;

    result.innerHTML = `
      ${renderUserCard(data.user, data.stats)}
      ${renderLanguages(data.stats.top_languages)}
      <div class="om-columns">
        ${renderRepoList(data.repos, data.stats)}
        ${renderEventsList(data.events)}
      </div>
    `;
    status.innerHTML = `<span class="visually-hidden">Profilo caricato.</span>`;
  } catch (err) {
    if (current.signal.aborted) return;
    showError(status, err.message);
  } finally {
    stopLoading();
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  search(input.value.trim());
});

examples.addEventListener("click", (event) => {
  const example = event.target.closest("[data-username]");
  if (!example) return;
  input.value = example.dataset.username;
  input.focus();
  search(example.dataset.username);
});
