import { ApiProperty } from '@nestjs/swagger';
import { IsOptional } from 'class-validator';

export class AssignAssetDto {
  @ApiProperty({ required: false, description: 'ID of the user to whom the asset is assigned' })
@IsOptional()

  assigneeId?: string;

  @ApiProperty({ required: false, description: 'Department to which the asset is assigned' })
@IsOptional()
  department?: string;
}
