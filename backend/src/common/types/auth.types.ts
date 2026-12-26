import type { Request } from 'express';

export type TokenType = 'access' | 'refresh';

export interface JwtPayload {
  sub: string;
  email: string;
  type: TokenType;
}

export interface AuthenticatedRequest extends Request {
  user?: JwtPayload;
}

export const ACCESS_TOKEN_COOKIE = 'access_token';
export const REFRESH_TOKEN_COOKIE = 'refresh_token';
