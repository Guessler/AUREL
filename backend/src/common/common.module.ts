import 'dotenv/config';
import { Global, Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { ACCESS_TOKEN_TTL } from './auth.constants.js';
import { JwtAccessGuard } from './guards/jwt-access.guard.js';
import { JwtRefreshGuard } from './guards/jwt-refresh.guard.js';

const jwtSecret = process.env['JWT_SECRET'];
if (!jwtSecret) {
  throw new Error('JWT_SECRET environment variable is required');
}

@Global()
@Module({
  imports: [
    JwtModule.register({
      secret: jwtSecret,
      signOptions: { expiresIn: ACCESS_TOKEN_TTL },
    }),
  ],
  providers: [JwtAccessGuard, JwtRefreshGuard],
  exports: [JwtModule, JwtAccessGuard, JwtRefreshGuard],
})
export class CommonModule {}
