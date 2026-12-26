import { Injectable } from '@nestjs/common';
import { REFRESH_TOKEN_COOKIE } from '../types/auth.types.js';
import { JwtCookieGuard } from './jwt-cookie.guard.js';

@Injectable()
export class JwtRefreshGuard extends JwtCookieGuard {
  protected readonly cookieName = REFRESH_TOKEN_COOKIE;
  protected readonly tokenType = 'refresh' as const;
}
