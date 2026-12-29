# OctoMind

Applicazione web per esplorare i profili GitHub: dati dell'utente, repository ordinate per stelle e attività recente. Un backend FastAPI interroga le API pubbliche di GitHub, un frontend statico mostra i risultati.

Demo: https://octomind.netlify.app/ (dopo un periodo di inattività il server può impiegare fino a un minuto per avviarsi)

<img src="OMfrontend/img/octomind.webp" alt="Illustrazione di OctoMind" width="280">

## Stack

- Backend (`OMbackend`): Python 3.12, FastAPI, HTTPX, SlowAPI; deploy su Render
- Frontend (`OMfrontend`): HTML, CSS, JavaScript a moduli, Bootstrap 5.3; deploy su Netlify

## Endpoint

| Metodo | Percorso | Risposta |
| --- | --- | --- |
| GET | `/health` | Stato del servizio |
| GET | `/users/{username}` | Dati dell'utente |
| GET | `/users/{username}/repos` | Fino a 100 repository, ordinate per stelle |
| GET | `/users/{username}/summary` | Utente, repository, eventi pubblici e statistiche (stelle totali, linguaggi principali) |

- Gli endpoint `/users` accettano 30 richieste al minuto per client.
- Stelle e linguaggi sono contati al massimo su 500 repository, le più aggiornate. Se il totale è incompleto, in `/summary` il campo `stats.partial` vale `true`.
- Gli errori hanno la forma `{"error": {"code": "...", "message": "..."}}`.

## Avvio in locale

Backend, su http://127.0.0.1:8000:

```bash
cd OMbackend
python -m venv .venv
source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload
```

Frontend, in un secondo terminale, su http://127.0.0.1:5500:

```bash
python -m http.server 5500 --directory OMfrontend
```

## Variabili d'ambiente

| Nome | Uso |
| --- | --- |
| `GITHUB_TOKEN` | Token GitHub, facoltativo: senza, GitHub consente 60 richieste all'ora |
| `ALLOWED_ORIGINS` | Origini ammesse dal CORS, separate da virgola; se manca, vale solo la demo |

## Test

```bash
cd OMbackend
pip install -r requirements-dev.txt
pytest
```

## Licenza

[MIT](LICENSE)
