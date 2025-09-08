import { Injectable } from '@nestjs/common';
import { Cache } from '@nestjs/cache-manager'; 
import { CreateCurseDto } from './dto/create-curse.dto'; 

@Injectable()
export class CursesService {
  constructor(private cacheService: Cache) {}

  private readonly curses: CreateCurseDto[] = [];

  async create(createCurseDto: CreateCurseDto) {
    this.curses.push(createCurseDto); 
    await this.cacheService.set('curses', this.curses); 
    return 'Curse created successfully!';
  }

  async findAll() {
    const cachedCurses = await this.cacheService.get('curses');
    if (cachedCurses) {
    }
    return this.curses;
  }

  findOne(id: string) {
    return this.curses.find(curse => curse.id === id);
  }

  async remove(id: string) {
    const index = this.curses.findIndex(curse => curse.id === id);
    if (index > -1) {
      this.curses.splice(index, 1);
      await this.cacheService.set('curses', this.curses); 
      return 'Curse removed!';
    }
    return 'Curse not found!';
  }
}
