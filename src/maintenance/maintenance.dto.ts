// maintenance.dto.ts
import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsUUID, IsDateString, IsNumber, IsOptional } from 'class-validator';

export class CreateMaintenanceDto {
  @ApiProperty({ example: 'b1e6c7f0-3a72-4a7b-9b5d-3f1f6d62d8a5', description: 'Asset ID (UUID)' })
  @IsUUID()
  assetId: string;

  @ApiProperty({ example: 'ABC Vendor Pvt Ltd', description: 'Vendor responsible for maintenance' })
  @IsString()
  vendor: string;

  @ApiProperty({ example: 'Quarterly air conditioning service', description: 'Maintenance description' })
  @IsString()
  description: string;

  @ApiProperty({ example: '2025-08-28', description: 'Maintenance date (YYYY-MM-DD)' })
  @IsDateString()
  date: string;

  @ApiProperty({ example: 1200.50, description: 'Maintenance cost' })
  @IsNumber()
  cost: number;

  @ApiProperty({ example: 'scheduled', enum: ['scheduled', 'completed'], description: 'Status of maintenance' })
  @IsString()
  @IsOptional()
  status?: 'scheduled' | 'completed';
}

export class updateMaintenanceDto{

  @ApiProperty({ example: 'scheduled', enum: ['scheduled', 'completed'], description: 'Status of maintenance' })
  @IsString()
  @IsOptional()
  status?: 'scheduled' | 'completed';

  
}