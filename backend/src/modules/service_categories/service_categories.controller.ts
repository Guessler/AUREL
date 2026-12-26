import { Controller, Get, Post, Patch, Param, Delete } from '@nestjs/common';
import { ServiceCategoriesService } from './service_categories.service.js';

@Controller('service-categories')
export class ServiceCategoriesController {
  constructor(private readonly serviceCategoriesService: ServiceCategoriesService) {}

  @Post()
  create() {
    return this.serviceCategoriesService.create();
  }

  @Get()
  findAll() {
    return this.serviceCategoriesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.serviceCategoriesService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string) {
    return this.serviceCategoriesService.update(+id);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.serviceCategoriesService.remove(+id);
  }
}
