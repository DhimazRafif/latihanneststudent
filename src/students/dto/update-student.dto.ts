import { PartialType } from '@nestjs/mapped-types';
import { CreateStudentDto } from './create-student.dto.js';
import { IsEmail, MinLength } from 'class-validator';

export class UpdateStudentDto extends PartialType(CreateStudentDto) {}
