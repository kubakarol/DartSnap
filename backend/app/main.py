from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional, Dict, Any
import numpy as np
import cv2

app = FastAPI(
    title="DartSnap API",
    description="Backend do aplikacji DartSnap - analiza tarczy do darta",
    version="0.1.0",
)

# CORS: allow frontend running on localhost (or any origin during MVP)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class CalibrationResult(BaseModel):
    center: List[float]
    radius: float
    rotation: Optional[float] = None


class DetectedThrow(BaseModel):
    x: float
    y: float
    sector: str
    multiplier: int
    points: int
    confidence: float


class AnalyzeTurnResult(BaseModel):
    detectedThrows: List[DetectedThrow]
    totalPoints: int
    confidence: float


class ConfirmTurnRequest(BaseModel):
    gameId: str
    playerId: str
    turnId: str
    totalPoints: int
    detectedThrows: List[DetectedThrow]
    corrected: bool = False


@app.post("/analyze/reference-board", response_model=CalibrationResult)
async def analyze_reference_board(image: UploadFile = File(...)):
    """Analizuje zdjęcie pustej tarczy i wylicza kalibrację (środek, promień, orientację)."""
    data = await image.read()
    npimg = np.frombuffer(data, np.uint8)
    img = cv2.imdecode(npimg, cv2.IMREAD_COLOR)
    if img is None:
        raise HTTPException(status_code=400, detail="Nieprawidłowy plik obrazu")

    # TODO: Replace with robust detection
    h, w = img.shape[:2]
    center = [w / 2.0, h / 2.0]
    radius = min(w, h) * 0.45

    return CalibrationResult(center=center, radius=radius, rotation=0.0)


@app.post("/analyze/turn", response_model=AnalyzeTurnResult)
async def analyze_turn(
    referenceImage: UploadFile = File(...),
    turnImage: UploadFile = File(...),
):
    """Porównuje zdjęcie tur z referencją i wykrywa trafienia."""
    # TODO: Replace with real comparison pipeline.
    ref_data = await referenceImage.read()
    turn_data = await turnImage.read()

    ref_np = np.frombuffer(ref_data, np.uint8)
    turn_np = np.frombuffer(turn_data, np.uint8)

    ref_img = cv2.imdecode(ref_np, cv2.IMREAD_GRAYSCALE)
    turn_img = cv2.imdecode(turn_np, cv2.IMREAD_GRAYSCALE)

    if ref_img is None or turn_img is None:
        raise HTTPException(status_code=400, detail="Nieprawidłowe pliki obrazu")

    if ref_img.shape != turn_img.shape:
        # wyrównanie rozmiaru / transformacja do ref
        turn_img = cv2.resize(turn_img, (ref_img.shape[1], ref_img.shape[0]))

    diff = cv2.absdiff(ref_img, turn_img)
    _, thresh = cv2.threshold(diff, 30, 255, cv2.THRESH_BINARY)
    contours, _ = cv2.findContours(thresh, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)

    detected: List[DetectedThrow] = []
    for cnt in contours:
        area = cv2.contourArea(cnt)
        if area < 50:
            continue
        x, y, w, h = cv2.boundingRect(cnt)
        cx = x + w / 2.0
        cy = y + h / 2.0
        detected.append(
            DetectedThrow(
                x=float(cx),
                y=float(cy),
                sector="?",
                multiplier=1,
                points=0,
                confidence=0.5,
            )
        )

    total_points = sum(t.points for t in detected)
    confidence = 0.5 if detected else 0.0

    return AnalyzeTurnResult(
        detectedThrows=detected,
        totalPoints=total_points,
        confidence=confidence,
    )


@app.post("/turns/confirm")
async def confirm_turn(request: ConfirmTurnRequest):
    """Zapisuje / potwierdza wynik tury. (MVP: brak zapisu trwałego)"""
    # TODO: Integracja z Firestore / bazą danych
    return {"status": "ok", "stored": False, "received": request.dict()}
