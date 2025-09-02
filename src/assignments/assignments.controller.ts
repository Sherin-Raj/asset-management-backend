import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiBody, ApiTags } from '@nestjs/swagger';
import { AssignmentsService } from './assignments.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '../common/enums/role.enum';
import { AssignAssetDto } from './assign-asset.dto';

@ApiTags('assignments')
@ApiBearerAuth()
@Controller('assignments')
@UseGuards(JwtAuthGuard, RolesGuard)
export class AssignmentsController {
  constructor(private asg: AssignmentsService) {}

  
    @Post(':assetId')
  @Roles(Role.Admin, Role.IT)
  @ApiBody({ type: AssignAssetDto })
  assign(
    
    @Param('assetId') assetId: string,
    @Body() body: AssignAssetDto,

    
  ) {  console.log("assigneeId assetId",body.assigneeId, assetId,  body.department);

    return this.asg.assign(assetId, body.assigneeId, body.department); 
    
  }

  @Post(':assetId/return')
  @Roles(Role.Admin, Role.IT)
  return(@Param('assetId') assetId: string) { return this.asg.return(assetId); }

  
  @Get(':assetId/history')
  @Roles(Role.Admin, Role.IT, Role.DepartmentHead)
  history(@Param('assetId') assetId: string) { return this.asg.history(assetId); }
}
