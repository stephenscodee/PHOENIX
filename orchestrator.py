from typing import List
from pydantic import BaseModel
import instructor
from openai import OpenAI
from app.core import settings

client = instructor.patch(OpenAI(api_key=settings.OPENAI_API_KEY))

class Scene(BaseModel):
    description: str
    visual_prompt: str
    audio_prompt: str
    duration: int

class VideoPlan(BaseModel):
    title: str
    style_context: str
    scenes: List[Scene]

class Orchestrator:
    def plan_video(self, user_prompt: str, style: str) -> VideoPlan:
        return client.chat.completions.create(
            model="gpt-4o",
            response_model=VideoPlan,
            messages=[
                {"role": "system", "content": f"You are a creative director. Plan a short video based on the user's idea in {style} style. Break it into scenes."},
                {"role": "user", "content": user_prompt}
            ],
        )
