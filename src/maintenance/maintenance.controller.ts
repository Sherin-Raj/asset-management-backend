import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiBody, ApiTags } from '@nestjs/swagger';
import { MaintenanceService } from './maintenance.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '../common/enums/role.enum';
import { CreateMaintenanceDto, updateMaintenanceDto } from './maintenance.dto';

@ApiTags('maintenance')
@ApiBearerAuth()
@Controller('maintenance')
@UseGuards(JwtAuthGuard, RolesGuard)
export class MaintenanceController {
  constructor(private svc: MaintenanceService) {}

  @Post()
  @Roles(Role.Admin, Role.IT)
  @ApiBody({ type: CreateMaintenanceDto })
  create(@Body() body: CreateMaintenanceDto) { return this.svc.create(body); }
  


  @Patch(':id')
  @Roles(Role.Admin, Role.IT)
  @ApiBody({ type: updateMaintenanceDto })
  update(@Param('id') id: string, @Body() body: updateMaintenanceDto) { return this.svc.update(id, body); }

  @Get()
  @Roles(Role.Admin, Role.IT, Role.DepartmentHead)
  list() { return this.svc.all(); }

  @Get(':id')
  @Roles(Role.Admin, Role.IT, Role.DepartmentHead)
  get(@Param('id') id: string) { return this.svc.one(id); }

  @Delete(':id')
  @Roles(Role.Admin)
  remove(@Param('id') id: string) { return this.svc.remove(id); }
}
