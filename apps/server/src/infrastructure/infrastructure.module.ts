import { Module } from '@nestjs/common';
import { TerminusModule } from '@nestjs/terminus';
import { HttpModule } from '@nestjs/axios';
import { HealthService } from './services/health.service';
import { EncryptionUtil } from '../common/utils/encryption.util';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [TerminusModule, HttpModule, ConfigModule],
  providers: [HealthService, EncryptionUtil],
  exports: [HealthService, EncryptionUtil],
})
export class InfrastructureModule {}
