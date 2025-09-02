import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards, UseInterceptors } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { AssetsService } from './assets.service';
import { CreateAssetDto } from './dto/create-asset.dto';
import { UpdateAssetDto } from './dto/update-asset.dto';
import { QueryAssetDto } from './dto/query-asset.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '../common/enums/role.enum';
import { AuditInterceptor } from '../common/interceptors/audit.interceptor';

@ApiTags('assets')
@ApiBearerAuth()
@Controller('assets')
@UseGuards(JwtAuthGuard, RolesGuard)
@UseInterceptors(AuditInterceptor)
export class AssetsController {
  constructor(private assets: AssetsService) {}

  @Post()
  @Roles(Role.Admin, Role.IT)
  create(@Body() dto: CreateAssetDto) { return this.assets.create(dto); }

  @Get()
  @Roles(Role.Admin, Role.IT, Role.DepartmentHead)
  list(@Query() q: QueryAssetDto) { return this.assets.findAll(q); }

  @Get(':id')
  @Roles(Role.Admin, Role.IT, Role.DepartmentHead)
  one(@Param('id') id: string) { return this.assets.findById(id); }

  @Patch(':id')
  @Roles(Role.Admin, Role.IT)
  update(@Param('id') id: string, @Body() dto: UpdateAssetDto) { return this.assets.update(id, dto); }

  @Delete(':id')
  @Roles(Role.Admin)
  remove(@Param('id') id: string) { return this.assets.remove(id); }
}
