import { escapeHtml } from "../utils/html.js";

export function showError(el, message) {
  el.innerHTML = `<div class="alert alert-danger">${escapeHtml(message)}</div>`;
}
