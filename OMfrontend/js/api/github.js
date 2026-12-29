import { API_BASE_URL } from "../../config.js";

export const INVALID_USERNAME =
  "Nome utente non valido: usa solo lettere, numeri e trattini, massimo 39 caratteri.";

function messageForStatus(status) {
  if (status === 404) return "Utente GitHub non trovato.";
  if (status === 422) return INVALID_USERNAME;
  if (status === 429) return "Troppe ricerche ravvicinate. Riprova tra un minuto.";
  if (status === 503) return "Servizio momentaneamente non disponibile. Riprova più tardi.";
  if (status === 504) return "GitHub non ha risposto in tempo. Riprova.";
  if (status >= 500) return "Si è verificato un problema sul server. Riprova tra poco.";
  return "Richiesta non riuscita. Riprova.";
}

export async function fetchUserSummary(username, signal) {
  let res;
  try {
    res = await fetch(
      `${API_BASE_URL}/users/${encodeURIComponent(username)}/summary`,
      { signal },
    );
  } catch (err) {
    if (err.name === "AbortError") throw err;
    throw new Error("Server non raggiungibile. Controlla la connessione e riprova.");
  }

  if (!res.ok) throw new Error(messageForStatus(res.status));

  return res.json();
}
