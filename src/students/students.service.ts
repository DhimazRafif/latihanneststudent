import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateStudentDto } from './dto/create-student.dto.js';
import { UpdateStudentDto } from './dto/update-student.dto.js';
import { Student } from './entities/student.entity.js';
import { randomUUID } from 'crypto';

@Injectable()
export class StudentsService {
  private studentList: Student[] = [];

  create(createStudentDto: CreateStudentDto): Student {
    const student: Student = {
      id: createStudentDto.id,
      name: createStudentDto.name,
      email: createStudentDto.email,
      major: createStudentDto.major,
    };
    this.studentList.push(student);
    return student;
  }

  findAll() {
    return [...this.studentList];
  }

  findOne(id: string): Student {
    const student = this.studentList.find((s) => s.id === id);
    if (!student) {
      throw new NotFoundException(
        `student dengan id berikut ${id} tidak ditemukan`,
      );
    }
    return student;
  }

  update(id: string, updateStudentDto: UpdateStudentDto) {
    const student = this.findOne(id);
    Object.assign(student, updateStudentDto);
    return student;
  }

  remove(id: string) {
    const student = this.findOne(id);
    this.studentList = this.studentList.filter((s) => s.id !== id);
  }
}
