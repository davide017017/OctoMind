const SLOW_AFTER_MS = 4000;

export function showLoading(el) {
  el.innerHTML = `
    <div class="d-flex align-items-center gap-2">
      <div class="spinner-border om-violet flex-shrink-0" aria-hidden="true"></div>
      <span data-loading-text>Caricamento in corso…</span>
    </div>
  `;

  const text = el.querySelector("[data-loading-text]");
  const timer = setTimeout(() => {
    text.textContent =
      "Il server si sta avviando, può richiedere fino a un minuto";
  }, SLOW_AFTER_MS);

  return () => clearTimeout(timer);
}
