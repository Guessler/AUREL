import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { CommonModule } from './common/common.module.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { AdminsModule } from './modules/admins/admins.module.js';
import { BookingsModule } from './modules/bookings/bookings.module.js';
import { ServiceCategoriesModule } from './modules/service_categories/service_categories.module.js';
import { ServicesModule } from './modules/services/services.module.js';
import { StaffBreaksModule } from './modules/staff_breaks/staff_breaks.module.js';
import { StaffModule } from './modules/staff/staff.module.js';
import { StaffServicesModule } from './modules/staff_services/staff_services.module.js';
import { WorkingHoursModule } from './modules/working_hours/working_hours.module.js';

@Module({
  imports: [
    CommonModule,
    PrismaModule,
    ServicesModule,
    ServiceCategoriesModule,
    StaffModule,
    StaffServicesModule,
    WorkingHoursModule,
    StaffBreaksModule,
    BookingsModule,
    AdminsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
