import { Injectable } from '@nestjs/common';

@Injectable()
export class ServiceCategoriesService {
  create() {
    return 'This action adds a new serviceCategory';
  }

  findAll() {
    return `This action returns all serviceCategories`;
  }

  findOne(id: number) {
    return `This action returns a #${id} serviceCategory`;
  }

  update(id: number) {
    return `This action updates a #${id} serviceCategory`;
  }

  remove(id: number) {
    return `This action removes a #${id} serviceCategory`;
  }
}
