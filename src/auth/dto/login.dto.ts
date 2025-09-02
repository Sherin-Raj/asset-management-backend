import { IsNotEmpty } from 'class-validator';

import { ApiProperty } from '@nestjs/swagger';

export class LoginDto {
  @ApiProperty({ example: 'john.doe' })
   @IsNotEmpty() 
  username: string;

  @ApiProperty({ example: 'P@ssw0rd123' })
   @IsNotEmpty()
  password: string;
}
