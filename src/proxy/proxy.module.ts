import { Module } from '@nestjs/common';
import { ProxyService } from './proxy.service';
import { ProxyController } from './proxy.controller';
import { PermissionsService } from '../auth/permissions.service';

@Module({
  providers: [ProxyService, PermissionsService],
  controllers: [ProxyController],
})
export class ProxyModule {}
