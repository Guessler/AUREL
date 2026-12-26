import { Injectable } from '@nestjs/common';

@Injectable()
export class StaffBreaksService {
  create() {
    return 'This action adds a new staffBreak';
  }

  findAll() {
    return `This action returns all staffBreaks`;
  }

  findOne(id: number) {
    return `This action returns a #${id} staffBreak`;
  }

  update(id: number) {
    return `This action updates a #${id} staffBreak`;
  }

  remove(id: number) {
    return `This action removes a #${id} staffBreak`;
  }
}
