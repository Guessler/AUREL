import { Injectable } from '@nestjs/common';

@Injectable()
export class WorkingHoursService {
  create() {
    return 'This action adds a new workingHour';
  }

  findAll() {
    return `This action returns all workingHours`;
  }

  findOne(id: number) {
    return `This action returns a #${id} workingHour`;
  }

  update(id: number) {
    return `This action updates a #${id} workingHour`;
  }

  remove(id: number) {
    return `This action removes a #${id} workingHour`;
  }
}
