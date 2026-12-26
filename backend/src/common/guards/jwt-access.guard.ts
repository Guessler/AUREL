import { Injectable } from '@nestjs/common';
import { ACCESS_TOKEN_COOKIE } from '../types/auth.types.js';
import { JwtCookieGuard } from './jwt-cookie.guard.js';

@Injectable()
export class JwtAccessGuard extends JwtCookieGuard {
  protected readonly cookieName = ACCESS_TOKEN_COOKIE;
  protected readonly tokenType = 'access' as const;
}
