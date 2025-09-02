import { IsArray, IsEmail, IsEnum, IsNotEmpty, IsOptional, MinLength } from 'class-validator';

import { ApiProperty } from '@nestjs/swagger';
import { Role } from 'common/enums/role.enum';

export class RegisterDto {
  @ApiProperty({ example: 'john.doe', description: 'Unique username' })
  @IsNotEmpty()
  username: string;

  @ApiProperty({ example: 'P@ssw0rd123', description: 'Strong password' })
  @MinLength(6) 
  password: string;

  @ApiProperty({ example: '12345@gamil.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: ["Admin", "User"], description: 'Roles assigned to the user' })
  @IsOptional()
  @IsArray()
  @IsEnum(Role, { each: true }) // ensures every value is one of the Role enum
  roles?: Role[];
}
