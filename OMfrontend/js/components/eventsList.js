import { escapeHtml } from "../utils/html.js";

const EVENT_LABELS = {
  CommitCommentEvent: "Commento a un commit",
  CreateEvent: "Creazione di repo, branch o tag",
  DeleteEvent: "Eliminazione di branch o tag",
  DiscussionEvent: "Discussione",
  ForkEvent: "Fork",
  GollumEvent: "Modifica alla wiki",
  IssueCommentEvent: "Commento a una issue",
  IssuesEvent: "Issue",
  MemberEvent: "Nuovo collaboratore",
  PublicEvent: "Repo resa pubblica",
  PullRequestEvent: "Pull request",
  PullRequestReviewCommentEvent: "Commento a una revisione",
  PullRequestReviewEvent: "Revisione di una pull request",
  PushEvent: "Push",
  ReleaseEvent: "Nuova release",
  WatchEvent: "Stella assegnata",
};

function renderEvent(event) {
  const label = EVENT_LABELS[event.type] ?? "Altra attività";
  const date = new Date(event.created_at).toLocaleDateString("it-IT");

  return `
    <li class="om-event py-2">
      <div class="d-flex justify-content-between gap-3">
        <span class="om-violet">${label}</span>
        <small class="om-orange">${escapeHtml(date)}</small>
      </div>
      <div class="small om-text">${escapeHtml(event.repo)}</div>
    </li>
  `;
}

export function renderEventsList(events) {
  if (events.length === 0) return "";

  return `
    <section class="card om-card shadow-lg">
      <div class="card-body">
        <h2 class="h6 mb-3 text-light">Attività recente</h2>
        <ul class="list-unstyled mb-0">
          ${events.slice(0, 5).map(renderEvent).join("")}
        </ul>
      </div>
    </section>
  `;
}
