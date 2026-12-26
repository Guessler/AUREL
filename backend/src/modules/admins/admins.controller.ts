import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  Res,
  UseGuards,
} from '@nestjs/common';
import type { Response } from 'express';
import { CurrentUser } from '../../common/decorators/current-user.decorator.js';
import { CurrentUserId } from '../../common/decorators/current-user-id.decorator.js';
import { JwtAccessGuard } from '../../common/guards/jwt-access.guard.js';
import { JwtRefreshGuard } from '../../common/guards/jwt-refresh.guard.js';
import type { JwtPayload } from '../../common/types/auth.types.js';
import { AdminsService, type SafeAdmin } from './admins.service.js';
import { ChangePasswordDto } from './dto/change-password.dto.js';
import { CreateAdminDto } from './dto/create-admin.dto.js';
import { LoginAdminDto } from './dto/login-admin.dto.js';
import { UpdateAdminDto } from './dto/update-admin.dto.js';

@Controller('admin')
export class AdminsController {
  constructor(private readonly adminsService: AdminsService) {}

  @Post()
  create(@Body() dto: CreateAdminDto): Promise<SafeAdmin> {
    return this.adminsService.create(dto);
  }

  @Post('login')
  login(@Body() dto: LoginAdminDto, @Res({ passthrough: true }) response: Response): Promise<SafeAdmin> {
    return this.adminsService.login(dto, response);
  }

  @UseGuards(JwtRefreshGuard)
  @Post('refresh')
  refresh(
    @CurrentUser() payload: JwtPayload,
    @Res({ passthrough: true }) response: Response,
  ): Promise<SafeAdmin> {
    return this.adminsService.refresh(payload, response);
  }

  @Post('logout')
  @HttpCode(HttpStatus.NO_CONTENT)
  logout(@Res({ passthrough: true }) response: Response): void {
    this.adminsService.logout(response);
  }

  @UseGuards(JwtAccessGuard)
  @Get('me')
  me(@CurrentUserId() id: string): Promise<SafeAdmin> {
    return this.adminsService.getCurrent(id);
  }

  @UseGuards(JwtAccessGuard)
  @Patch('me')
  updateMe(
    @CurrentUserId() id: string,
    @Body() dto: UpdateAdminDto,
  ): Promise<SafeAdmin> {
    return this.adminsService.update(id, dto);
  }

  @UseGuards(JwtAccessGuard)
  @Patch('me/password')
  async changePassword(
    @CurrentUserId() id: string,
    @Body() dto: ChangePasswordDto,
  ): Promise<{ message: string }> {
    await this.adminsService.changePassword(id, dto);
    return { message: 'Password updated' };
  }

  @UseGuards(JwtAccessGuard)
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id') id: string): Promise<void> {
    return this.adminsService.remove(id);
  }
}
