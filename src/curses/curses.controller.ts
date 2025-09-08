import { Controller, Get, Post, Body, Param, Delete } from '@nestjs/common';
import { CursesService } from './curses.service';

@Controller('curses')
export class CursesController {
  constructor(private readonly cursesService: CursesService) {}

  @Post()
  create(@Body() createCurseDto: any) {
    return this.cursesService.create(createCurseDto);
  }

  @Get()
  findAll() {
    return this.cursesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.cursesService.findOne(id);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.cursesService.remove(id);
  }
}
