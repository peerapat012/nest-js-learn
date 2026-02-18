import { IsBoolean, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateTaskDto {
  @IsNotEmpty()
  readonly title: string;
  @IsOptional()
  readonly description?: string;
  @IsString()
  @IsOptional()
  readonly status?: string;
  @IsString()
  @IsOptional()
  readonly priority?: string;
  @IsBoolean()
  @IsOptional()
  readonly isCompleted?: boolean;
}
