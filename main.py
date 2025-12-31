from fastapi import FastAPI
from app.api import router as api_router

app = FastAPI(title="PHOENIX AI Engine", version="0.1.0")

app.include_router(api_router, prefix="/api/v1")

@app.get("/")
async def root():
    return {"message": "PHOENIX AI Engine is active"}
