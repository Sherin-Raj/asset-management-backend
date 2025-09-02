import { IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { AssetCategory } from '../../common/enums/asset-category.enum';
import { AssetStatus } from '../../common/enums/asset-status.enum';

export class CreateAssetDto {
  @ApiProperty({ description: 'Name of the asset', example: 'Dell Laptop' })
  @IsNotEmpty()
  @IsString()
  assetName: string;

  @ApiProperty({ enum: AssetCategory, description: 'Category of the asset' })
  @IsEnum(AssetCategory)
  category: AssetCategory;

  @ApiPropertyOptional({ example: 'Dell' })
  @IsOptional()
  brand?: string;

  @ApiPropertyOptional({ example: 'Latitude 7420' })
  @IsOptional()
  model?: string;

  @ApiPropertyOptional({ example: 'SN1234567890' })
  @IsOptional()
  serialNumber?: string;

  @ApiPropertyOptional({ type: String, format: 'date', example: '2024-09-01' })
  @IsOptional()
  purchaseDate?: string;

  @ApiPropertyOptional({ enum: AssetStatus, default: AssetStatus.Available })
  @IsOptional()
  @IsEnum(AssetStatus)
  status?: AssetStatus;

  @ApiPropertyOptional({ example: 'Head Office - Floor 2' })
  @IsOptional()
  location?: string;

  @ApiPropertyOptional({ type: String, format: 'date', example: '2026-09-01' })
  @IsOptional()
  warrantyExpiry?: string;

  @ApiPropertyOptional({ example: 'IT Department' })
  @IsOptional()
  department?: string;

  @ApiPropertyOptional({
    description: 'Category-specific metadata stored as JSON',
    example: { cpu: 'Intel i7', ram: '16GB', disk: '512GB SSD' },
  })
  @IsOptional()
  metadata?: Record<string, any>;
}
