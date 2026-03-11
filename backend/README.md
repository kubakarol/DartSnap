# DartSnap Backend (FastAPI)

Backend REST API for DartSnap (dart scoring app).

## Uruchomienie

1. Utwórz wirtualne środowisko Pythona (np. `python -m venv venv`).
2. Aktywuj je (`venv\Scripts\activate` na Windowsie).
3. Zainstaluj zależności:
   ```sh
   pip install -r requirements.txt
   ```
4. Uruchom serwer:
   ```sh
   uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
   ```

## Endpoints (MVP)

- `POST /analyze/reference-board` – analiza pustej tarczy (referencja)
- `POST /analyze/turn` – analiza tury (zdjęcie z rzutkami)
- `POST /turns/confirm` – zapis i potwierdzenie wyniku tury (MVP - zapisywane w pamięci)

## Notatka
Ten backend jest szkieletem MVP. Logika analizy obrazu jest uproszczona i może wymagać rozszerzenia.
