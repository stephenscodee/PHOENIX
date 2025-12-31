import { Controller, Post, Body, Get, Param } from '@nestjs/common';
import { CreateProjectDto } from './dto/create-project.dto';

@Controller('projects')
export class ProjectController {
  @Post()
  create(@Body() createProjectDto: CreateProjectDto) {
    return { id: 'uuid-123', status: 'PENDING', ...createProjectDto };
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return { id, status: 'RENDERING', progress: 0.45 };
  }
}
