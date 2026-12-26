import { Controller, Get, Post, Patch, Param, Delete } from '@nestjs/common';
import { WorkingHoursService } from './working_hours.service.js';

@Controller('working-hours')
export class WorkingHoursController {
  constructor(private readonly workingHoursService: WorkingHoursService) {}

  @Post()
  create() {
    return this.workingHoursService.create();
  }

  @Get()
  findAll() {
    return this.workingHoursService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.workingHoursService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string) {
    return this.workingHoursService.update(+id);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.workingHoursService.remove(+id);
  }
}
