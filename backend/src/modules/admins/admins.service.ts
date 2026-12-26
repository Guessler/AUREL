import {
  ConflictException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import type { Response } from 'express';
import { REFRESH_TOKEN_TTL } from '../../common/auth.constants.js';
import type { JwtPayload } from '../../common/types/auth.types.js';
import { clearAuthCookies, setAuthCookies } from '../../common/utils/auth-cookies.js';
import { PrismaService } from '../../prisma/prisma.module.js';
import { ChangePasswordDto } from './dto/change-password.dto.js';
import { CreateAdminDto } from './dto/create-admin.dto.js';
import { LoginAdminDto } from './dto/login-admin.dto.js';
import { UpdateAdminDto } from './dto/update-admin.dto.js';

const BCRYPT_ROUNDS = 10;

export interface SafeAdmin {
  id: string;
  email: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
}

interface AdminRecord extends SafeAdmin {
  passwordHash: string;
}

function toSafeAdmin({ id, email, name, createdAt, updatedAt }: AdminRecord): SafeAdmin {
  return { id, email, name, createdAt, updatedAt };
}

@Injectable()
export class AdminsService {
  constructor(
    private readonly db: PrismaService,
    private readonly jwtService: JwtService,
  ) {}

  async create({ email, password, name }: CreateAdminDto): Promise<SafeAdmin> {
    const normalizedEmail = email.trim().toLowerCase();
    const existing = await this.db.orm.public.Admin.where({ email: normalizedEmail }).first();
    if (existing) {
      throw new ConflictException('Admin with this email already exists');
    }

    const passwordHash = await bcrypt.hash(password, BCRYPT_ROUNDS);
    const admin = await this.db.orm.public.Admin.create({
      email: normalizedEmail,
      name: name.trim(),
      passwordHash,
    });
    return toSafeAdmin(admin);
  }

  async login({ email, password }: LoginAdminDto, response: Response): Promise<SafeAdmin> {
    const admin = await this.db.orm.public.Admin.where({ email: email.trim().toLowerCase() }).first();
    if (!admin || !(await bcrypt.compare(password, admin.passwordHash))) {
      throw new UnauthorizedException('Invalid email or password');
    }

    await this.issueTokens(admin, response);
    return toSafeAdmin(admin);
  }

  async refresh({ sub }: JwtPayload, response: Response): Promise<SafeAdmin> {
    const admin = await this.db.orm.public.Admin.where({ id: sub }).first();
    if (!admin) {
      throw new UnauthorizedException('Admin not found');
    }

    await this.issueTokens(admin, response);
    return toSafeAdmin(admin);
  }

  logout(response: Response): void {
    clearAuthCookies(response);
  }

  private async issueTokens(admin: AdminRecord, response: Response): Promise<void> {
    const accessToken = await this.jwtService.signAsync({
      sub: admin.id,
      email: admin.email,
      type: 'access',
    } satisfies JwtPayload);
    const refreshToken = await this.jwtService.signAsync(
      { sub: admin.id, email: admin.email, type: 'refresh' } satisfies JwtPayload,
      { expiresIn: REFRESH_TOKEN_TTL },
    );
    setAuthCookies(response, accessToken, refreshToken);
  }

  async getCurrent(id: string): Promise<SafeAdmin> {
    const admin = await this.db.orm.public.Admin.where({ id }).first();
    if (!admin) {
      throw new UnauthorizedException('Admin not found');
    }
    return toSafeAdmin(admin);
  }

  async update(id: string, dto: UpdateAdminDto): Promise<SafeAdmin> {
    const admin = await this.db.orm.public.Admin.where({ id }).first();
    if (!admin) {
      throw new UnauthorizedException('Admin not found');
    }

    const data: { email?: string; name?: string } = {};
    if (dto.email !== undefined) {
      const normalizedEmail = dto.email.trim().toLowerCase();
      const existing = await this.db.orm.public.Admin.where({ email: normalizedEmail }).first();
      if (existing && existing.id !== id) {
        throw new ConflictException('Admin with this email already exists');
      }
      data.email = normalizedEmail;
    }
    if (dto.name !== undefined) {
      data.name = dto.name.trim();
    }
    if (Object.keys(data).length === 0) {
      return toSafeAdmin(admin);
    }

    const updated = await this.db.orm.public.Admin.where({ id }).updateFirst(data);
    if (!updated) {
      throw new NotFoundException('Admin not found');
    }
    return toSafeAdmin(updated);
  }

  async changePassword(id: string, { currentPassword, newPassword }: ChangePasswordDto): Promise<void> {
    const admin = await this.db.orm.public.Admin.where({ id }).first();
    if (!admin) {
      throw new UnauthorizedException('Admin not found');
    }
    if (!(await bcrypt.compare(currentPassword, admin.passwordHash))) {
      throw new UnauthorizedException('Current password is incorrect');
    }

    const passwordHash = await bcrypt.hash(newPassword, BCRYPT_ROUNDS);
    await this.db.orm.public.Admin.where({ id }).updateFirst({ passwordHash });
  }

  async remove(id: string): Promise<void> {
    const deleted = await this.db.orm.public.Admin.where({ id }).deleteFirst();
    if (!deleted) {
      throw new NotFoundException('Admin not found');
    }
  }
}
