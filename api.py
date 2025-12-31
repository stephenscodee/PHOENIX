from fastapi import APIRouter

router = APIRouter()

@router.post("/generate")
async def generate_video(prompt: str):
    return {"status": "processing", "message": f"Generating video for: {prompt}"}

@router.get("/status/{job_id}")
async def get_status(job_id: str):
    return {"job_id": job_id, "status": "completed", "video_url": "http://example.com/video.mp4"}
