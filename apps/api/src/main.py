from fastapi import FastAPI, APIRouter
from fastapi.middleware.cors import CORSMiddleware
from src.api.v1 import router as api_v1_router

app = FastAPI(
    title="ARCA API",
    description="API for ARCA - Artifact & Report Creation Atelier",
    version="1.0.0",
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, restrict this
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(api_v1_router, prefix="/api/v1")

@app.get("/health")
async def health_check():
    return {"status": "ok", "version": "1.0.0"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("src.main:app", host="0.0.0.0", port=8000, reload=True)
