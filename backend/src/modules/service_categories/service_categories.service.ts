import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { slugify } from '../../common/utils/slugify.js';
import { PrismaService } from '../../prisma/prisma.module.js';
import { CreateServiceCategoryDto } from './dto/create-service-category.dto.js';
import { UpdateServiceCategoryDto } from './dto/update-service-category.dto.js';

@Injectable()
export class ServiceCategoriesService {
  constructor(private readonly db: PrismaService) {}

  async create(dto: CreateServiceCategoryDto) {
    const slug = dto.slug ?? slugify(dto.name);
    if (!slug) {
      throw new ConflictException('Unable to generate a valid slug from the category name');
    }
    await this.ensureSlugIsFree(slug);

    return this.db.orm.public.ServiceCategory.create({
      name: dto.name.trim(),
      slug,
      description: dto.description,
      imageUrl: dto.imageUrl,
      sortOrder: dto.sortOrder,
      isActive: dto.isActive,
    });
  }

  findAllActive() {
    return this.db.orm.public.ServiceCategory.where({ isActive: true })
      .orderBy([(c) => c.sortOrder.asc(), (c) => c.name.asc()])
      .all();
  }

  async findOne(id: string) {
    const category = await this.db.orm.public.ServiceCategory.where({ id }).first();
    if (!category) {
      throw new NotFoundException('Service category not found');
    }
    return category;
  }

  async update(id: string, dto: UpdateServiceCategoryDto) {
    await this.findOne(id);
    if (dto.slug !== undefined) {
      await this.ensureSlugIsFree(dto.slug, id);
    }

    const data: {
      name?: string;
      slug?: string;
      description?: string;
      imageUrl?: string;
      sortOrder?: number;
      isActive?: boolean;
    } = {};
    if (dto.name !== undefined) data.name = dto.name.trim();
    if (dto.slug !== undefined) data.slug = dto.slug;
    if (dto.description !== undefined) data.description = dto.description;
    if (dto.imageUrl !== undefined) data.imageUrl = dto.imageUrl;
    if (dto.sortOrder !== undefined) data.sortOrder = dto.sortOrder;
    if (dto.isActive !== undefined) data.isActive = dto.isActive;

    if (Object.keys(data).length === 0) {
      return this.findOne(id);
    }

    const updated = await this.db.orm.public.ServiceCategory.where({ id }).updateFirst(data);
    if (!updated) {
      throw new NotFoundException('Service category not found');
    }
    return updated;
  }

  async remove(id: string): Promise<void> {
    await this.findOne(id);
    const linkedService = await this.db.orm.public.Service.where({ categoryId: id }).first();
    if (linkedService) {
      throw new ConflictException('Cannot delete a category that has linked services');
    }

    const deleted = await this.db.orm.public.ServiceCategory.where({ id }).deleteFirst();
    if (!deleted) {
      throw new NotFoundException('Service category not found');
    }
  }

  private async ensureSlugIsFree(slug: string, excludeId?: string): Promise<void> {
    const existing = await this.db.orm.public.ServiceCategory.where({ slug }).first();
    if (existing && existing.id !== excludeId) {
      throw new ConflictException('Service category with this slug already exists');
    }
  }
}
