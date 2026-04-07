import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Category } from './entities/category.entity';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category)
    private readonly categoriesRepository: Repository<Category>,
  ) {}

  async create(createCategoryDto: CreateCategoryDto): Promise<Category> {
    const category = this.categoriesRepository.create(createCategoryDto);
    return this.categoriesRepository.save(category);
  }

  async findAll(): Promise<Category[]> {
    return this.categoriesRepository.find();
  }

  async findOne(id: number): Promise<Category> {
    const category = await this.categoriesRepository.findOne({ 
      where: { id },
      relations: ['products'],
    });

    if (!category) {
      throw new NotFoundException(`Categoria com ID ${id} não encontrada`);
    }

    return category;
  }

  async update(id: number, updateCategoryDto: UpdateCategoryDto): Promise<Category> {
    const category = await this.findOne(id);
    Object.assign(category, updateCategoryDto);
    return this.categoriesRepository.save(category);
  }

  // Soft Delete - não remove do banco, apenas marca deletedAt
  async remove(id: number): Promise<void> {
    const category = await this.findOne(id);
    await this.categoriesRepository.softRemove(category);
  }

  // Restaurar categoria deletada
  async restore(id: number): Promise<Category> {
    await this.categoriesRepository.restore(id);
    return this.findOne(id);
  }

  // Listar incluindo deletados
  async findAllWithDeleted(): Promise<Category[]> {
    return this.categoriesRepository.find({ withDeleted: true });
  }
}
