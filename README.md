# DartSnap

DartSnap to aplikacja MVP do liczenia punktów w grze w darta na podstawie zdjęć tarczy.

## Architektura
- **Frontend**: React + Expo (PWA / web) + TypeScript
- **Backend**: Python + FastAPI
- **CV**: OpenCV (porównanie referencyjne)
- **Dane**: planowane Firestore + Storage (MVP może działać lokalnie)

## Uruchomienie

### Backend
```sh
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### Frontend
```sh
cd frontend
npm install
npm run web
```

## Jak pomagać w rozwoju MVP
- Dodać zapis stanu gry (Firestore / AsyncStorage)
- Zaimplementować skanowanie tarczy (kamera / upload)
- Rozszerzyć backend o rzeczywiste wykrywanie trafień
- Obsłużyć scenariusze 301 / 501 oraz rotację graczy
