import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { Observable, tap } from 'rxjs';
import { AuditService } from '../../audit/audit.service';

@Injectable()
export class AuditInterceptor implements NestInterceptor {
  constructor(private audit: AuditService) {}
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const req = context.switchToHttp().getRequest();
    const user = req.user;
    const method = req.method;
    const path = req.route?.path ?? req.url;
    const body = req.body;

    console.log("user, method,path",user,method),path;
    

    return next.handle().pipe(
      tap((result) => {
        const action = method === 'POST' ? 'CREATE'
          : method === 'PUT' || method === 'PATCH' ? 'UPDATE'
          : method === 'DELETE' ? 'DELETE'
          : 'READ';
        if (action !== 'READ') {
          this.audit.log({
            actionType: action,
            // performedBy: user?.id,
            // affectedEntity: path,
            // previousValue: null,

 performedBy: user?.username ?? user?.sub ?? 'system',
            affectedEntity: path,
            // for UPDATE/DELETE you should query DB for previous state
            previousValue: action === 'CREATE' ? null : result?.previous ?? null,
            // final saved entity as newValue

            newValue: body ?? result,
          });
        }
      })
    );
  }
}
