import { fetchUserSummary, INVALID_USERNAME } from "./api/github.js";
import { renderEventsList } from "./components/eventsList.js";
import { renderRepoList } from "./components/repoList.js";
import { renderUserCard } from "./components/userCard.js";
import { showError } from "./ui/error.js";
import { showLoading } from "./ui/loading.js";

const USERNAME_PATTERN = /^[A-Za-z0-9-]{1,39}$/;

const form = document.getElementById("searchForm");
const input = document.getElementById("username");
const status = document.getElementById("status");
const result = document.getElementById("result");

let controller = null;

async function search(username) {
  controller?.abort();
  controller = null;
  result.replaceChildren();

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
      <div class="row g-4">
        <div class="col-lg-3">${renderUserCard(data.user, data.stats)}</div>
        <div class="col-lg-9">
          ${renderRepoList(data.repos, data.stats)}
          ${renderEventsList(data.events)}
        </div>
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

result.addEventListener("click", (event) => {
  const example = event.target.closest("[data-username]");
  if (!example) return;
  input.value = example.dataset.username;
  input.focus();
  search(example.dataset.username);
});
