import { IsString, IsNotEmpty, IsOptional } from 'class-validator';

export class CreateCurseDto {
  @IsString()
  @IsNotEmpty()
  readonly name: string;

  @IsOptional()  
  @IsString()  
  readonly id?: string;  
}
