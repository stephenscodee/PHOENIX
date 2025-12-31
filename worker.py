from celery import Celery
from app.core import settings
from app.services.orchestrator import Orchestrator
from app.services.media_generator import MediaGenerator
from app.services.video_engine import VideoEngine

celery_app = Celery('phoenix_worker', broker=settings.REDIS_URL, backend=settings.REDIS_URL)

@celery_app.task(name="generate_full_video")
def generate_full_video_task(user_prompt: str, style: str, project_id: str):
    orchestrator = Orchestrator()
    generator = MediaGenerator()
    engine = VideoEngine()
    
    # 1. Plan
    plan = orchestrator.plan_video(user_prompt, style)
    
    # 2. Generate Assets
    clips = []
    for scene in plan.scenes:
        img_url = generator.generate_image(scene.visual_prompt, style)
        vid_url = generator.generate_video_clip(img_url, scene.visual_prompt)
        # In a real app, we'd download the clip to a temp path
        clips.append(vid_url)
        
    audio_url = generator.generate_audio_track(user_prompt)
    
    # 3. Render (Simulated paths for now)
    # output_path = f"/tmp/{project_id}.mp4"
    # engine.compose_video(clips, audio_url, output_path)
    
    return {"project_id": project_id, "video_url": "https://api.phoenix.ai/exports/final.mp4"}
