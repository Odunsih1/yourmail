import { Module } from '@nestjs/common';
import { GmailService } from './services/gmail.service';
import { GmailController } from './controllers/gmail.controller';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [ConfigModule],
  controllers: [GmailController],
  providers: [GmailService],
  exports: [GmailService],
})
export class GmailModule {}
