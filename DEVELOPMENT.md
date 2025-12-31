# PHOENIX Development Guide

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Python 3.9+
- Docker & Docker Compose
- PostgreSQL 15+
- Redis 7+
- Expo CLI

### Environment Setup

1. **Clone and setup environment**
```bash
git clone <repository>
cd PHOENIX
cp .env.example .env
# Edit .env with your API keys
```

2. **Start infrastructure with Docker**
```bash
docker-compose up -d postgres redis minio
```

3. **Setup Backend Services**

**NestJS API Service:**
```bash
cd backend/api-service
npm install
npm run build
npm run start:dev
```

**FastAPI AI Service:**
```bash
cd backend/ai-service
pip install -r requirements.txt
uvicorn main:app --reload --host 0.0.0.0 --port 8001
```

4. **Setup Mobile App**
```bash
cd mobile
npm install
npx expo start
```

## 🏗️ Architecture Overview

### Backend Services

#### API Service (NestJS - Port 3000)
- **Purpose**: Main API gateway, user management, project tracking
- **Tech**: NestJS, TypeScript, PostgreSQL, TypeORM
- **Key Features**:
  - JWT Authentication
  - RESTful APIs
  - Database ORM
  - WebSocket support

#### AI Service (FastAPI - Port 8001)
- **Purpose**: AI model orchestration, video processing
- **Tech**: FastAPI, Python, Celery, Redis
- **Key Features**:
  - AI model integration
  - Background job processing
  - Real-time progress updates
  - Video processing pipeline

### Database Schema

**Core Tables:**
- `users` - User accounts and subscriptions
- `projects` - Video project metadata
- `videos` - Generated video files and status
- `scenes` - AI-planned video scenes
- `assets` - Generated images, audio, etc.
- `render_jobs` - Background processing jobs

### Mobile App (React Native + Expo)
- **Tech Stack**: React Native, Expo, TypeScript
- **Navigation**: React Navigation
- **UI**: Custom components with gradients
- **Real-time**: WebSocket integration

## 🔧 Development Workflow

### 1. Creating a Video Project

**Mobile App Flow:**
1. User enters prompt in `CreateVideoScreen`
2. API call to `/api/projects` creates project
3. Navigate to `VideoProgressScreen`
4. WebSocket connection for real-time updates

**Backend Processing:**
1. AI Service receives video generation request
2. Scene planning with GPT-4
3. Image generation with Stable Diffusion
4. Video composition with FFmpeg
5. Audio generation and mixing
6. Upload to object storage

### 2. Real-time Progress Updates

**WebSocket Flow:**
```typescript
// Mobile
const socket = io('ws://localhost:8001');
socket.emit('join_room', { userId, projectId });
socket.on('progress', (data) => updateProgress(data));

// Backend
@WebSocket('/ws')
class ProgressGateway {
  @SubscribeMessage('join_room')
  handleJoinRoom(client: Socket, data: any) {
    client.join(data.userId);
  }
  
  broadcastProgress(userId: string, progress: any) {
    this.server.to(userId).emit('progress', progress);
  }
}
```

### 3. AI Model Integration

**Scene Planning:**
```python
async def plan_scenes(prompt: str, duration: int, style: str):
    response = openai.chat.completions.create(
        model="gpt-4",
        messages=[{"role": "user", "content": planning_prompt}],
        temperature=0.7
    )
    return parse_scenes(response.choices[0].message.content)
```

**Image Generation:**
```python
async def generate_image(prompt: str):
    output = replicate.run(
        "stability-ai/stable-diffusion",
        input={"prompt": prompt, "width": 512, "height": 512}
    )
    return str(output[0])
```

## 📱 Mobile App Structure

### Screens
- `HomeScreen` - Main dashboard
- `CreateVideoScreen` - Video creation form
- `VideoProgressScreen` - Real-time progress
- `VideoPreviewScreen` - Video playback and sharing
- `GalleryScreen` - User's video library

### Key Components
- `VideoPlayer` - Custom video player
- `ProgressBar` - Animated progress indicator
- `PromptInput` - Multi-line text input
- `StyleSelector` - Video style options

### Navigation
Stack Navigator with the following flow:
```
Home → CreateVideo → VideoProgress → VideoPreview
  ↓         ↓              ↓              ↓
Gallery ← CreateVideo ← VideoProgress ← VideoPreview
```

## 🗄️ Database Management

### Migrations
```bash
# Generate new migration
npx typeorm migration:generate -n MigrationName

# Run migrations
npx typeorm migration:run

# Revert migration
npx typeorm migration:revert
```

### Seeding Data
```bash
# Seed users and sample data
npm run seed
```

## 🧪 Testing

### Backend Tests
```bash
# API Service
cd backend/api-service
npm run test
npm run test:e2e

# AI Service
cd backend/ai-service
pytest
```

### Mobile Tests
```bash
cd mobile
npm run test
```

## 🚀 Deployment

### Docker Deployment
```bash
# Build and deploy all services
docker-compose up -d

# View logs
docker-compose logs -f

# Scale services
docker-compose up -d --scale celery-worker=3
```

### Environment Variables
Key variables for production:
- `NODE_ENV=production`
- `JWT_SECRET` (strong random string)
- `OPENAI_API_KEY`
- `REPLICATE_API_TOKEN`
- Database credentials
- SSL certificates

## 🔍 Debugging

### Common Issues

**AI Service Not Responding:**
- Check Redis connection
- Verify API keys
- Review Celery worker logs

**Mobile App Connection Issues:**
- Ensure API URLs are correct
- Check network permissions
- Verify WebSocket endpoint

**Database Connection Errors:**
- Verify PostgreSQL is running
- Check connection string
- Review user permissions

### Logging

**Backend Logs:**
```bash
# API Service
docker-compose logs -f api-service

# AI Service
docker-compose logs -f ai-service

# Database
docker-compose logs -f postgres
```

**Mobile Debugging:**
```bash
# Expo development server
npx expo start --dev-client

# View device logs
npx expo start --tunnel
```

## 📚 API Documentation

### API Endpoints

**Authentication:**
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/refresh`

**Projects:**
- `GET /api/projects` - List user projects
- `POST /api/projects` - Create new project
- `GET /api/projects/:id` - Get project details
- `PUT /api/projects/:id` - Update project

**Videos:**
- `GET /api/videos` - List user videos
- `POST /api/videos/generate` - Start video generation
- `GET /api/videos/:id` - Get video details
- `GET /api/videos/:id/stream` - Stream video

**WebSocket Events:**
- `join_room` - Join progress updates room
- `progress` - Receive progress updates
- `complete` - Video generation complete

## 🔄 CI/CD Pipeline

### GitHub Actions
```yaml
name: Deploy PHOENIX
on:
  push:
    branches: [main]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Run tests
        run: npm run test
  deploy:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - name: Deploy to production
        run: docker-compose up -d
```

## 📈 Monitoring

### Health Checks
- `/api/health` - API service health
- `/ai/health` - AI service health
- Database connection checks
- Redis connection checks

### Metrics
- Request response times
- Video generation success rates
- User engagement metrics
- Resource usage monitoring

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## 📞 Support

For development issues:
- Check this guide
- Review logs
- Create an issue in the repository
- Join the development Discord
