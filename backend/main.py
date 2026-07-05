import uuid
from contextlib import asynccontextmanager
from pathlib import Path

import cv2
from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from ultralytics import YOLO

BASE_DIR = Path(__file__).parent
MODEL_PATH = BASE_DIR / "model" / "best.pt"
UPLOAD_DIR = BASE_DIR / "uploads"
OUTPUT_DIR = BASE_DIR / "outputs"

UPLOAD_DIR.mkdir(exist_ok=True)
OUTPUT_DIR.mkdir(exist_ok=True)

model: YOLO | None = None


@asynccontextmanager
async def lifespan(app: FastAPI):
    global model
    if MODEL_PATH.exists():
        model = YOLO(str(MODEL_PATH))
        print(f"Loaded YOLO model from {MODEL_PATH}")
    else:
        print(f"Warning: model not found at {MODEL_PATH}. Place best.pt before predicting.")
    yield


app = FastAPI(title="Forest Fire Detection API", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def _create_video_writer(output_path: Path, fps: float, width: int, height: int) -> cv2.VideoWriter:
    """Open a VideoWriter with a browser-compatible H.264 codec."""
    # Web browsers ke liye 'avc1' sabse best hai
    fourcc = cv2.VideoWriter_fourcc(*'avc1')
    writer = cv2.VideoWriter(str(output_path), fourcc, fps, (width, height))
    
    # Agar Windows par avc1 initialize na ho, toh fallback use karein taake API crash na ho
    if not writer.isOpened():
        print("Warning: avc1 codec failed, falling back to mp4v")
        fourcc_fallback = cv2.VideoWriter_fourcc(*'mp4v')
        writer = cv2.VideoWriter(str(output_path), fourcc_fallback, fps, (width, height))
        
    return writer


def process_video(input_path: Path, output_path: Path) -> bool:
    """Run YOLO inference frame-by-frame and write annotated output video."""
    if model is None:
        raise RuntimeError("Model is not loaded")

    cap = cv2.VideoCapture(str(input_path))
    if not cap.isOpened():
        raise ValueError("Unable to open uploaded video")

    fps = cap.get(cv2.CAP_PROP_FPS) or 30.0
    width = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
    height = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))

    writer = _create_video_writer(output_path, fps, width, height)

    fire_detected = False

    try:
        while cap.isOpened():
            ret, frame = cap.read()
            if not ret:
                break

            results = model(frame, verbose=False)
            annotated = results[0].plot()

            if results[0].boxes is not None and len(results[0].boxes) > 0:
                fire_detected = True

            writer.write(annotated)
    finally:
        cap.release()
        writer.release()

    return fire_detected


@app.get("/health")
async def health():
    return {
        "status": "ok",
        "model_loaded": model is not None,
        "model_path": str(MODEL_PATH),
    }


@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    if model is None:
        raise HTTPException(
            status_code=503,
            detail="Model not loaded. Place your trained weights at backend/model/best.pt",
        )

    allowed_suffixes = {".mp4", ".avi", ".mov", ".webm", ".mkv", ".mpeg", ".mpg"}
    suffix = Path(file.filename or "upload.mp4").suffix.lower() or ".mp4"
    is_video_type = file.content_type and file.content_type.startswith("video/")
    
    if not is_video_type and suffix not in allowed_suffixes:
        raise HTTPException(status_code=400, detail="Upload must be a video file")

    file_id = uuid.uuid4().hex
    input_path = UPLOAD_DIR / f"{file_id}{suffix}"
    output_filename = f"{file_id}_processed.mp4"
    output_path = OUTPUT_DIR / output_filename

    content = await file.read()
    input_path.write_bytes(content)

    try:
        fire_detected = process_video(input_path, output_path)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    except RuntimeError as exc:
        raise HTTPException(status_code=503, detail=str(exc)) from exc
    finally:
        if input_path.exists():
            input_path.unlink()

    return {
        "fire_detected": fire_detected,
        "video_url": f"http://localhost:8000/outputs/{output_filename}",
        "filename": output_filename,
    }

# Frontend ko video file serve karne ke liye mount point
app.mount("/outputs", StaticFiles(directory=str(OUTPUT_DIR)), name="outputs")