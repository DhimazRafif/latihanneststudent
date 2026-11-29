import { IsEmail, IsString, MinLength } from 'class-validator';

export class CreateStudentDto {
  @IsString()
  id: string;

  @MinLength(3, { message: 'Nama harus lebih panjang dari 3 karakter' })
  name: string;

  @IsEmail({}, { message: ' Email tidak valid' })
  email: string;

  @IsString()
  major: string;
}
