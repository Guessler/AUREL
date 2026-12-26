import { Injectable } from '@nestjs/common';

@Injectable()
export class StaffServicesService {
  create() {
    return 'This action adds a new staffService';
  }

  findAll() {
    return `This action returns all staffServices`;
  }

  findOne(id: number) {
    return `This action returns a #${id} staffService`;
  }

  update(id: number) {
    return `This action updates a #${id} staffService`;
  }

  remove(id: number) {
    return `This action removes a #${id} staffService`;
  }
}
