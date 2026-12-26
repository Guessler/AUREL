import { Module } from '@nestjs/common';
import { StaffBreaksService } from './staff_breaks.service.js';
import { StaffBreaksController } from './staff_breaks.controller.js';

@Module({
  controllers: [StaffBreaksController],
  providers: [StaffBreaksService],
})
export class StaffBreaksModule {}
