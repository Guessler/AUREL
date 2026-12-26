import { Module } from '@nestjs/common';
import { PrismaModule } from '../../prisma/prisma.module.js';
import { AdminServiceCategoriesController } from './admin-service_categories.controller.js';
import { ServiceCategoriesController } from './service_categories.controller.js';
import { ServiceCategoriesService } from './service_categories.service.js';

@Module({
  imports: [PrismaModule],
  controllers: [ServiceCategoriesController, AdminServiceCategoriesController],
  providers: [ServiceCategoriesService],
})
export class ServiceCategoriesModule {}
