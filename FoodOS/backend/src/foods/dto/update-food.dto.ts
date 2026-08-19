import { IsDateString, IsInt, IsOptional, IsString, MaxLength, Min } from 'class-validator';

export class UpdateFoodDto {
  @IsOptional()
  @IsString()
  readonly name: string;

  @IsOptional()
  @IsDateString()
  readonly expirationDate: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  readonly quantity : number;

  @IsOptional()
  @IsString()
  @MaxLength(50)
  readonly category : string;
}
