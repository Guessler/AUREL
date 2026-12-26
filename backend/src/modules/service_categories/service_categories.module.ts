import { Module } from '@nestjs/common';
import { ServiceCategoriesService } from './service_categories.service.js';
import { ServiceCategoriesController } from './service_categories.controller.js';

@Module({
  controllers: [ServiceCategoriesController],
  providers: [ServiceCategoriesService],
})
export class ServiceCategoriesModule {}
