import { Module } from '@nestjs/common';
import { StaffServicesService } from './staff_services.service.js';
import { StaffServicesController } from './staff_services.controller.js';

@Module({
  controllers: [StaffServicesController],
  providers: [StaffServicesService],
})
export class StaffServicesModule {}
