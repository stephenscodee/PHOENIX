import asyncio
import os
import tempfile
from typing import List, Dict, Any
import ffmpeg
from PIL import Image
import cv2
import numpy as np

class VideoProcessor:
    def __init__(self):
        self.temp_dir = tempfile.mkdtemp()
    
    async def create_video_from_images(
        self, 
        image_paths: List[str], 
        durations: List[float],
        output_path: str,
        resolution: tuple = (1920, 1080),
        fps: int = 30
    ) -> str:
        """Create video from sequence of images"""
        
        if len(image_paths) != len(durations):
            raise ValueError("Number of images must match number of durations")
        
        # Resize all images to target resolution
        resized_paths = []
        for i, img_path in enumerate(image_paths):
            resized_path = os.path.join(self.temp_dir, f"resized_{i}.jpg")
            await self.resize_image(img_path, resized_path, resolution)
            resized_paths.append(resized_path)
        
        # Create video using ffmpeg
        (
            ffmpeg
            .input('concat:' + '|'.join(resized_paths), 
                   format='concat', 
                   safe=0)
            .output(output_path, 
                   vcodec='libx264', 
                   pix_fmt='yuv420p',
                   r=fps,
                   crf=23)
            .overwrite_output()
            .run(capture_stdout=True, capture_stderr=True)
        )
        
        return output_path
    
    async def resize_image(self, input_path: str, output_path: str, resolution: tuple):
        """Resize image to target resolution maintaining aspect ratio"""
        
        with Image.open(input_path) as img:
            # Calculate aspect ratio
            img_ratio = img.width / img.height
            target_ratio = resolution[0] / resolution[1]
            
            if img_ratio > target_ratio:
                # Image is wider, crop width
                new_width = int(img.height * target_ratio)
                left = (img.width - new_width) // 2
                img = img.crop((left, 0, left + new_width, img.height))
            else:
                # Image is taller, crop height
                new_height = int(img.width / target_ratio)
                top = (img.height - new_height) // 2
                img = img.crop((0, top, img.width, top + new_height))
            
            # Resize to target resolution
            img = img.resize(resolution, Image.Resampling.LANCZOS)
            img.save(output_path, 'JPEG', quality=95)
    
    async def add_transitions(
        self, 
        video_path: str, 
        transitions: List[Dict[str, Any]],
        output_path: str
    ) -> str:
        """Add transitions between scenes"""
        
        # This is a simplified version - in production, you'd use more sophisticated
        # transition handling with ffmpeg complex filters
        
        input_video = ffmpeg.input(video_path)
        
        # Apply transitions based on type
        for i, transition in enumerate(transitions):
            if transition.get('type') == 'fade':
                # Apply fade transition
                pass  # Implementation would go here
            elif transition.get('type') == 'slide':
                # Apply slide transition
                pass  # Implementation would go here
        
        (
            input_video
            .output(output_path, vcodec='libx264', crf=23)
            .overwrite_output()
            .run(capture_stdout=True, capture_stderr=True)
        )
        
        return output_path
    
    async def add_audio(
        self, 
        video_path: str, 
        voice_path: str, 
        music_path: str,
        output_path: str,
        voice_volume: float = 0.8,
        music_volume: float = 0.3
    ) -> str:
        """Add voice over and background music to video"""
        
        input_video = ffmpeg.input(video_path)
        input_voice = ffmpeg.input(voice_path).filter('volume', voice_volume)
        input_music = ffmpeg.input(music_path).filter('volume', music_volume)
        
        # Mix audio tracks
        mixed_audio = ffmpeg.filter([input_voice, input_music], 'amix', inputs=2)
        
        # Combine video with mixed audio
        (
            ffmpeg
            .concat(input_video, mixed_audio, v=1, a=1)
            .output(output_path, vcodec='libx264', acodec='aac', crf=23)
            .overwrite_output()
            .run(capture_stdout=True, capture_stderr=True)
        )
        
        return output_path
    
    async def add_subtitles(
        self, 
        video_path: str, 
        subtitles: List[Dict[str, Any]],
        output_path: str
    ) -> str:
        """Add subtitles to video"""
        
        # Create subtitle file
        subtitle_path = os.path.join(self.temp_dir, "subtitles.srt")
        await self.create_srt_file(subtitles, subtitle_path)
        
        # Add subtitles to video
        input_video = ffmpeg.input(video_path)
        
        (
            input_video
            .filter('subtitles', subtitle_path)
            .output(output_path, vcodec='libx264', crf=23)
            .overwrite_output()
            .run(capture_stdout=True, capture_stderr=True)
        )
        
        return output_path
    
    async def create_srt_file(self, subtitles: List[Dict[str, Any]], output_path: str):
        """Create SRT subtitle file"""
        
        with open(output_path, 'w') as f:
            for i, subtitle in enumerate(subtitles, 1):
                start_time = self.seconds_to_srt_time(subtitle['start'])
                end_time = self.seconds_to_srt_time(subtitle['end'])
                
                f.write(f"{i}\n")
                f.write(f"{start_time} --> {end_time}\n")
                f.write(f"{subtitle['text']}\n\n")
    
    def seconds_to_srt_time(self, seconds: float) -> str:
        """Convert seconds to SRT time format"""
        hours = int(seconds // 3600)
        minutes = int((seconds % 3600) // 60)
        secs = int(seconds % 60)
        millisecs = int((seconds % 1) * 1000)
        return f"{hours:02d}:{minutes:02d}:{secs:02d},{millisecs:03d}"
    
    async def optimize_video(self, input_path: str, output_path: str, target_size_mb: int = 50):
        """Optimize video for web/mobile"""
        
        # Get video duration
        probe = ffmpeg.probe(input_path)
        duration = float(probe['streams'][0]['duration'])
        
        # Calculate target bitrate
        target_bitrate = (target_size_mb * 8 * 1024 * 1024) // duration
        
        (
            ffmpeg
            .input(input_path)
            .output(output_path, 
                   vcodec='libx264',
                   acodec='aac',
                   video_bitrate=f"{target_bitrate}",
                   crf=23,
                   preset='medium')
            .overwrite_output()
            .run(capture_stdout=True, capture_stderr=True)
        )
        
        return output_path
    
    async def create_thumbnail(self, video_path: str, output_path: str, timestamp: float = 1.0):
        """Create thumbnail from video"""
        
        (
            ffmpeg
            .input(video_path, ss=timestamp)
            .output(output_path, vframes=1, format='image2', vcodec='mjpeg')
            .overwrite_output()
            .run(capture_stdout=True, capture_stderr=True)
        )
        
        return output_path
    
    def cleanup(self):
        """Clean up temporary files"""
        import shutil
        shutil.rmtree(self.temp_dir, ignore_errors=True)

# Global video processor instance
video_processor = VideoProcessor()
