import { Controller, Get, Post, Patch, Param, Delete } from '@nestjs/common';
import { StaffBreaksService } from './staff_breaks.service.js';

@Controller('staff-breaks')
export class StaffBreaksController {
  constructor(private readonly staffBreaksService: StaffBreaksService) {}

  @Post()
  create() {
    return this.staffBreaksService.create();
  }

  @Get()
  findAll() {
    return this.staffBreaksService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.staffBreaksService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string) {
    return this.staffBreaksService.update(+id);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.staffBreaksService.remove(+id);
  }
}
