import {
  Injectable,
  UnauthorizedException,
  ExecutionContext,
  Logger,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class JwtAuthGuard extends AuthGuard('supabase-jwt') {
  private readonly logger = new Logger(JwtAuthGuard.name);

  canActivate(context: ExecutionContext) {
    const req = context.switchToHttp().getRequest();
    const authHeader = req.headers['authorization'];
    this.logger.log(`Incoming request to ${req.url}`);
    this.logger.log(
      `Authorization header: ${authHeader ? authHeader.substring(0, 30) + '...' : 'AUSENTE'}`,
    );
    return super.canActivate(context);
  }

  handleRequest(err: any, user: any, info: any) {
    if (err || !user) {
      this.logger.error('Autenticación falló:');
      this.logger.error(`  err: ${err?.message ?? 'null'}`);
      this.logger.error(`  info.name: ${info?.name ?? 'null'}`);
      this.logger.error(`  info.message: ${info?.message ?? 'null'}`);
      throw err || new UnauthorizedException(info?.message || 'Unauthorized');
    }
    return user;
  }
}