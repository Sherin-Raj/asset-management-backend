import { IsEnum, IsOptional, IsString } from 'class-validator';
import { AssetCategory } from '../../common/enums/asset-category.enum';
import { AssetStatus } from '../../common/enums/asset-status.enum';

export class QueryAssetDto {
  @IsOptional() @IsEnum(AssetCategory) category?: AssetCategory;
  @IsOptional() @IsEnum(AssetStatus) status?: AssetStatus;
  @IsOptional() @IsString() search?: string;
}
