import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import type { AuthenticatedRequest, JwtPayload, TokenType } from '../types/auth.types.js';

@Injectable()
export abstract class JwtCookieGuard implements CanActivate {
  constructor(protected readonly jwtService: JwtService) {}

  protected abstract readonly cookieName: string;
  protected abstract readonly tokenType: TokenType;

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
    const token = request.cookies?.[this.cookieName];
    if (!token) {
      throw new UnauthorizedException(`${this.cookieName} cookie is missing`);
    }

    try {
      const payload = await this.jwtService.verifyAsync<JwtPayload>(token);
      if (payload.type !== this.tokenType) {
        throw new UnauthorizedException('Invalid token type');
      }
      request.user = payload;
      return true;
    } catch {
      throw new UnauthorizedException('Invalid or expired token');
    }
  }
}
