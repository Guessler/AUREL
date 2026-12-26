import { Global, Injectable, Module } from '@nestjs/common';
import { db } from './db.js';

@Injectable()
export class PrismaService {
  readonly orm = db.orm;
  readonly sql = db.sql;
}

@Global()
@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
export class PrismaModule {}
