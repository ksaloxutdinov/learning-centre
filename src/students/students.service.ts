import { Injectable } from '@nestjs/common';
import { CreateStudentDto } from './dto/create-student.dto';
import { Cache } from '@nestjs/cache-manager';

@Injectable()
export class StudentsService {
  private readonly students: CreateStudentDto[] = [];

  constructor(private cacheService: Cache) {}

  async create(createStudentDto: CreateStudentDto) {
    this.students.push(createStudentDto); 
    await this.cacheService.set('students', this.students);
    return 'Student created successfully!';
  }

  async findAll() {
    const cachedStudents = await this.cacheService.get('students');
    if (cachedStudents) {
      return cachedStudents; 
    }
    return this.students;
  }

  findOne(id: string) {
    return this.students.find(student => student.id === id);
  }

  async remove(id: string) {
    const index = this.students.findIndex(student => student.id === id);
    if (index > -1) {
      this.students.splice(index, 1);
      await this.cacheService.set('students', this.students); 
      return 'Student removed!';
    }
    return 'Student not found!';
  }
}
