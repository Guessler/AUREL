import { Controller, Get, Param } from '@nestjs/common';
import { ServiceCategoriesService } from './service_categories.service.js';

@Controller('service-categories')
export class ServiceCategoriesController {
  constructor(private readonly serviceCategoriesService: ServiceCategoriesService) {}

  @Get()
  findAll() {
    return this.serviceCategoriesService.findAllActive();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.serviceCategoriesService.findOne(id);
  }
}
