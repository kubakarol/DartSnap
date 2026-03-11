# DartSnap Frontend (Expo + PWA)

Front-end aplikacji DartSnap jako PWA (React Native + Expo Web).

## Uruchamianie

1. Zainstaluj zależności:
   ```sh
   cd frontend
   npm install
   ```

2. Uruchom deweloperski serwer Expo (web):
   ```sh
   npm run web
   ```

3. Otwórz aplikację w przeglądarce (domyślnie http://localhost:19006).

## Co jest zaimplementowane
- Podstawowa nawigacja między ekranami (Home / Nowa gra / Skanowanie / Wynik)
- UI MVP z krokami:
  - tworzenie gry,
  - skan referencyjny,
  - skan tury,
  - prezentacja wyniku analizy.

## Co jest do zrobienia
- Obsługa aparatu / uploadu zdjęć (Expo Camera / `<input type="file" />` dla web)
- Integracja z backendem FastAPI (`/analyze/reference-board`, `/analyze/turn`, `/turns/confirm`)
- Przechowywanie stanu gry (Firestore / Storage) lub lokalnie (np. `AsyncStorage`)
- Detekcja trafień i kalkulacja punktów w backendzie
