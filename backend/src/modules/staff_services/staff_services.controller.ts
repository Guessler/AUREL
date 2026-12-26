import { Controller, Get, Post, Patch, Param, Delete } from '@nestjs/common';
import { StaffServicesService } from './staff_services.service.js';

@Controller('staff-services')
export class StaffServicesController {
  constructor(private readonly staffServicesService: StaffServicesService) {}

  @Post()
  create() {
    return this.staffServicesService.create();
  }

  @Get()
  findAll() {
    return this.staffServicesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.staffServicesService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string) {
    return this.staffServicesService.update(+id);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.staffServicesService.remove(+id);
  }
}
