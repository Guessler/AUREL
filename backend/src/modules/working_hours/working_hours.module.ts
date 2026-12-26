import { Module } from '@nestjs/common';
import { WorkingHoursService } from './working_hours.service.js';
import { WorkingHoursController } from './working_hours.controller.js';

@Module({
  controllers: [WorkingHoursController],
  providers: [WorkingHoursService],
})
export class WorkingHoursModule {}
