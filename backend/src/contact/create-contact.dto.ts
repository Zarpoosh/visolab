import { Transform } from 'class-transformer';
import { IsEmail, IsIn, IsOptional, IsString, Length, MaxLength } from 'class-validator';

const trim = ({ value }: { value: unknown }) => (typeof value === 'string' ? value.trim() : value);

export class CreateContactDto {
  @Transform(trim) @IsString() @Length(2, 80) name: string;
  @Transform(trim) @IsEmail() @MaxLength(120) email: string;
  @Transform(trim) @IsOptional() @IsString() @MaxLength(120) company?: string;
  @IsIn(['ai', 'vision', 'web', 'automation', 'other']) topic: string;
  @Transform(trim) @IsString() @Length(10, 2000) message: string;
}
